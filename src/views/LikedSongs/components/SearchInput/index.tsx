"use client";
// libs
import { Search } from "lucide-react";
// components
import { Input } from "@/components/ui/input";
// hooks
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";

const SearchInput = () => {
  const { query, setQuery } = useLikedSongsFilter();

  return (
    <div className="relative">
      <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2 outline-none" />
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search in liked songs"
        className="h-9 w-56 pl-9"
      />
    </div>
  );
};

export default SearchInput;
