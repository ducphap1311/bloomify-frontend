"use client";
// types
import type { IPlaylistSong } from "@/types/common";
// components
import PlaylistSongIndex from "../PlaylistSongIndex";
import RemoveSongButton from "../RemoveSongButton";
import SongInfo from "@/views/LikedSongs/components/SongInfo";
import AddToPlaylistMenu from "@/components/AddToPlaylistMenu";
// hooks
import { usePlayer } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const PlaylistSongRow = ({
  song,
  index,
  songs,
  playlistId
}: {
  song: IPlaylistSong;
  index: number;
  songs: IPlaylistSong[];
  playlistId: string;
}) => {
  const { currentTrack, isPlaying, togglePlay, playQueue, currentQueueId } =
    usePlayer();

  const isActive =
    currentQueueId === playlistId && currentTrack?.videoId === song.videoId;
  const isCurrentlyPlaying = isActive && isPlaying;

  const handleRowClick = () => {
    if (isActive) togglePlay();
    else playQueue(songs, index, playlistId);
  };

  return (
    <div
      onClick={handleRowClick}
      className={cn(
        "group grid cursor-pointer grid-cols-[minmax(0,1fr)_2rem_2rem] items-center gap-2 rounded-md px-2 py-2 transition md:grid-cols-[2rem_minmax(0,1fr)_5rem_2rem_2rem] md:gap-4 md:px-4",
        isActive ? "bg-muted" : "hover:bg-muted"
      )}
    >
      <PlaylistSongIndex
        index={index}
        isActive={isActive}
        isPlaying={isPlaying}
        title={song.title}
      />
      <SongInfo
        song={song}
        isActive={isActive}
        isPlaying={isCurrentlyPlaying}
      />
      <span className="text-muted-foreground hidden text-right text-sm tabular-nums md:block">
        {song.duration}
      </span>
      <span className="flex justify-center opacity-100 transition focus-within:opacity-100 md:opacity-0 md:group-hover:opacity-100">
        <AddToPlaylistMenu song={song} excludePlaylistId={playlistId} />
      </span>
      <RemoveSongButton playlistId={playlistId} songId={song._id} />
    </div>
  );
};

export default PlaylistSongRow;
