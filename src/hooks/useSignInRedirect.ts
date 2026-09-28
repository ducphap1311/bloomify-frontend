"use client";
// libs
import { useRouter } from "next/navigation";
import { useCallback } from "react";
// others
import CONSTANTS from "@/constants";

const { HOME } = CONSTANTS.ROUTES;

const useSignInRedirect = (inModal: boolean) => {
  const router = useRouter();

  return useCallback(() => {
    if (inModal) router.back();
    else router.replace(HOME);
  }, [inModal, router]);
};

export default useSignInRedirect;
