// libs
import { Search, SearchX } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// components
import { Skeleton } from "@/components/ui/skeleton";
import AddSongResultItem from "../AddSongResultItem";

const SKELETON_ROWS = 4;

const AddSongResults = ({
  results,
  isFetching,
  query,
  added,
  onAdd
}: {
  results: ISong[];
  isFetching: boolean;
  query: string;
  added: string[];
  onAdd: (song: ISong) => void;
}) => {
  const containerClass = "flex h-50 flex-col gap-1 overflow-y-auto";

  if (isFetching) {
    return (
      <div className={containerClass}>
        {Array.from({ length: SKELETON_ROWS }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 rounded-md p-2">
            <Skeleton className="size-10 shrink-0 rounded" />
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Skeleton className="h-3.5 w-3/5" />
              <Skeleton className="h-3 w-2/5" />
            </div>
            <Skeleton className="h-8 w-14 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (results.length) {
    return (
      <div className={containerClass}>
        {results.map((song) => (
          <AddSongResultItem
            key={song.videoId}
            song={song}
            isAdded={added.includes(song.videoId)}
            onAdd={() => onAdd(song)}
          />
        ))}
      </div>
    );
  }

  if (query) {
    return (
      <div
        className={`${containerClass} items-center justify-center text-center`}
      >
        <div className="bg-muted flex size-12 items-center justify-center rounded-full">
          <SearchX className="text-muted-foreground size-5" />
        </div>
        <p className="mt-3 text-sm font-medium">
          No results for &ldquo;{query}&rdquo;
        </p>
        <p className="text-muted-foreground text-xs">
          Check the spelling or try a different keyword.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`${containerClass} items-center justify-center text-center`}
    >
      <div className="bg-muted flex size-12 items-center justify-center rounded-full">
        <Search className="text-muted-foreground size-5" />
      </div>
      <p className="mt-3 text-sm font-medium">Search for songs to add</p>
      <p className="text-muted-foreground text-xs">
        Try a song title or artist name.
      </p>
    </div>
  );
};

export default AddSongResults;
