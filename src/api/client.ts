import axios from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: { "Content-Type": "application/json" },
  timeout: 30_000,
});

// ── Response interceptor — unwrap APIResponse envelope ────────
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg =
      error.response?.data?.error?.message ||
      error.response?.data?.detail ||
      error.message ||
      "An unknown error occurred";
    return Promise.reject(new Error(msg));
  }
);

export default apiClient;
