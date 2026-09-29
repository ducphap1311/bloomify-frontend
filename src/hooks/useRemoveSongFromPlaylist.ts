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
    // Đặt ở đây chứ không truyền qua mutate(vars, { onSuccess }): callback truyền
    // theo lời gọi được gắn vào observer của component, mà optimistic update ở
    // onMutate xoá row ngay lập tức khiến component unmount, nên nó không bao giờ
    // chạy. Callback khai trong useMutation thì gắn vào chính mutation nên vẫn chạy.
    // Chỉ gỡ khi queue đang chạy chính là playlist này: cùng bài đó có thể đang
    // nằm trong queue của một playlist khác và vẫn hợp lệ ở đó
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
