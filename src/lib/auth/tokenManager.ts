// libs
import axios from "axios";
import { jwtDecode } from "jwt-decode";
// others
import CONSTANTS from "@/constants";
import { resetUnauthorizedGuard } from "./unauthorized";

const { ENDPOINTS } = CONSTANTS;

const REFRESH_BEFORE_MS = 60 * 1000;
const MIN_DELAY_MS = 5 * 1000;

const refreshClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true
});

export type TAuthStatus = "pending" | "authenticated" | "anonymous";

let accessToken: string | null = null;
// "pending" cho tới khi refresh đầu tiên xong -> phân biệt "chưa biết" với "chưa đăng nhập"
let authStatus: TAuthStatus = "pending";
let refreshTimer: ReturnType<typeof setTimeout> | null = null;
let refreshPromise: Promise<string> | null = null;

type TTokenListener = () => void;
const listeners = new Set<TTokenListener>();

export const subscribeToken = (listener: TTokenListener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const notifyListeners = () => listeners.forEach((listener) => listener());

const getTokenExpiry = (token: string): number | null => {
  try {
    const { exp } = jwtDecode(token);
    return exp ? exp * 1000 : null;
  } catch {
    return null;
  }
};

const clearRefreshTimer = () => {
  if (refreshTimer) {
    clearTimeout(refreshTimer);
    refreshTimer = null;
  }
};

const scheduleProactiveRefresh = (token: string) => {
  if (typeof window === "undefined") return;

  clearRefreshTimer();

  const expiresAt = getTokenExpiry(token);
  if (!expiresAt) return;

  const delay = Math.max(
    expiresAt - Date.now() - REFRESH_BEFORE_MS,
    MIN_DELAY_MS
  );

  refreshTimer = setTimeout(() => {
    refreshAccessToken().catch(() => {});
  }, delay);
};

export const refreshAccessToken = () => {
  refreshPromise ??= refreshClient
    .post<{ accessToken: string }>(ENDPOINTS.REFRESH)
    .then(({ data }) => {
      setAccessToken(data.accessToken);
      return data.accessToken;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
};

export const getAccessToken = () => accessToken;

export const getAuthStatus = () => authStatus;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
  authStatus = token ? "authenticated" : "anonymous";
  notifyListeners();

  if (token) {
    resetUnauthorizedGuard();
    scheduleProactiveRefresh(token);
  } else {
    clearRefreshTimer();
  }
};

export const removeAccessToken = () => {
  setAccessToken(null);
};
