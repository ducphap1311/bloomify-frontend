"use client";
// libs
import { keepPreviousData, useQuery } from "@tanstack/react-query";
// types
import type { IPlaylistSearchSong } from "@/types/common";
// dataSources
import { PLAYLIST_SONGS_SEARCH_KEY } from "@/dataSources/PlaylistDetails";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { PLAYLISTS } = CONSTANTS.ENDPOINTS;

const useSearchPlaylistSongs = (playlistId: string, query: string) => {
  const trimmed = query.trim();

  return useQuery({
    queryKey: [PLAYLISTS, playlistId, PLAYLIST_SONGS_SEARCH_KEY, trimmed],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<IPlaylistSearchSong[]>(
        `${PLAYLISTS}/${playlistId}/songs/search`,
        { params: { q: trimmed }, signal }
      );

      return data;
    },
    enabled: !!playlistId && trimmed.length > 0,
    placeholderData: keepPreviousData
  });
};

export default useSearchPlaylistSongs;
