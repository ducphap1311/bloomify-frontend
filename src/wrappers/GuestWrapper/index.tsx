"use client";
// libs
import { useEffect } from "react";
import { useRouter } from "next/navigation";
// hooks
import { useAuthStatus } from "@/hooks";
// others
import {
  getAuthStatus,
  refreshAccessToken,
  removeAccessToken
} from "@/services/auth";
import CONSTANTS from "@/constants";

const { HOME } = CONSTANTS.ROUTES;

const GuestWrapper = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const authStatus = useAuthStatus();

  useEffect(() => {
    if (getAuthStatus() !== "pending") return;

    refreshAccessToken().catch(() => removeAccessToken());
  }, []);

  useEffect(() => {
    if (authStatus === "authenticated") router.replace(HOME);
  }, [authStatus, router]);

  if (authStatus !== "anonymous") return null;

  return <>{children}</>;
};

export default GuestWrapper;
