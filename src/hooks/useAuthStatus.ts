"use client";
// libs
import { useSyncExternalStore } from "react";
// types
import type { TAuthStatus } from "@/services/auth";
// others
import { getAuthStatus, subscribeToken } from "@/services/auth";

const getServerSnapshot = (): TAuthStatus => "pending";

const useAuthStatus = () =>
  useSyncExternalStore(subscribeToken, getAuthStatus, getServerSnapshot);

export default useAuthStatus;
