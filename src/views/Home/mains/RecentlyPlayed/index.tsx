"use client";
// libs
import Link from "next/link";
// components
import RecentRow from "../../components/RecentRow";
// hooks
import { useHistory, usePlayer } from "@/hooks";
// others
import CONSTANTS from "@/constants";

const { RECENTLY_PLAYED } = CONSTANTS.ROUTES;

const MAX_ROWS = 4;

const RecentlyPlayed = () => {
  const { data } = useHistory(MAX_ROWS);
  const { playQueue } = usePlayer();

  const recentSongs = data?.songs ?? [];

  if (!recentSongs.length) return null;

  return (
    <section className="bg-card flex flex-col gap-4 rounded-xl border p-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold">Recently played</h2>
          <p className="text-muted-foreground text-sm">
            Jump back into your listening history
          </p>
        </div>
        <Link
          href={RECENTLY_PLAYED}
          className="text-sm font-medium text-blue-600 hover:text-blue-600/80"
        >
          View history
        </Link>
      </div>

      <div className="flex flex-col">
        {recentSongs.map((song, index) => (
          <RecentRow
            key={song.videoId}
            song={song}
            index={index}
            onPlay={() => playQueue([song], 0)}
          />
        ))}
      </div>
    </section>
  );
};

export default RecentlyPlayed;
