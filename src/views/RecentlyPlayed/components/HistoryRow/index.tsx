"use client";
// libs
import { Pause, Play } from "lucide-react";
// types
import type { IHistorySong } from "@/types/common";
// hooks
import { usePlayer } from "@/hooks";
// components
import SongInfo from "@/views/LikedSongs/components/SongInfo";
import PlayedAt from "../PlayedAt";
import AddToPlaylistMenu from "@/components/AddToPlaylistMenu";
// others
import { cn } from "@/lib/utils";

const HistoryRow = ({ song, index }: { song: IHistorySong; index: number }) => {
  const { togglePlay, currentTrack, isPlaying, playQueue, currentQueueId } =
    usePlayer();
  const isActive = currentTrack?.videoId === song.videoId && !currentQueueId;
  const isCurrentlyPlaying = isActive && isPlaying;

  const handleRowClick = () => {
    if (isActive) togglePlay();
    else playQueue([song], 0);
  };

  return (
    <div
      onClick={handleRowClick}
      className={cn(
        "group grid cursor-pointer grid-cols-[minmax(0,1fr)_auto_2rem] items-center gap-2 rounded-md px-2 py-2 transition md:grid-cols-[2rem_minmax(0,2fr)_minmax(0,1fr)_2.5rem] md:gap-4 md:px-4",
        isActive ? "bg-muted" : "hover:bg-muted"
      )}
    >
      <span className="text-muted-foreground hidden size-4 items-center justify-center text-sm md:flex">
        {isActive ? (
          isCurrentlyPlaying ? (
            <Pause className="size-4 fill-current" />
          ) : (
            <Play className="size-4 fill-current" />
          )
        ) : (
          <>
            <span className="group-hover:hidden">{index + 1}</span>
            <Play className="hidden size-4 fill-current group-hover:block" />
          </>
        )}
      </span>
      <SongInfo {...{ song, isActive, isPlaying: isCurrentlyPlaying }} />
      <PlayedAt song={song} />
      <span className="flex justify-center opacity-100 transition focus-within:opacity-100 md:opacity-0 md:group-hover:opacity-100">
        <AddToPlaylistMenu song={song} />
      </span>
    </div>
  );
};

export default HistoryRow;
