"use client";
// libs
import { useMutation } from "@tanstack/react-query";
// types
import type { TSignUpValues } from "@/types/SignUp";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { SIGN_UP } = CONSTANTS.ENDPOINTS;

const useSignUp = () =>
  useMutation({
    mutationFn: (payload: TSignUpValues) => axiosClient.post(SIGN_UP, payload)
  });

export default useSignUp;
