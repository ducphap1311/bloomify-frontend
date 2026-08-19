"use client";
// components
import PlaylistBanner from "./mains/PlaylistBanner";
import PlaylistDetailsSkeleton from "./mains/PlaylistDetailsSkeleton";
import PlaylistNotFound from "./mains/PlaylistNotFound";
import PlaylistSongList from "./mains/PlaylistSongList";
// hooks
import { usePlaylist } from "@/hooks";

const PlaylistDetails = ({ id }: { id: string }) => {
  const { data: playlist, isLoading, isError } = usePlaylist(id);

  if (isLoading) return <PlaylistDetailsSkeleton />;

  if (isError || !playlist) return <PlaylistNotFound />;

  return (
    <div className="flex flex-col">
      <PlaylistBanner playlist={playlist} />
      <PlaylistSongList playlist={playlist} />
    </div>
  );
};

export default PlaylistDetails;
