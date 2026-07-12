// libs
import { SearchX } from "lucide-react";

const VideoNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
      <div className="bg-muted flex size-12 items-center justify-center rounded-full">
        <SearchX className="text-muted-foreground size-6" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">No results found</p>
        <p className="text-muted-foreground text-xs">
          Try searching with different keywords
        </p>
      </div>
    </div>
  );
};

export default VideoNotFound;
