"use client";
// libs
import { createContext, useContext } from "react";
// types
import type { ISong } from "@/types/common";
// hooks
import {
  useLikedSongs,
  useReorderLikedSongs,
  useSearchQueryParam
} from "@/hooks";

interface ILikedSongsFilterValue {
  songs: ISong[];
  visibleSongs: ISong[];
  isLoading: boolean;
  isSearchPending: boolean;
  isError: boolean;
  refetch: () => void;
  query: string;
  setQuery: (v: string) => void;
  isSearching: boolean;
  canReorder: boolean;
  reorderSongs: (activeId: string, overId: string) => void;
}

const LikedSongsFilterContext = createContext<ILikedSongsFilterValue | null>(
  null
);

export const LikedSongsFilterProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const { query, setQuery, debouncedQuery } = useSearchQueryParam();
  const isSearching = !!debouncedQuery.trim();
  const {
    data: songs = [],
    isLoading,
    isFetching,
    isError,
    refetch
  } = useLikedSongs(debouncedQuery);
  const reorderSongs = useReorderLikedSongs();

  const visibleSongs = songs;
  const canReorder = !query.trim();
  const isSearchPending = isFetching || query.trim() !== debouncedQuery.trim();

  return (
    <LikedSongsFilterContext.Provider
      value={{
        songs,
        visibleSongs,
        isLoading,
        isSearchPending,
        isError,
        refetch: () => refetch(),
        query,
        setQuery,
        isSearching,
        canReorder,
        reorderSongs
      }}
    >
      {children}
    </LikedSongsFilterContext.Provider>
  );
};

export const useLikedSongsFilter = () => {
  const context = useContext(LikedSongsFilterContext);
  if (!context) {
    throw new Error(
      "useLikedSongsFilter must be used within LikedSongsFilterProvider"
    );
  }

  return context;
};
