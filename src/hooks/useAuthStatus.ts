"use client";
// libs
import { useSyncExternalStore } from "react";
// types
import type { TAuthStatus } from "@/lib/auth";
// others
import { getAuthStatus, subscribeToken } from "@/lib/auth";

// server render luôn là "pending" -> khớp frame đầu của client, không lệch hydration
const getServerSnapshot = (): TAuthStatus => "pending";

const useAuthStatus = () =>
  useSyncExternalStore(subscribeToken, getAuthStatus, getServerSnapshot);

export default useAuthStatus;
