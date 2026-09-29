"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { IUserProfile } from "@/types/common";
// hooks
import useCurrentUser from "./useCurrentUser";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { MY_PROFILE } = CONSTANTS.ENDPOINTS;

const useProfile = () => {
  const user = useCurrentUser();

  return useQuery({
    queryKey: [MY_PROFILE],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ user: IUserProfile }>(
        MY_PROFILE,
        {
          signal
        }
      );

      return data.user;
    },
    enabled: !!user
  });
};

export default useProfile;
