"use client";
// libs
import { Slider } from "@/components/ui/slider";
// hooks
import { usePlayerProgress } from "@/hooks";

const formatTime = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);

  if (h > 0) {
    return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }
  return `${m}:${s.toString().padStart(2, "0")}`;
};

const ProgressBar = () => {
  const { currentTime, duration, seek } = usePlayerProgress();

  return (
    <div className="flex w-full min-w-0 items-center gap-2">
      <span className="text-muted-foreground w-10 text-right text-xs tabular-nums">
        {formatTime(currentTime)}
      </span>
      <Slider
        value={Math.floor(currentTime)}
        onValueChange={(value) => seek(value as number)}
        min={0}
        max={duration || 0}
        getThumbAriaLabel={() => "Seek"}
        getThumbAriaValueText={(_, value) =>
          `${formatTime(value)} of ${formatTime(duration)}`
        }
        className="flex-1"
      />
      <span className="text-muted-foreground w-10 text-xs tabular-nums">
        {formatTime(duration)}
      </span>
    </div>
  );
};

export default ProgressBar;
