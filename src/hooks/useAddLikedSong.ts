"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IVideoSong } from "@/types/Header";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/lib/axios";

const { ADD_LIKED_SONG, GET_LIKED_SONGS } = CONSTANTS.ENDPOINTS;

const useAddLikedSongs = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (song: IVideoSong) => axiosClient.post(ADD_LIKED_SONG, song),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GET_LIKED_SONGS] });
    }
  });
};

export default useAddLikedSongs;
