"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { SET_PASSWORD, MY_PROFILE } = CONSTANTS.ENDPOINTS;

const useSetPassword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { newPassword: string }) =>
      axiosClient.post(SET_PASSWORD, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [MY_PROFILE] })
  });
};

export default useSetPassword;
