// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { ISong } from "@/types/common";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/lib/axios";

const { ENDPOINTS } = CONSTANTS;

const useAddSongToPlaylist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ playlistId, song }: { playlistId: string; song: ISong }) =>
      axiosClient.post(`${ENDPOINTS.PLAYLISTS}/${playlistId}/songs`, {
        videoId: song.videoId,
        title: song.title,
        author: song.author,
        thumbnail: song.thumbnail,
        duration: song.duration
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [ENDPOINTS.PLAYLISTS] })
  });
};

export default useAddSongToPlaylist;
