"use client";
// libs
import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { Command as CommandPrimitive } from "cmdk";
// types
import type { SetState } from "@/types/common";
// hooks
import { useSearchFocus } from "@/hooks";

const SongSearchInput = ({
  isListOpen,
  setIsResultDropdownOpen,
  songSearchInput,
  setSongSearchInput
}: {
  isListOpen: boolean;
  setIsResultDropdownOpen: SetState<boolean>;
  songSearchInput: string;
  setSongSearchInput: SetState<string>;
}) => {
  const { searchInputRef } = useSearchFocus();
  const listIdRef = useRef<string | null>(null);

  useEffect(() => {
    const input = searchInputRef.current;
    if (!input) return;

    listIdRef.current ??= input.getAttribute("aria-controls");
    input.setAttribute("aria-expanded", String(isListOpen));

    if (isListOpen && listIdRef.current) {
      input.setAttribute("aria-controls", listIdRef.current);
    } else {
      input.removeAttribute("aria-controls");
    }
  }, [isListOpen, searchInputRef]);

  return (
    <div className="relative">
      <Search className="text-muted-foreground absolute top-1/2 left-3 size-5 -translate-y-1/2 sm:left-4" />
      <CommandPrimitive.Input
        ref={searchInputRef}
        placeholder="Search for songs, artists, or albums"
        aria-label="Search songs"
        onFocus={() => setIsResultDropdownOpen(true)}
        onValueChange={(value) => {
          setSongSearchInput(value);
          setIsResultDropdownOpen(true);
        }}
        value={songSearchInput}
        className="placeholder:text-muted-foreground bg-muted-foreground/5 border-input focus:bg-background h-11 w-full rounded-full border pr-4 pl-10 text-sm outline-none sm:pl-12"
      />
    </div>
  );
};

export default SongSearchInput;
