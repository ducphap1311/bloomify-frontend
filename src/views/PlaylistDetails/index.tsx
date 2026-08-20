"use client";
import { useState } from "react";
// components
import BackToLibrary from "../YourLibrary/components/BackToLibrary";
import PlaylistBanner from "./mains/PlaylistBanner";
import PlaylistDetailsSkeleton from "./mains/PlaylistDetailsSkeleton";
import PlaylistNotFound from "./mains/PlaylistNotFound";
import PlaylistSongList from "./mains/PlaylistSongList";
// hooks
import { usePlaylist } from "@/hooks";

const PlaylistDetails = ({ id }: { id: string }) => {
  const { data: playlist, isLoading, isError } = usePlaylist(id);
  const [query, setQuery] = useState<string>("");

  if (isLoading) return <PlaylistDetailsSkeleton />;

  if (isError || !playlist) return <PlaylistNotFound />;

  return (
    <div className="flex flex-col">
      <div className="px-8 pt-3">
        <BackToLibrary />
      </div>
      {isLoading ? (
        <PlaylistDetailsSkeleton />
      ) : isError || !playlist ? (
        <PlaylistNotFound />
      ) : (
        <>
          <PlaylistBanner {...{ playlist, query, setQuery }} />
          <PlaylistSongList playlist={playlist} query={query} />
        </>
      )}
    </div>
  );
};

export default PlaylistDetails;
