"use client";
// libs
import { useState } from "react";
// types
import type {
  ILibraryItem,
  TLibrarySortKey,
  TLibraryTab
} from "@/types/YourLibrary";
// dataSources
import { LIBRARY_GRADIENTS } from "@/dataSources/YourLibrary";
// components
import LibraryTabs from "../../components/LibraryTabs";
import LibrarySort from "../../components/LibrarySort";
import LibraryGrid from "../../components/LibraryGrid";
// hooks
import { useLikedSongs, usePlaylists } from "@/hooks";
// others
import CONSTANTS from "@/constants";

const { LIKED_SONGS } = CONSTANTS.ROUTES;

const LibraryContent = () => {
  const [tab, setTab] = useState<TLibraryTab>("all");
  const [sort, setSort] = useState<TLibrarySortKey>("recent");

  const { data: likedSongs = [] } = useLikedSongs();
  const { data: playlists = [], isLoading, isError, refetch } = usePlaylists();

  const likedItem: ILibraryItem = {
    id: "liked",
    title: "Liked Songs",
    subtitle: `${likedSongs.length} songs · Liked`,
    href: LIKED_SONGS,
    gradient: "from-violet-500 to-purple-600",
    kind: "liked"
  };

  const playlistItems: ILibraryItem[] = playlists.map((p, i) => ({
    id: p._id,
    title: p.name,
    subtitle: `${p.songCount} songs · Playlist`,
    gradient: LIBRARY_GRADIENTS[i % LIBRARY_GRADIENTS.length],
    kind: "playlist",
    href: `/playlists/${p._id}`
  }));

  const sortedPlaylists =
    sort === "name"
      ? [...playlistItems].sort((a, b) => a.title.localeCompare(b.title))
      : playlistItems;

  const items =
    tab === "liked"
      ? [likedItem]
      : tab === "playlists"
        ? sortedPlaylists
        : [likedItem, ...sortedPlaylists];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <LibraryTabs tab={tab} setTab={setTab} />
        <LibrarySort sort={sort} setSort={setSort} />
      </div>
      <LibraryGrid
        items={items}
        isLoading={isLoading}
        isError={isError}
        onRetry={() => refetch()}
      />
    </div>
  );
};

export default LibraryContent;
