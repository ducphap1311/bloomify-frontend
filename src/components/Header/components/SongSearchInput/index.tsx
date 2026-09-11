"use client";
// libs
import { Search } from "lucide-react";
import { Command as CommandPrimitive } from "cmdk";
// types
import type { SetState } from "@/types/common";
// hooks
import { useSearchFocus } from "@/hooks";

const SongSearchInput = ({
  setIsResultDropdownOpen,
  songSearchInput,
  setSongSearchInput
}: {
  setIsResultDropdownOpen: SetState<boolean>;
  songSearchInput: string;
  setSongSearchInput: SetState<string>;
}) => {
  const { searchInputRef } = useSearchFocus();

  return (
    <div className="relative">
      <Search className="text-muted-foreground absolute top-1/2 left-3 size-5 -translate-y-1/2 sm:left-4" />
      <CommandPrimitive.Input
        ref={searchInputRef}
        placeholder="Search for songs, artists, or albums"
        aria-label="Search songs"
        onFocus={() => setIsResultDropdownOpen(true)}
        onValueChange={(value) => setSongSearchInput(value)}
        value={songSearchInput}
        className="placeholder:text-muted-foreground bg-muted-foreground/5 border-input focus:bg-background h-11 w-full rounded-full border pr-4 pl-10 text-sm outline-none sm:pl-12"
      />
    </div>
  );
};

export default SongSearchInput;
