"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { ISong } from "@/types/common";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/lib/axios";

const { ADD_LIKED_SONG, GET_LIKED_SONGS } = CONSTANTS.ENDPOINTS;

const useAddLikedSongs = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ _id, ...song }: ISong) =>
      axiosClient.post(ADD_LIKED_SONG, song),
    onMutate: async (song) => {
      await queryClient.cancelQueries({ queryKey: [GET_LIKED_SONGS] });
      const previous = queryClient.getQueryData<ISong[]>([GET_LIKED_SONGS]);

      queryClient.setQueryData<ISong[]>([GET_LIKED_SONGS], (old = []) =>
        old.some((s) => s.videoId === song.videoId) ? old : [song, ...old]
      );

      return { previous };
    },
    onError: (_err, _song, context) => {
      if (context?.previous)
        queryClient.setQueryData([GET_LIKED_SONGS], context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [GET_LIKED_SONGS] });
    }
  });
};

export default useAddLikedSongs;
