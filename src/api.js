// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3000", // base backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: Add request/response interceptors here for auth, logging, etc.

export default api;
