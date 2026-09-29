"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { ISong } from "@/types/common";
// contexts
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/services/axios";

const { ADD_LIKED_SONG, GET_LIKED_SONGS } = CONSTANTS.ENDPOINTS;
const { LIKED_QUEUE_ID } = CONSTANTS;

const useAddLikedSongs = () => {
  const queryClient = useQueryClient();
  const { currentQueueId, addToQueue } = usePlayer();

  return useMutation({
    mutationFn: ({ _id, ...song }: ISong) =>
      axiosClient.post(ADD_LIKED_SONG, song),
    onMutate: async (song) => {
      await queryClient.cancelQueries({ queryKey: [GET_LIKED_SONGS] });
      const previous = queryClient.getQueryData<ISong[]>([GET_LIKED_SONGS]);

      const optimistic: ISong = {
        ...song,
        isLiked: true,
        likedAt: new Date().toISOString()
      };
      queryClient.setQueryData<ISong[]>([GET_LIKED_SONGS], (old = []) =>
        old.some((s) => s.videoId === song.videoId) ? old : [optimistic, ...old]
      );

      return { previous };
    },
    onSuccess: (res, song) => {
      const saved = res.data.song;
      queryClient.setQueryData<ISong[]>([GET_LIKED_SONGS], (old = []) =>
        old.map((s) =>
          s.videoId === saved.videoId ? { ...s, _id: saved._id } : s
        )
      );

      if (currentQueueId === LIKED_QUEUE_ID)
        addToQueue({ ...song, _id: saved._id, isLiked: true });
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
