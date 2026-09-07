"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { IUserProfile } from "@/types/common";
// hooks
import useCurrentUser from "./useCurrentUser";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { USERS_ME } = CONSTANTS.ENDPOINTS;

const useProfile = () => {
  const user = useCurrentUser();

  return useQuery({
    queryKey: [USERS_ME],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ user: IUserProfile }>(USERS_ME, {
        signal
      });

      return data.user;
    },
    enabled: !!user
  });
};

export default useProfile;
