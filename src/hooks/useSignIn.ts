"use client";
// libs
import { useMutation } from "@tanstack/react-query";
// types
import type { ISignInResponse, TSignInValues } from "@/types/SignIn";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { SIGN_IN } = CONSTANTS.ENDPOINTS;

const useSignIn = () =>
  useMutation({
    mutationFn: async (payload: TSignInValues) => {
      const { data } = await axiosClient.post<ISignInResponse>(
        SIGN_IN,
        payload
      );
      return data;
    }
  });

export default useSignIn;
