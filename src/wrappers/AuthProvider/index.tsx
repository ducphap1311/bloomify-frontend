"use client";
// libs
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
// others
import { refreshAccessToken } from "@/lib/axios";
import { removeAccessToken } from "@/lib/auth";
import CONSTANTS from "@/constants";

const { SIGN_IN } = CONSTANTS.ROUTES;

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    refreshAccessToken()
      .then(() => setReady(true))
      .catch(() => {
        removeAccessToken();
        router.replace(SIGN_IN);
      });
  }, [router]);

  if (!ready)
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="text-muted-foreground size-8 animate-spin" />
      </div>
    );

  return <>{children}</>;
};

export default AuthProvider;
