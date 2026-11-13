"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { arrayMove } from "@dnd-kit/sortable";
// types
import type { IPlaylistDetails } from "@/types/common";
// contexts
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { PLAYLISTS } = CONSTANTS.ENDPOINTS;

const useReorderPlaylistSongs = (playlistId: string) => {
  const queryClient = useQueryClient();
  const { currentQueueId, reorderQueue } = usePlayer();

  const { mutate: persistOrder } = useMutation({
    mutationFn: (songIds: string[]) =>
      axiosClient.patch(`${PLAYLISTS}/${playlistId}/songs/reorder`, {
        songIds
      }),
    onError: () => {
      queryClient.invalidateQueries({ queryKey: [PLAYLISTS, playlistId] });
    }
  });

  return (activeId: string, overId: string) => {
    const current = queryClient.getQueryData<IPlaylistDetails>([
      PLAYLISTS,
      playlistId
    ]);
    if (!current) return;

    const from = current.songs.findIndex((s) => s.videoId === activeId);
    const to = current.songs.findIndex((s) => s.videoId === overId);
    if (from < 0 || to < 0) return;

    const songs = arrayMove(current.songs, from, to).map((song, index) => ({
      ...song,
      position: index
    }));

    queryClient.setQueryData<IPlaylistDetails>([PLAYLISTS, playlistId], {
      ...current,
      songs
    });
    if (currentQueueId === playlistId) reorderQueue(songs);

    const songIds = songs.map((song) => song._id);
    if (songIds.some((id) => !id)) return;

    persistOrder(songIds as string[]);
  };
};

export default useReorderPlaylistSongs;
