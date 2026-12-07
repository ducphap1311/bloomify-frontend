"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IPlaylist, IPlaylistDetails } from "@/types/common";
// dataSources
import { PLAYLIST_SONGS_SEARCH_KEY } from "@/dataSources/PlaylistDetails";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { PLAYLISTS } = CONSTANTS.ENDPOINTS;

const useRenamePlaylist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ playlistId, name }: { playlistId: string; name: string }) =>
      axiosClient.patch<{ playlist: IPlaylist }>(`${PLAYLISTS}/${playlistId}`, {
        name
      }),
    onSuccess: ({ data }, { playlistId }) => {
      queryClient.setQueriesData<IPlaylistDetails>(
        {
          queryKey: [PLAYLISTS, playlistId],
          predicate: ({ queryKey }) => queryKey[2] !== PLAYLIST_SONGS_SEARCH_KEY
        },
        (playlist) => playlist && { ...playlist, name: data.playlist.name }
      );
      queryClient.invalidateQueries({ queryKey: [PLAYLISTS], exact: true });
    }
  });
};

export default useRenamePlaylist;
