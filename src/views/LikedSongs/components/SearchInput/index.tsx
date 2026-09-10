"use client";
// components
import SongSearchFilterInput from "@/components/SongSearchFilterInput";
// hooks
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";

const SearchInput = () => {
  const { query, setQuery } = useLikedSongsFilter();

  return (
    <SongSearchFilterInput
      value={query}
      onChange={setQuery}
      placeholder="Search in liked songs"
      className="w-full sm:w-72"
    />
  );
};

export default SearchInput;
