"use client";
// hooks
import { useAuthStatus } from "@/hooks";

const HideWhenAuthenticated = ({ children }: { children: React.ReactNode }) => {
  const authStatus = useAuthStatus();

  if (authStatus === "authenticated") return null;

  return children;
};

export default HideWhenAuthenticated;
