"use client";
// libs
import { useEffect, useRef } from "react";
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

const GuestWrapper = ({
  children,
  inModal = false
}: {
  children: React.ReactNode;
  inModal?: boolean;
}) => {
  const router = useRouter();
  const authStatus = useAuthStatus();
  const hasLeftRef = useRef(false);

  useEffect(() => {
    if (getAuthStatus() !== "pending") return;

    refreshAccessToken().catch(() => removeAccessToken());
  }, []);

  useEffect(() => {
    if (authStatus !== "authenticated" || hasLeftRef.current) return;

    hasLeftRef.current = true;

    if (inModal) router.back();
    else router.replace(HOME);
  }, [authStatus, inModal, router]);

  if (authStatus !== "anonymous") return null;

  return <>{children}</>;
};

export default GuestWrapper;
