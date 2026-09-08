"use client";
// components
import RecentSongList from "../RecentSongList";
import RecentRowSkeleton from "../RecentRowSkeleton";
import RecentlyPlayedEmpty from "../RecentlyPlayedEmpty";
// hooks
import { useHistory } from "@/hooks";

const MAX_ROWS = 4;

const RecentlyPlayedBody = () => {
  const { data, isLoading } = useHistory(MAX_ROWS);

  const recentSongs = data?.songs ?? [];

  if (isLoading) {
    return (
      <div className="flex flex-col">
        {Array.from({ length: MAX_ROWS }, (_, index) => (
          <RecentRowSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!recentSongs.length) return <RecentlyPlayedEmpty />;

  return <RecentSongList songs={recentSongs} />;
};

export default RecentlyPlayedBody;
