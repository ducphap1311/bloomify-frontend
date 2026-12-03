"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
// contexts
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import {
  getPlaylist,
  getPlaylistQueryKey
} from "@/services/playlist/getPlaylist";

const usePlayPlaylist = (playlistId: string) => {
  const queryClient = useQueryClient();
  const { playQueue, togglePlay, isPlaying, currentQueueId } = usePlayer();
  const isActiveQueue = currentQueueId === playlistId;

  const { mutate: loadAndPlay, isPending: isLoading } = useMutation({
    mutationFn: () =>
      queryClient.fetchQuery({
        queryKey: getPlaylistQueryKey(playlistId),
        queryFn: ({ signal }) => getPlaylist(playlistId, { signal })
      }),
    onSuccess: (playlist) => {
      if (playlist.songs.length) {
        playQueue(playlist.songs, 0, playlist._id);
        return;
      }

      toast.info("This playlist has no songs yet");
    }
  });

  const togglePlaylist = () => {
    if (isActiveQueue) togglePlay();
    else if (!isLoading) loadAndPlay();
  };

  return {
    togglePlaylist,
    isLoading,
    isPlaylistPlaying: isActiveQueue && isPlaying
  };
};

export default usePlayPlaylist;
