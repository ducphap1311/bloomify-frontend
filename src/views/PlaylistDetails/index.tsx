"use client";
// libs
import { useState } from "react";
// components
import PlaylistBanner from "./mains/PlaylistBanner";
import PlaylistDetailsSkeleton from "./mains/PlaylistDetailsSkeleton";
import PlaylistNotFound from "./mains/PlaylistNotFound";
import PlaylistSongList from "./mains/PlaylistSongList";
// hooks
import { useDebounce, usePlaylist } from "@/hooks";

const PlaylistDetails = ({ id }: { id: string }) => {
  const [query, setQuery] = useState<string>("");
  const debouncedQuery = useDebounce(query, 400);
  const isSearching = !!debouncedQuery.trim();
  const {
    data: playlist,
    isLoading,
    isFetching,
    isError
  } = usePlaylist(id, debouncedQuery);

  // pending = đang fetch HOẶC đang gõ chờ debounce (data hiện tại là của từ khoá cũ)
  const isSearchPending = isFetching || query.trim() !== debouncedQuery.trim();

  if (isLoading) return <PlaylistDetailsSkeleton />;

  if (isError || !playlist) return <PlaylistNotFound />;

  return (
    <div className="flex flex-col">
      <PlaylistBanner {...{ playlist, query, setQuery }} />
      <PlaylistSongList
        {...{ playlist, isSearching, isSearchPending }}
        query={debouncedQuery}
      />
    </div>
  );
};

export default PlaylistDetails;
