// libs
import axios from "axios";
// others
import CONSTANTS from "@/constants";
import { getAccessToken, setAccessToken } from "./auth";

const { REFRESH } = CONSTANTS.ENDPOINTS;

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: true
});

const refreshClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true
});

export const refreshAccessToken = async () => {
  const { data } = await refreshClient.post(REFRESH);
  setAccessToken(data.accessToken);
  return data.accessToken;
};

axiosClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;

  return config;
});

export default axiosClient;
