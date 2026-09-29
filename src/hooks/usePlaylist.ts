"use client";
// libs
import { keepPreviousData, useQuery } from "@tanstack/react-query";
// types
import type { IPlaylistDetails } from "@/types/common";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/services/axios";

const { ENDPOINTS } = CONSTANTS;

const usePlaylist = (id: string, search: string = "") => {
  const trimmed = search.trim();

  return useQuery({
    queryKey: trimmed
      ? [ENDPOINTS.PLAYLISTS, id, trimmed]
      : [ENDPOINTS.PLAYLISTS, id],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ playlist: IPlaylistDetails }>(
        `${ENDPOINTS.PLAYLISTS}/${id}`,
        {
          params: { ...(trimmed && { q: trimmed }) },
          signal
        }
      );

      return data.playlist;
    },
    enabled: !!id,
    placeholderData: keepPreviousData
  });
};

export default usePlaylist;
