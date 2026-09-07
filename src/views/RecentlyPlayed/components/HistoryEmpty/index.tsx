// libs
import { Music } from "lucide-react";

const HistoryEmpty = () => {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
      <div className="bg-muted flex size-14 items-center justify-center rounded-full">
        <Music className="text-muted-foreground size-6" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">No listening history yet</p>
        <p className="text-muted-foreground text-xs">
          Play a song and it will show up here
        </p>
      </div>
    </div>
  );
};

export default HistoryEmpty;
