"use client";
// dataSources
import { PROFILE_STATS, type TProfileStatKey } from "@/dataSources/Profile";
// components
import StatCard from "../../components/StatCard";
// hooks
import { useHistory, useLikedSongs, usePlaylists } from "@/hooks";

const ProfileStats = () => {
  // limit 1 là đủ: chỉ cần field total của page đầu
  const { data: historyPage, isLoading: isHistoryLoading } = useHistory(1);
  const { data: likedSongs = [], isLoading: isLikedLoading } = useLikedSongs();
  const { data: playlists = [], isLoading: isPlaylistsLoading } =
    usePlaylists();

  const values: Record<TProfileStatKey, number> = {
    songsPlayed: historyPage?.total ?? 0,
    likedSongs: likedSongs.length,
    playlists: playlists.length
  };
  const loadings: Record<TProfileStatKey, boolean> = {
    songsPlayed: isHistoryLoading,
    likedSongs: isLikedLoading,
    playlists: isPlaylistsLoading
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {PROFILE_STATS.map(({ key, label, icon, iconClass }) => (
        <StatCard
          key={key}
          {...{ label, icon, iconClass }}
          value={values[key]}
          isLoading={loadings[key]}
        />
      ))}
    </div>
  );
};

export default ProfileStats;
