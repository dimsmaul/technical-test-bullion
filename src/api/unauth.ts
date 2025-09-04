// import { useAuthStore } from "@/hooks/useAuthStore";
import axios from "axios";

const unauth = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

unauth.interceptors.request.use((config) => {
  config.headers["Content-Type"] =
    config.headers["Content-Type"] || "application/json";
  return config;
});

export default unauth;
