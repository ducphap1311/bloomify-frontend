"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { PLAYLISTS } = CONSTANTS.ENDPOINTS;

const useDeletePlaylist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (playlistId: string) =>
      axiosClient.delete(`${PLAYLISTS}/${playlistId}`),
    onSuccess: (_data, playlistId) => {
      queryClient.removeQueries({ queryKey: [PLAYLISTS, playlistId] });
      queryClient.invalidateQueries({ queryKey: [PLAYLISTS], exact: true });
    }
  });
};

export default useDeletePlaylist;
