"use client";
// libs
import { useState } from "react";
// components
import { Command } from "@/components/ui/command";
import SongSearchInput from "../../components/SongSearchInput";
import SongSearchDropdown from "../../components/SongSearchDropdown";

const SongSearch = () => {
  const [isResultDropdownOpen, setIsResultDropdownOpen] =
    useState<boolean>(false);
  const [songSearchInput, setSongSearchInput] = useState<string>("");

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
            setIsResultDropdownOpen,
            songSearchInput,
            setSongSearchInput
          }}
        />
        <SongSearchDropdown
          {...{
            songSearchInput,
            setIsResultDropdownOpen,
            setSongSearchInput,
            isResultDropdownOpen
          }}
        />
      </Command>
    </div>
  );
};

export default SongSearch;
