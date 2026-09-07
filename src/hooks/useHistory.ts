"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { IHistoryPage } from "@/types/common";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { HISTORY } = CONSTANTS.ENDPOINTS;

const useHistory = (limit: number = 4) => {
  return useQuery({
    queryKey: [HISTORY, limit],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<IHistoryPage>(HISTORY, {
        params: { limit },
        signal
      });

      return data.songs ?? [];
    }
  });
};

export default useHistory;
