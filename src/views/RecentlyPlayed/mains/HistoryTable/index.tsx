"use client";
// libs
import { useState } from "react";
// components
import SongSearchFilterInput from "@/components/SongSearchFilterInput";
import HistoryTableHeader from "../../components/HistoryTableHeader";
import HistoryRow from "../../components/HistoryRow";
import HistoryEmpty from "../../components/HistoryEmpty";
import SongRowSkeleton from "@/views/LikedSongs/components/SongRowSkeleton";
import LikedSongNoResults from "@/views/LikedSongs/components/LikedSongNoResults";
// hooks
import { useInfiniteHistory, useInfiniteScroll } from "@/hooks";

const SKELETON_ROWS = 4;
const NEXT_PAGE_SKELETON_ROWS = 3;

const HistoryTable = () => {
  const [query, setQuery] = useState<string>("");
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteHistory();
  const sentinelRef = useInfiniteScroll(
    fetchNextPage,
    hasNextPage && !isFetchingNextPage
  );

  const allSongs = data?.pages.flatMap((page) => page.songs) ?? [];
  const songs = Array.from(
    new Map(allSongs.map((song) => [song.videoId, song])).values()
  );
  const total = data?.pages[data.pages.length - 1]?.total ?? 0;

  const trimmedQuery = query.trim().toLowerCase();
  const visibleSongs = trimmedQuery
    ? songs.filter(
        (song) =>
          song.title.toLowerCase().includes(trimmedQuery) ||
          song.author.toLowerCase().includes(trimmedQuery)
      )
    : songs;

  const renderRows = () => {
    if (isLoading) {
      return Array.from({ length: SKELETON_ROWS }, (_, index) => (
        <SongRowSkeleton key={index} />
      ));
    }
    if (!songs.length) return <HistoryEmpty />;
    if (!visibleSongs.length) return <LikedSongNoResults query={query} />;

    return visibleSongs.map((song, index) => (
      <HistoryRow key={song.videoId} {...{ song, index }} />
    ));
  };

  return (
    <div className="flex flex-col gap-4 px-8 py-6">
      <div className="flex items-center justify-between gap-4">
        <SongSearchFilterInput
          value={query}
          onChange={setQuery}
          placeholder="Search your history"
          className="w-72"
        />
        <span className="text-muted-foreground text-sm">
          {trimmedQuery
            ? `${visibleSongs.length} of ${total} songs`
            : `${total} ${total === 1 ? "song" : "songs"}`}
        </span>
      </div>

      <div className="flex flex-col">
        <HistoryTableHeader />
        {renderRows()}
        {isFetchingNextPage &&
          Array.from({ length: NEXT_PAGE_SKELETON_ROWS }, (_, index) => (
            <SongRowSkeleton key={index} />
          ))}
        <div ref={sentinelRef} className="h-px" />
      </div>
    </div>
  );
};

export default HistoryTable;
