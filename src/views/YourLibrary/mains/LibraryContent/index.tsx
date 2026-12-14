"use client";
// types
import type { ILibraryItem, TLibraryTab } from "@/types/YourLibrary";
// dataSources
import { LIBRARY_GRADIENTS, LIBRARY_TAB_KEYS } from "@/dataSources/YourLibrary";
// components
import LibraryTabs from "../../components/LibraryTabs";
import LibraryGrid from "../../components/LibraryGrid";
// hooks
import { useLikedSongs, usePlaylists, useQueryParam } from "@/hooks";
// others
import CONSTANTS from "@/constants";
import { getPlaylistPath } from "@/lib/playlistPath";

const { LIKED_QUEUE_ID, ROUTES } = CONSTANTS;
const { LIKED_SONGS } = ROUTES;

const LibraryContent = () => {
  const [tab, setTab] = useQueryParam<TLibraryTab>(
    "tab",
    "all",
    LIBRARY_TAB_KEYS
  );

  const { data: likedSongs = [] } = useLikedSongs();
  const { data: playlists = [], isLoading, isError, refetch } = usePlaylists();

  const likedItem: ILibraryItem = {
    id: LIKED_QUEUE_ID,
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
    href: getPlaylistPath(p)
  }));

  const items =
    tab === "liked"
      ? [likedItem]
      : tab === "playlists"
        ? playlistItems
        : [likedItem, ...playlistItems];

  return (
    <div className="flex flex-col gap-6">
      <LibraryTabs tab={tab} setTab={setTab} />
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
