"use client";
// libs
import { keepPreviousData, useQuery } from "@tanstack/react-query";
// types
import type { ISong } from "@/types/common";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { GET_LIKED_SONGS } = CONSTANTS.ENDPOINTS;

const useLikedSongs = (search: string = "") => {
  const trimmed = search.trim();

  return useQuery({
    queryKey: trimmed ? [GET_LIKED_SONGS, trimmed] : [GET_LIKED_SONGS],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ total: number; songs: ISong[] }>(
        GET_LIKED_SONGS,
        {
          params: trimmed ? { q: trimmed } : undefined,
          signal
        }
      );

      return (data.songs ?? []).map((song) => ({ ...song, isLiked: true }));
    },
    placeholderData: keepPreviousData
  });
};

export default useLikedSongs;
