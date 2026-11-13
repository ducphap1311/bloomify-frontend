"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { arrayMove } from "@dnd-kit/sortable";
// types
import type { ISong } from "@/types/common";
// contexts
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { GET_LIKED_SONGS } = CONSTANTS.ENDPOINTS;
const { LIKED_QUEUE_ID } = CONSTANTS;

const useReorderLikedSongs = () => {
  const queryClient = useQueryClient();
  const { currentQueueId, reorderQueue } = usePlayer();

  const { mutate: persistOrder } = useMutation({
    mutationFn: (songIds: string[]) =>
      axiosClient.patch(`${GET_LIKED_SONGS}/reorder`, { songIds }),
    onError: () => {
      queryClient.invalidateQueries({
        queryKey: [GET_LIKED_SONGS],
        exact: true
      });
    }
  });

  return (activeId: string, overId: string) => {
    const current = queryClient.getQueryData<ISong[]>([GET_LIKED_SONGS]);
    if (!current) return;

    const from = current.findIndex((s) => s.videoId === activeId);
    const to = current.findIndex((s) => s.videoId === overId);
    if (from < 0 || to < 0) return;

    const songs = arrayMove(current, from, to);

    queryClient.setQueryData<ISong[]>([GET_LIKED_SONGS], songs);
    if (currentQueueId === LIKED_QUEUE_ID) reorderQueue(songs);

    const songIds = songs.map((song) => song._id);
    if (songIds.some((id) => !id)) return;

    persistOrder(songIds as string[]);
  };
};

export default useReorderLikedSongs;
