"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { IPlaylist } from "@/types/common";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { ENDPOINTS } = CONSTANTS;

const usePlaylists = () => {
  return useQuery({
    queryKey: [ENDPOINTS.PLAYLISTS],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ playlists: IPlaylist[] }>(
        ENDPOINTS.PLAYLISTS,
        { signal }
      );

      return data.playlists ?? [];
    }
  });
};

export default usePlaylists;
