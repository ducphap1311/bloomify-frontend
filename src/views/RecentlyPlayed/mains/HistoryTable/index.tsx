"use client";
// components
import HistoryTableHeader from "../../components/HistoryTableHeader";
import HistoryToolbar from "../../components/HistoryToolbar";
import HistoryRowList from "../../components/HistoryRowList";
import HistoryLoadMore from "../../components/HistoryLoadMore";
// hooks
import { useInfiniteScroll, useSearchQueryParam } from "@/hooks";
import useInfiniteHistory from "../../hooks/useInfiniteHistory";

const HistoryTable = () => {
  const { query, setQuery, debouncedQuery } = useSearchQueryParam();
  const {
    data,
    isLoading,
    isFetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useInfiniteHistory(debouncedQuery);
  const sentinelRef = useInfiniteScroll(
    fetchNextPage,
    hasNextPage && !isFetchingNextPage
  );

  const allSongs = data?.pages.flatMap((page) => page.songs) ?? [];
  const songs = Array.from(
    new Map(allSongs.map((song) => [song.videoId, song])).values()
  );
  const total = data?.pages[data.pages.length - 1]?.total ?? 0;

  const isSearching = !!debouncedQuery.trim();
  const isSearchPending = isFetching || query.trim() !== debouncedQuery.trim();

  return (
    <div className="flex flex-col gap-4 px-4 py-5 md:px-6 md:py-6 lg:px-8">
      <HistoryToolbar
        query={query}
        onQueryChange={setQuery}
        total={total}
        isSearching={isSearching}
      />
      <div className="flex flex-col">
        <HistoryTableHeader />
        <HistoryRowList
          songs={songs}
          isLoading={isLoading || (isSearchPending && !songs.length)}
          query={debouncedQuery}
        />
        <HistoryLoadMore {...{ isFetchingNextPage, sentinelRef }} />
      </div>
    </div>
  );
};

export default HistoryTable;
