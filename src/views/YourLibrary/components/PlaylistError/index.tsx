// libs
import { CircleAlert } from "lucide-react";

const PlaylistsError = ({ onRetry }: { onRetry: () => void }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
      <div className="bg-destructive/10 text-destructive flex size-12 items-center justify-center rounded-full">
        <CircleAlert className="size-6" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">Could not load your playlists</p>
        <p className="text-muted-foreground text-xs">Please try again</p>
      </div>
      <button
        className="bg-muted hover:bg-muted-foreground/20 rounded-full px-4 py-1.5 text-sm font-medium transition"
        onClick={onRetry}
      >
        Retry
      </button>
    </div>
  );
};

export default PlaylistsError;
