
import { useState } from "react";
import { Upload } from "lucide-react";
import useChurnData from "../../hooks/userChurnData"
// "../../hooks/useChurnData";

const CsvUploader = () => {
  const [file, setFile] = useState(null);
  const { uploadCSV } = useChurnData();

  const handleUpload = () => {
    if (file) {
      uploadCSV(file);
    }
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <Upload className="mb-4 text-blue-600" size={30} />

      <h3 className="text-lg font-semibold">
        Upload Customer CSV
      </h3>

      <p className="my-3 text-sm text-slate-500">
        Upload a CSV file to generate predictions.
      </p>

      <input
        type="file"
        accept=".csv,text/csv"
        onChange={(event) =>
          setFile(event.target.files?.[0] || null)
        }
        className="mb-4 block w-full text-sm"
      />

      <button
        onClick={handleUpload}
        disabled={!file}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        Upload & Predict
      </button>
    </div>
  );
};

export default CsvUploader;
