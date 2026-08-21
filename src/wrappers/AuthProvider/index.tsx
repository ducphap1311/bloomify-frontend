"use client";
// libs
import { useEffect } from "react";
import { useRouter } from "next/navigation";
// others
import {
  refreshAccessToken,
  registerUnauthorizedHandler,
  removeAccessToken
} from "@/lib/auth";
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  useEffect(() => {
    registerUnauthorizedHandler(() => router.push(ROUTES.SIGN_UP));

    refreshAccessToken().catch(() => removeAccessToken());
  }, [router]);

  return <>{children}</>;
};

export default AuthProvider;
