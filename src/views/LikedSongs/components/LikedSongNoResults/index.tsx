// libs
import { SearchX } from "lucide-react";

const LikedSongNoResults = ({ query }: { query: string }) => {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
      <div className="bg-muted flex size-14 items-center justify-center rounded-full">
        <SearchX className="text-muted-foreground size-6" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">
          No results for &ldquo;{query}&rdquo;
        </p>
        <p className="text-muted-foreground text-xs">
          Try a different keyword.
        </p>
      </div>
    </div>
  );
};

export default LikedSongNoResults;
