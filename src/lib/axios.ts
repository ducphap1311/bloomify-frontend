// libs
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
// others
import {
  getAccessToken,
  notifyUnauthorized,
  refreshAccessToken,
  removeAccessToken
} from "./auth";

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: true
});

export const refreshClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true
});

axiosClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;

  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetriableConfig | undefined;
    const isAuthEndpoint = original?.url?.includes("/auth/");

    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !isAuthEndpoint
    ) {
      original._retry = true;

      try {
        const token = await refreshAccessToken();
        original.headers.Authorization = `Bearer ${token}`;
        return axiosClient(original);
      } catch {
        removeAccessToken();
        notifyUnauthorized();
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
