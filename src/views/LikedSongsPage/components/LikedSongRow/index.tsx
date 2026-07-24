"use client";
// types
import type { ILikedSong } from "@/types/LikedSongs";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
// components
import SongIndex from "../SongIndex";
import SongInfo from "../SongInfo";
import SongDuration from "../SongDuration";
import SongDateAdded from "../SongDateAdded";
// others
import { cn } from "@/lib/utils";

const LikedSongRow = ({ song, index }: { song: ILikedSong; index: number }) => {
  const { setCurrentTrack, currentTrack, isPlaying } = usePlayer();
  const isActive = currentTrack?.videoId === song.videoId;
  const isCurrentlyPlaying = isActive && isPlaying;

  return (
    <div
      onClick={() => setCurrentTrack(song)}
      className={cn(
        "group hover:bg-muted grid cursor-pointer grid-cols-[2rem_minmax(0,2fr)_minmax(0,1fr)_5rem] items-center gap-4 rounded-md px-4 py-2 transition",
        isActive ? "bg-muted" : "hover:bg-muted"
      )}
    >
      <SongIndex {...{ index, song }} />
      <SongInfo {...{ song, isActive, isPlaying: isCurrentlyPlaying }} />
      <SongDateAdded song={song} />
      <SongDuration song={song} />
    </div>
  );
};

export default LikedSongRow;
