import axios from "axios";
import type { AuthUser } from "../types/auth";

// Configuration of the API base URL
// In development, use a proxy (empty string)
// In production, use the Render URL from the environment variable
export const API_URL = import.meta.env.VITE_API_URL || "";

export const apiClient = axios.create({ baseURL: API_URL });

apiClient.interceptors.request.use((config) => {
  const stored = localStorage.getItem("user");
  if (stored) {
    const user: AuthUser = JSON.parse(stored);
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
