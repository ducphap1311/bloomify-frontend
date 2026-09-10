"use client";
// dataSources
import { PROFILE_STATS, type TProfileStatKey } from "@/dataSources/Profile";
// components
import StatCard from "../../components/StatCard";
// hooks
import { useLikedSongs, usePlaylists } from "@/hooks";

const ProfileStats = () => {
  const { data: likedSongs = [] } = useLikedSongs();
  const { data: playlists = [] } = usePlaylists();

  const values: Record<TProfileStatKey, number> = {
    likedSongs: likedSongs.length,
    playlists: playlists.length
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
      {PROFILE_STATS.map(({ key, label, icon, iconClass }) => (
        <StatCard
          key={key}
          {...{ label, icon, iconClass }}
          value={values[key]}
        />
      ))}
    </div>
  );
};

export default ProfileStats;
