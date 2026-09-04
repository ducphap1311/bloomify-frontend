"use client";
// libs
import { useQueryClient } from "@tanstack/react-query";
import { arrayMove } from "@dnd-kit/sortable";
// types
import type { IPlaylistDetails } from "@/types/common";
// others
import CONSTANTS from "@/constants";

const { PLAYLISTS } = CONSTANTS.ENDPOINTS;

const useReorderPlaylistSongs = (playlistId: string) => {
  const queryClient = useQueryClient();

  return (activeId: string, overId: string) => {
    queryClient.setQueryData<IPlaylistDetails>(
      [PLAYLISTS, playlistId],
      (old) => {
        if (!old) return old;

        const from = old.songs.findIndex((s) => s.videoId === activeId);
        const to = old.songs.findIndex((s) => s.videoId === overId);
        if (from < 0 || to < 0) return old;

        const songs = arrayMove(old.songs, from, to).map((song, index) => ({
          ...song,
          position: index
        }));

        return { ...old, songs };
      }
    );
  };
};

export default useReorderPlaylistSongs;
