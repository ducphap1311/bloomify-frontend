// types
import type { ISong } from "@/types/Header";
// others
import { cn } from "@/lib/utils";

const SongInfo = ({ song, isActive }: { song: ISong; isActive: boolean }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="size-10 shrink-0 rounded bg-linear-to-br from-blue-500 to-violet-600" />
      <div className="flex min-w-0 flex-col">
        <span
          className={cn(
            "text-foreground truncate text-sm font-medium",
            isActive ? "text-green-500" : "text-foreground"
          )}
        >
          {song.title}
        </span>
        <span className="text-muted-foreground truncate text-xs">
          {song.author}
        </span>
      </div>
    </div>
  );
};

export default SongInfo;
