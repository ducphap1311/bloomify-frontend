// libs
import { Search, SearchX } from "lucide-react";
// types
import type { IAddSongResult, ISong } from "@/types/common";
// components
import AddSongResultsSkeleton from "../AddSongResultsSkeleton";
import AddSongResultList from "../AddSongResultList";
import AddSongResultsEmpty from "../AddSongResultsEmpty";
// others
import { cn } from "@/lib/utils";

const AddSongResults = ({
  results,
  isFetching,
  query,
  added,
  pending,
  onAdd
}: {
  results: IAddSongResult[];
  isFetching: boolean;
  query: string;
  added: string[];
  pending: string[];
  onAdd: (song: ISong) => void;
}) => {
  const containerClass = "flex h-50 flex-col gap-1";
  const emptyStateClass = cn(
    containerClass,
    "items-center justify-center overflow-hidden text-center"
  );

  if (isFetching) {
    return (
      <AddSongResultsSkeleton
        className={cn(containerClass, "overflow-hidden")}
      />
    );
  }

  if (results.length) {
    return (
      <AddSongResultList
        {...{ results, added, pending, onAdd }}
        className={cn(containerClass, "overflow-y-auto")}
      />
    );
  }

  if (query) {
    return (
      <AddSongResultsEmpty
        icon={SearchX}
        title={<>No results for &ldquo;{query}&rdquo;</>}
        description="Check the spelling or try a different keyword."
        className={emptyStateClass}
      />
    );
  }

  return (
    <AddSongResultsEmpty
      icon={Search}
      title="Search for songs to add"
      description="Try a song title or artist name."
      className={emptyStateClass}
    />
  );
};

export default AddSongResults;
