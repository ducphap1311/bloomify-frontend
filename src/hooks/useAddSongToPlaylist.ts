// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IPlaylistSong, ISong } from "@/types/common";
// dataSources
import { PLAYLIST_SONGS_SEARCH_KEY } from "@/dataSources/PlaylistDetails";
// contexts
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/services/axios";

const { ENDPOINTS } = CONSTANTS;

const useAddSongToPlaylist = () => {
  const queryClient = useQueryClient();
  const { currentQueueId, addToQueue } = usePlayer();

  return useMutation({
    mutationFn: ({ playlistId, song }: { playlistId: string; song: ISong }) =>
      axiosClient.post<{ song: IPlaylistSong }>(
        `${ENDPOINTS.PLAYLISTS}/${playlistId}/songs`,
        {
          videoId: song.videoId,
          title: song.title,
          author: song.author,
          thumbnail: song.thumbnail,
          duration: song.duration
        }
      ),
    onSuccess: (res, { playlistId }) => {
      if (currentQueueId === playlistId) addToQueue(res.data.song);

      queryClient.invalidateQueries({
        queryKey: [ENDPOINTS.PLAYLISTS],
        predicate: ({ queryKey }) => queryKey[2] !== PLAYLIST_SONGS_SEARCH_KEY
      });
    }
  });
};

export default useAddSongToPlaylist;
