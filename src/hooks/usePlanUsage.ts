"use client";
// hooks
import useLikedSongs from "./useLikedSongs";
import usePlaylists from "./usePlaylists";
import useProfile from "./useProfile";

const usePlanUsage = () => {
  const { data: profile } = useProfile();
  const { data: playlists = [] } = usePlaylists();
  const { data: likedSongs = [] } = useLikedSongs();

  return {
    isLoading: profile === undefined,
    isPremium: profile?.plan === "premium",
    playlistCount: playlists.length,
    likedSongCount: likedSongs.length
  };
};

export default usePlanUsage;
