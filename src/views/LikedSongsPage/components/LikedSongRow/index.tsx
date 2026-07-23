"use client";
// types
import type { ISong } from "@/types/Header";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
// components
import SongIndex from "../SongIndex";
import SongInfo from "../SongInfo";
import LikeButton from "../LikeButton";
// others
import { cn } from "@/lib/utils";

const LikedSongRow = ({ song, index }: { song: ISong; index: number }) => {
  const { setCurrentTrack, currentTrack } = usePlayer();
  const isActive = currentTrack?.id === song.id;

  return (
    <div
      onClick={() => setCurrentTrack(song)}
      className={cn(
        "group hover:bg-muted grid cursor-pointer grid-cols-[2rem_1fr_1fr_5rem] items-center gap-4 rounded-md px-4 py-2 transition",
        isActive ? "bg-muted" : "hover:bg-muted"
      )}
    >
      <SongIndex index={index} />
      <SongInfo {...{ song, isActive }} />
      <span className="text-muted-foreground truncate text-sm">5 days ago</span>
      <div className="flex items-center justify-end gap-3">
        <LikeButton />
        <span className="text-muted-foreground text-sm tabular-nums">
          {song.duration}
        </span>
      </div>
    </div>
  );
};

export default LikedSongRow;
