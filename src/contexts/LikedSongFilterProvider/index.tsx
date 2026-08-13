"use client";
// libs
import { createContext, useContext, useMemo, useState } from "react";
// types
import type { ISong } from "@/types/common";
import type { SortDir, SortKey } from "@/types/LikedSongs";
// hooks
import { useLikedSongs, useDebounce } from "@/hooks";
// others
import { filterSongs, sortSongs } from "@/utils/LikedSongs";

interface ILikedSongsFilterValue {
  songs: ISong[];
  visibleSongs: ISong[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  query: string;
  setQuery: (v: string) => void;
  sortKey: SortKey;
  setSortKey: (k: SortKey) => void;
  sortDir: SortDir;
  setSortDir: (d: SortDir) => void;
}

const LikedSongsFilterContext = createContext<ILikedSongsFilterValue | null>(
  null
);

export const LikedSongsFilterProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const { data: songs = [], isLoading, isError, refetch } = useLikedSongs();
  const [query, setQuery] = useState<string>("");
  const [sortKey, setSortKey] = useState<SortKey>("dateAdded");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const debouncedQuery = useDebounce(query);

  const visibleSongs = useMemo(
    () => sortSongs(filterSongs(songs, debouncedQuery), sortKey, sortDir),
    [songs, debouncedQuery, sortKey, sortDir]
  );

  return (
    <LikedSongsFilterContext.Provider
      value={{
        songs,
        visibleSongs,
        isLoading,
        isError,
        refetch: () => refetch(),
        query,
        setQuery,
        sortKey,
        setSortKey,
        sortDir,
        setSortDir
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
