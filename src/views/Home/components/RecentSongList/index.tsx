"use client";
// types
import type { ISong } from "@/types/common";
// components
import RecentRow from "../RecentRow";
// hooks
import { usePlayer } from "@/hooks";

const RecentSongList = ({ songs }: { songs: ISong[] }) => {
  const { playQueue } = usePlayer();

  return (
    <div className="flex flex-col">
      {songs.map((song, index) => (
        <RecentRow
          key={song.videoId}
          song={song}
          index={index}
          onPlay={() => playQueue([song], 0)}
        />
      ))}
    </div>
  );
};

export default RecentSongList;
