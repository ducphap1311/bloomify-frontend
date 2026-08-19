// types
import type { ISong } from "@/types/common";
// components
import AddSongResultItem from "../AddSongResultItem";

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
}) => (
  <div className="flex max-h-80 flex-col gap-1 overflow-y-auto">
    {isFetching ? (
      <p className="text-muted-foreground p-3 text-sm">Searching…</p>
    ) : results.length ? (
      results.map((song) => (
        <AddSongResultItem
          key={song.videoId}
          song={song}
          isAdded={added.includes(song.videoId)}
          onAdd={() => onAdd(song)}
        />
      ))
    ) : query ? (
      <p className="text-muted-foreground p-3 text-sm">No results.</p>
    ) : null}
  </div>
);

export default AddSongResults;
