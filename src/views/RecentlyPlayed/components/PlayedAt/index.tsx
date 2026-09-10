// types
import type { IHistorySong } from "@/types/common";

const RELATIVE_FORMATTER = new Intl.RelativeTimeFormat("en-US", {
  numeric: "auto"
});
const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;

const formatPlayedAt = (playedAt: string) => {
  const date = new Date(playedAt);
  const seconds = Math.round((Date.now() - date.getTime()) / 1000);

  if (seconds < MINUTE) return "Just now";
  if (seconds < HOUR)
    return RELATIVE_FORMATTER.format(-Math.floor(seconds / MINUTE), "minute");
  if (seconds < DAY)
    return RELATIVE_FORMATTER.format(-Math.floor(seconds / HOUR), "hour");
  if (seconds < WEEK)
    return RELATIVE_FORMATTER.format(-Math.floor(seconds / DAY), "day");

  return DATE_FORMATTER.format(date);
};

const PlayedAt = ({ song }: { song: IHistorySong }) => {
  return (
    <span className="text-muted-foreground truncate text-xs md:text-sm">
      {formatPlayedAt(song.playedAt)}
    </span>
  );
};

export default PlayedAt;
