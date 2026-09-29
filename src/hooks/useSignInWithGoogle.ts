"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type {
  IGoogleSignInInput,
  IGoogleSignInResponse
} from "@/types/SocialSignIn";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";
import { setAccessToken } from "@/services/auth";

const { SIGN_IN_WITH_GOOGLE } = CONSTANTS.ENDPOINTS;

const useSignInWithGoogle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: IGoogleSignInInput) => {
      const { data } = await axiosClient.post<IGoogleSignInResponse>(
        SIGN_IN_WITH_GOOGLE,
        input
      );
      return data;
    },
    retry: 0,
    onSuccess: (data) => {
      setAccessToken(data.accessToken);
      queryClient.invalidateQueries();
    }
  });
};

export default useSignInWithGoogle;
