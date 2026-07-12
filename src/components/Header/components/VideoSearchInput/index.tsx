// libs
import { Search } from "lucide-react";
import { Command as CommandPrimitive } from "cmdk";
// types
import type { SetState } from "@/types/common";

const VideoSearchInput = ({
  setIsResultDropdownOpen,
  videoSearchInput,
  setVideoSearchInput
}: {
  setIsResultDropdownOpen: SetState<boolean>;
  videoSearchInput: string;
  setVideoSearchInput: SetState<string>;
}) => {
  return (
    <div className="relative">
      <Search className="text-muted-foreground absolute top-1/2 left-4 size-5 -translate-y-1/2" />
      <CommandPrimitive.Input
        placeholder="Search for songs, artists, or albums"
        onFocus={() => setIsResultDropdownOpen(true)}
        onValueChange={(value) => setVideoSearchInput(value)}
        value={videoSearchInput}
        className="placeholder:text-muted-foreground bg-muted-foreground/5 h-11 w-full rounded-full border border-gray-300 pr-4 pl-12 text-sm outline-none focus:bg-white"
      />
    </div>
  );
};

export default VideoSearchInput;
