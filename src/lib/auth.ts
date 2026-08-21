// libs
import { jwtDecode } from "jwt-decode";
// others
import CONSTANTS from "@/constants";
import { refreshClient } from "./axios";

const { ENDPOINTS } = CONSTANTS;

const REFRESH_BEFORE_MS = 60 * 1000;
const MIN_DELAY_MS = 5 * 1000;

let accessToken: string | null = null;
let refreshTimer: ReturnType<typeof setTimeout> | null = null;
let refreshPromise: Promise<string> | null = null;
let onUnauthorized: (() => void) | null = null;
let notified = false;

export const registerUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler;
};

export const notifyUnauthorized = () => {
  if (notified) return;

  notified = true;
  onUnauthorized?.();
};

export const refreshAccessToken = async () => {
  refreshPromise ??= refreshClient
    .post(ENDPOINTS.REFRESH)
    .then(({ data }) => {
      setAccessToken(data.accessToken);
      return data.accessToken as string;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
};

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

export const getAccessToken = () => accessToken;

export const setAccessToken = (token: string | null) => {
  accessToken = token;

  if (token) {
    notified = false;
    scheduleProactiveRefresh(token);
  } else clearRefreshTimer();
};

export const removeAccessToken = () => {
  setAccessToken(null);
};
