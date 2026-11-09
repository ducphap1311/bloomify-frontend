"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { ISong } from "@/types/common";
// dataSources
import { HISTORY_INFINITE_KEY } from "@/dataSources/RecentlyPlayed";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { HISTORY } = CONSTANTS.ENDPOINTS;

const useAddHistory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (song: ISong) =>
      axiosClient.post(HISTORY, {
        videoId: song.videoId,
        title: song.title,
        author: song.author,
        thumbnail: song.thumbnail,
        duration: song.duration
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [HISTORY],
        predicate: (query) => !query.queryKey.includes(HISTORY_INFINITE_KEY)
      });
    }
  });
};

export default useAddHistory;
