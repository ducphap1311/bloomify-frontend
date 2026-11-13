"use client";
// libs
import { useState } from "react";
// components
import { Command } from "@/components/ui/command";
import SongSearchInput from "../../components/SongSearchInput";
import SongSearchDropdown from "../../components/SongSearchDropdown";
// hooks
import { useDebounce } from "@/hooks";

const SongSearch = () => {
  const [isResultDropdownOpen, setIsResultDropdownOpen] =
    useState<boolean>(false);
  const [songSearchInput, setSongSearchInput] = useState<string>("");
  const debouncedSongSearchInput = useDebounce(songSearchInput, 400);

  const isListOpen =
    isResultDropdownOpen && debouncedSongSearchInput.trim().length > 0;

  return (
    <div
      className="relative w-full max-w-xl"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          setIsResultDropdownOpen(false);
      }}
    >
      <Command
        className="overflow-visible bg-transparent p-0"
        shouldFilter={false}
      >
        <SongSearchInput
          {...{
            isListOpen,
            setIsResultDropdownOpen,
            songSearchInput,
            setSongSearchInput
          }}
        />
        <SongSearchDropdown
          {...{
            debouncedSongSearchInput,
            isListOpen,
            setIsResultDropdownOpen,
            setSongSearchInput
          }}
        />
      </Command>
    </div>
  );
};

export default SongSearch;
