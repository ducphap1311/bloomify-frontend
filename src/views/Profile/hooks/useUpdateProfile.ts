"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IUserProfile } from "@/types/common";
// others
import { setAccessToken } from "@/services/auth";
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { MY_PROFILE } = CONSTANTS.ENDPOINTS;

const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { username: string }) =>
      axiosClient.patch<{ user: IUserProfile; accessToken?: string }>(
        MY_PROFILE,
        payload
      ),
    onSuccess: ({ data }) => {
      if (data.accessToken) setAccessToken(data.accessToken);
      queryClient.invalidateQueries({ queryKey: [MY_PROFILE] });
    }
  });
};

export default useUpdateProfile;
