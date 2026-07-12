"use client";
// libs
import { useState } from "react";
// components
import { Command } from "@/components/ui/command";
import VideoSearchInput from "../../components/VideoSearchInput";
import VideoSearchDropdown from "../../components/VideoSearchDropdown";

const VideoSearch = () => {
  const [isResultDropdownOpen, setIsResultDropdownOpen] =
    useState<boolean>(false);
  const [videoSearchInput, setVideoSearchInput] = useState<string>("");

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
        <VideoSearchInput
          {...{
            setIsResultDropdownOpen,
            videoSearchInput,
            setVideoSearchInput
          }}
        />
        <VideoSearchDropdown
          {...{
            videoSearchInput,
            setIsResultDropdownOpen,
            setVideoSearchInput,
            isResultDropdownOpen
          }}
        />
      </Command>
    </div>
  );
};

export default VideoSearch;
