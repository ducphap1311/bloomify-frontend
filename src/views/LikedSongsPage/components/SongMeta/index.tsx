// types
import type { ISong } from "@/types/common";
// others
import { cn } from "@/lib/utils";

const SongMeta = ({ song, isActive }: { song: ISong; isActive: boolean }) => {
  return (
    <div className="flex min-w-0 flex-col">
      <span
        className={cn(
          "text-foreground truncate text-sm font-medium",
          isActive ? "text-blue-600" : "text-foreground"
        )}
      >
        {song.title}
      </span>
      <span className="text-muted-foreground truncate text-xs">
        {song.author}
      </span>
    </div>
  );
};

export default SongMeta;
