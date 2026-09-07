"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { IHistorySong } from "@/types/common";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { HISTORY } = CONSTANTS.ENDPOINTS;

const useHistory = (limit: number = 4, enabled: boolean = true) => {
  return useQuery({
    queryKey: [HISTORY, limit],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ songs: IHistorySong[] }>(
        HISTORY,
        {
          params: { limit },
          signal
        }
      );

      return data.songs ?? [];
    },
    enabled
  });
};

export default useHistory;
