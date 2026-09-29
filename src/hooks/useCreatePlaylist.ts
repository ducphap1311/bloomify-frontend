"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IPlaylist } from "@/types/common";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/services/axios";

const { ENDPOINTS } = CONSTANTS;

const useCreatePlaylist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: { name: string; description?: string }) =>
      axiosClient.post<{ playlist: IPlaylist }>(ENDPOINTS.PLAYLISTS, body),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [ENDPOINTS.PLAYLISTS] })
  });
};

export default useCreatePlaylist;
