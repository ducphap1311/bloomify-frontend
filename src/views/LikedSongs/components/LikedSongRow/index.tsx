"use client";
// types
import type { ISong } from "@/types/common";
// hooks
import { usePlayer } from "@/hooks";
// components
import SongIndex from "../SongIndex";
import SongInfo from "../SongInfo";
import SongDuration from "../SongDuration";
import SongDateAdded from "../SongDateAdded";
import AddToPlaylistMenu from "@/components/AddToPlaylistMenu";
// others
import { cn } from "@/lib/utils";
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const LikedSongRow = ({
  song,
  index,
  songs
}: {
  song: ISong;
  index: number;
  songs: ISong[];
}) => {
  const { togglePlay, currentTrack, isPlaying, playQueue, currentQueueId } =
    usePlayer();
  const isActive =
    currentTrack?._id === song._id && currentQueueId === LIKED_QUEUE_ID;
  const isCurrentlyPlaying = isActive && isPlaying;

  const handleRowClick = () => {
    if (isActive) togglePlay();
    else playQueue(songs, index, LIKED_QUEUE_ID);
  };

  return (
    <div
      onClick={handleRowClick}
      className={cn(
        "group hover:bg-muted grid cursor-pointer grid-cols-[minmax(0,1fr)_2rem_2.5rem] items-center gap-2 rounded-md px-2 py-2 transition md:grid-cols-[2rem_minmax(0,2fr)_minmax(0,1fr)_2.5rem_5rem] md:gap-4 md:px-4",
        isActive ? "bg-muted" : "hover:bg-muted"
      )}
    >
      <SongIndex {...{ index, song, songs }} />
      <SongInfo {...{ song, isActive, isPlaying: isCurrentlyPlaying }} />
      <SongDateAdded song={song} />
      <span className="flex justify-center opacity-100 transition focus-within:opacity-100 md:opacity-0 md:group-hover:opacity-100">
        <AddToPlaylistMenu song={song} />
      </span>
      <SongDuration song={song} />
    </div>
  );
};

export default LikedSongRow;
