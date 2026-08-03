"use client";
// libs
import { useMutation } from "@tanstack/react-query";
// types
import type { TSignInValues } from "@/types/SignIn";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { SIGN_IN } = CONSTANTS.ENDPOINTS;

const useSignIn = () =>
  useMutation({
    mutationFn: (payload: TSignInValues) => axiosClient.post(SIGN_IN, payload)
  });

export default useSignIn;
