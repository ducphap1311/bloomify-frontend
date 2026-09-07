"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IUserProfile } from "@/types/common";
// others
import { setAccessToken } from "@/lib/auth";
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { USERS_ME } = CONSTANTS.ENDPOINTS;

const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { username: string }) =>
      axiosClient.patch<{ user: IUserProfile; accessToken?: string }>(
        USERS_ME,
        payload
      ),
    onSuccess: ({ data }) => {
      if (data.accessToken) setAccessToken(data.accessToken);
      queryClient.invalidateQueries({ queryKey: [USERS_ME] });
    }
  });
};

export default useUpdateProfile;
