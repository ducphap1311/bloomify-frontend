"use client";
// libs
import { useSyncExternalStore } from "react";
// others
import { getCurrentUser, subscribeToken } from "@/services/auth";

const getServerSnapshot = () => null;

const useCurrentUser = () =>
  useSyncExternalStore(subscribeToken, getCurrentUser, getServerSnapshot);

export default useCurrentUser;
