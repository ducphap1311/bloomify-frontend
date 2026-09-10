// components
import SongSearchFilterInput from "@/components/SongSearchFilterInput";

const HistoryToolbar = ({
  query,
  onQueryChange,
  total,
  isSearching
}: {
  query: string;
  onQueryChange: (value: string) => void;
  total: number;
  isSearching: boolean;
}) => {
  return (
    <div className="flex items-center justify-between gap-3 sm:gap-4">
      <SongSearchFilterInput
        value={query}
        onChange={onQueryChange}
        placeholder="Search your history"
        className="w-full max-w-72"
      />
      <span className="text-muted-foreground shrink-0 text-sm">
        {isSearching
          ? `${total} ${total === 1 ? "result" : "results"}`
          : `${total} ${total === 1 ? "song" : "songs"}`}
      </span>
    </div>
  );
};

export default HistoryToolbar;
