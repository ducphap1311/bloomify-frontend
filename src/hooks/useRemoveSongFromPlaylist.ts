// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IPlaylistDetails } from "@/types/common";
// contexts
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/services/axios";

const { ENDPOINTS } = CONSTANTS;

const useRemoveSongFromPlaylist = () => {
  const queryClient = useQueryClient();
  const { currentQueueId, removeFromQueue } = usePlayer();

  return useMutation({
    mutationFn: ({
      playlistId,
      songId
    }: {
      playlistId: string;
      songId: string;
    }) =>
      axiosClient.delete(
        `${ENDPOINTS.PLAYLISTS}/${playlistId}/songs/${songId}`
      ),
    onMutate: async ({ playlistId, songId }) => {
      await queryClient.cancelQueries({
        queryKey: [ENDPOINTS.PLAYLISTS, playlistId]
      });
      const previous = queryClient.getQueryData<IPlaylistDetails>([
        ENDPOINTS.PLAYLISTS,
        playlistId
      ]);

      queryClient.setQueryData<IPlaylistDetails>(
        [ENDPOINTS.PLAYLISTS, playlistId],
        (old) =>
          old
            ? {
                ...old,
                songs: old.songs.filter((s) => s._id !== songId),
                songCount: old.songCount - 1
              }
            : old
      );

      return { previous, playlistId };
    },
    onSuccess: (_data, { playlistId, songId }) => {
      if (currentQueueId === playlistId) removeFromQueue(songId);
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.previous)
        queryClient.setQueryData(
          [ENDPOINTS.PLAYLISTS, ctx.playlistId],
          ctx.previous
        );
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: [ENDPOINTS.PLAYLISTS] })
  });
};

export default useRemoveSongFromPlaylist;
