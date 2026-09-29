"use client";
// libs
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
// types
import type { IHistoryPage } from "@/types/common";
// dataSources
import { HISTORY_PAGE_SIZE } from "@/dataSources/RecentlyPlayed";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { HISTORY } = CONSTANTS.ENDPOINTS;

export const HISTORY_INFINITE_KEY = "infinite";

const useInfiniteHistory = (search: string = "") => {
  const trimmed = search.trim();

  return useInfiniteQuery({
    queryKey: trimmed
      ? [HISTORY, HISTORY_INFINITE_KEY, trimmed]
      : [HISTORY, HISTORY_INFINITE_KEY],
    queryFn: async ({ pageParam, signal }) => {
      const { data } = await axiosClient.get<IHistoryPage>(HISTORY, {
        params: {
          page: pageParam,
          limit: HISTORY_PAGE_SIZE,
          ...(trimmed && { q: trimmed })
        },
        signal
      });

      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.page + 1 : undefined,
    placeholderData: keepPreviousData,
    refetchOnMount: "always"
  });
};

export default useInfiniteHistory;
