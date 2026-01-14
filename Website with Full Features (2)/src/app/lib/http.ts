// src/app/lib/http.ts
import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL;
const CYBERSOFT_TOKEN = import.meta.env.VITE_CYBERSOFT_TOKEN;

export const http = axios.create({
  baseURL: API_URL,
  timeout: 20000,
});

http.interceptors.request.use((config) => {
  config.headers = config.headers ?? {};

  if (CYBERSOFT_TOKEN) (config.headers as any)["tokenCybersoft"] = CYBERSOFT_TOKEN;

  const token = (localStorage.getItem("jwt") || "").trim();
  if (token) {
    (config.headers as any)["token"] = token; // ✅ cái API cần để xoá/sửa
    (config.headers as any)["Authorization"] = `Bearer ${token}`; // ✅ gửi thêm cho chắc
  }

  (config.headers as any)["Accept"] = "application/json";
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg =
      err?.response?.data?.content ||
      err?.response?.data?.message ||
      err?.message ||
      "Có lỗi xảy ra";
    toast.error(String(msg));
    return Promise.reject(err);
  }
);
