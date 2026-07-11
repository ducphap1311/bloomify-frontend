// libs
import { Search } from "lucide-react";
// components
import { Input } from "@/components/ui/input";

const VideoSearchInput = () => {
  return (
    <div className="relative w-full max-w-xl">
      <Search className="text-muted-foreground absolute top-1/2 left-4 size-5 -translate-y-1/2" />
      <Input
        placeholder="Search for songs, artists, or albums"
        className="placeholder:text-muted-foreground bg-muted-foreground/5 h-11 rounded-full border-gray-300 pl-12 focus:bg-white"
      />
    </div>
  );
};

export default VideoSearchInput;
