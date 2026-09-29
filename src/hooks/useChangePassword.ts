"use client";
// libs
import { useMutation } from "@tanstack/react-query";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { CHANGE_PASSWORD } = CONSTANTS.ENDPOINTS;

const useChangePassword = () => {
  return useMutation({
    mutationFn: (payload: { currentPassword: string; newPassword: string }) =>
      axiosClient.patch(CHANGE_PASSWORD, payload)
  });
};

export default useChangePassword;
