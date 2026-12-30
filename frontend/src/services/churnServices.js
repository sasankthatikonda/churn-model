
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000,
});

export const getExistingCustomers = async () => {
  const response = await API.get("/api/predict-existing");
  return response.data;
};

export const uploadCustomerCSV = async (file) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await API.post(
    "/api/predict-upload",
    formData
  );

  return response.data;
};

export const checkBackendHealth = async () => {
  const response = await API.get("/api/health");
  return response.data;
};
