import router from "@/router";
import { useAuthStore } from "@/store/useAuthStore";
import axios from "axios";

const auth = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

auth.interceptors.request.use((config) => {
  const { token, clearData } = useAuthStore();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
    clearData;
    router.push({ name: "Login" });
  }

  config.headers["Content-Type"] =
    config.headers["Content-Type"] || "application/json";
  return config;
});

export default auth;
