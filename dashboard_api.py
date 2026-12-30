
from pathlib import Path
import json
import pickle

import pandas as pd
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Project paths
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "churn_model.pkl"
CSV_PATH = BASE_DIR / "data" / "churn_data.csv"

# Features used during model training
FEATURES = [
    "age",
    "tenure_months",
    "monthly_charges",
    "total_charges",
    "num_support_calls",
]

app = FastAPI(title="Churn Prediction Dashboard API")

# Allow the React frontend to call this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://sasank-churn-model.netlify.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model
if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model not found: {MODEL_PATH}. Run your training script first."
    )

with open(MODEL_PATH, "rb") as file:
    model = pickle.load(file)


def predict_customers(df: pd.DataFrame):
    # Check required columns
    missing = [column for column in FEATURES if column not in df.columns]

    if missing:
        raise HTTPException(
            status_code=400,
            detail=f"Missing required CSV columns: {missing}",
        )

    # Prepare model input in the correct feature order
    X = df[FEATURES].copy()

    for column in FEATURES:
        X[column] = pd.to_numeric(X[column], errors="coerce")

    if X.isnull().any().any():
        raise HTTPException(
            status_code=400,
            detail="CSV contains missing or non-numeric values in required features.",
        )

    # Make predictions
    predictions = model.predict(X)

    # Calculate probability of churn
    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(X)

        classes = list(model.classes_)
        positive_index = next(
            (
                i for i, value in enumerate(classes)
                if str(value).lower() in ["1", "yes", "true", "churn"]
            ),
            len(classes) - 1,
        )

        churn_probabilities = probabilities[:, positive_index]
    else:
        churn_probabilities = [None] * len(predictions)

    # Prepare result table
    result = df.copy()

    result["prediction"] = [
        "Churn" if str(value).lower() in ["1", "1.0", "yes", "true", "churn"]
        else "No Churn"
        for value in predictions
    ]

    result["churn_probability"] = [
        round(float(value) * 100, 2) if value is not None else None
        for value in churn_probabilities
    ]

    # Convert DataFrame into JSON-safe records
    customers = json.loads(result.to_json(orient="records"))

    total = len(customers)
    churn_count = sum(
        1 for customer in customers
        if customer["prediction"] == "Churn"
    )

    return {
        "total_customers": total,
        "predicted_churn": churn_count,
        "predicted_no_churn": total - churn_count,
        "churn_rate": round((churn_count / total) * 100, 2) if total else 0,
        "customers": customers,
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "model": "loaded",
    }


@app.get("/api/predict-existing")
def predict_existing():
    if not CSV_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="Existing dataset not found at data/churn_data.csv",
        )

    try:
        df = pd.read_csv(CSV_PATH)
        return predict_customers(df)
    except HTTPException:
        raise
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))


@app.post("/api/predict-upload")
async def predict_upload(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a CSV file.",
        )

    try:
        df = pd.read_csv(file.file)

        if df.empty:
            raise HTTPException(
                status_code=400,
                detail="The uploaded CSV file is empty.",
            )

        return predict_customers(df)

    except HTTPException:
        raise
    except Exception as error:
        raise HTTPException(status_code=400, detail=str(error))
    finally:
        file.file.close()
