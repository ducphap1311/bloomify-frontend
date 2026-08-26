// libs
import { CircleAlert } from "lucide-react";

const LibraryError = ({ onRetry }: { onRetry: () => void }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
      <div className="bg-destructive/10 text-destructive flex size-14 items-center justify-center rounded-full">
        <CircleAlert className="size-7" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">Could not load your library</p>
        <p className="text-muted-foreground text-xs">Please try again</p>
      </div>
      <button
        className="bg-muted hover:bg-muted-foreground/20 cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition"
        onClick={onRetry}
      >
        Retry
      </button>
    </div>
  );
};

export default LibraryError;
