"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { ISong } from "@/types/common";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { GET_LIKED_SONGS } = CONSTANTS.ENDPOINTS;

const useLikedSongs = () => {
  return useQuery({
    queryKey: [GET_LIKED_SONGS],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ songs: ISong[] }>(
        GET_LIKED_SONGS,
        {
          params: { limit: 100 },
          signal
        }
      );

      return data.songs;
    }
  });
};

export default useLikedSongs;
