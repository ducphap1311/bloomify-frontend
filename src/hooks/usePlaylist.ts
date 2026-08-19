"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { IPlaylistDetails } from "@/types/common";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/lib/axios";

const { ENDPOINTS } = CONSTANTS;

const usePlaylist = (id: string) => {
  return useQuery({
    queryKey: [ENDPOINTS.PLAYLISTS, id],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ playlist: IPlaylistDetails }>(
        `${ENDPOINTS.PLAYLISTS}/${id}`,
        {
          signal
        }
      );

      return data.playlist;
    },
    enabled: !!id
  });
};

export default usePlaylist;
