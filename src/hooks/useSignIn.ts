"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { ISignInResponse, TSignInValues } from "@/types/SignIn";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";
import { setAccessToken } from "@/services/auth";

const { SIGN_IN } = CONSTANTS.ENDPOINTS;

const useSignIn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: TSignInValues) => {
      const { data } = await axiosClient.post<ISignInResponse>(
        SIGN_IN,
        payload
      );
      return data;
    },
    onSuccess: (data) => {
      setAccessToken(data.accessToken);
      queryClient.invalidateQueries();
    }
  });
};

export default useSignIn;
