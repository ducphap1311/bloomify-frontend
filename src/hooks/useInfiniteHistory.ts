"use client";
// libs
import { useInfiniteQuery } from "@tanstack/react-query";
// types
import type { IHistoryPage } from "@/types/common";
// dataSources
import { HISTORY_PAGE_SIZE } from "@/dataSources/RecentlyPlayed";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { HISTORY } = CONSTANTS.ENDPOINTS;

export const HISTORY_INFINITE_KEY = "infinite";

const useInfiniteHistory = () => {
  return useInfiniteQuery({
    queryKey: [HISTORY, HISTORY_INFINITE_KEY],
    queryFn: async ({ pageParam, signal }) => {
      const { data } = await axiosClient.get<IHistoryPage>(HISTORY, {
        params: { page: pageParam, limit: HISTORY_PAGE_SIZE },
        signal
      });

      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.page + 1 : undefined,
    refetchOnMount: "always"
  });
};

export default useInfiniteHistory;
