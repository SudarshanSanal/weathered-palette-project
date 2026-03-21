// Nessart simple comments: clean file header
import axios from "axios";

const FALLBACK_API_URL = "http://localhost:5000";
const apiBaseUrl =
  process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.trim() !== ""
    ? process.env.REACT_APP_API_URL.trim().replace(/\/+$/, "")
    : FALLBACK_API_URL;

const API = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true, // needed for cookies/token later
});

API.interceptors.request.use((config) => {
  console.log("API request:", config.method?.toUpperCase(), config.baseURL + config.url);
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
console.log("API URL:", process.env.REACT_APP_API_URL);

export default API;
