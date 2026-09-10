// types
import type { ISong } from "@/types/common";

const DATE_ADDED_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true
});

const SongDateAdded = ({ song }: { song: ISong }) => {
  return (
    <span className="text-muted-foreground hidden truncate text-sm md:block">
      {DATE_ADDED_FORMATTER.format(
        new Date((song.likedAt ?? song.createdAt) as string)
      )}
    </span>
  );
};

export default SongDateAdded;
