"use client";
// libs
import { useMutation } from "@tanstack/react-query";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { FORGOT_PASSWORD } = CONSTANTS.ENDPOINTS;

const useForgotPassword = () =>
  useMutation({
    mutationFn: (payload: { email: string }) =>
      axiosClient.post(FORGOT_PASSWORD, payload)
  });

export default useForgotPassword;
