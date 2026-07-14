"use client";
// libs
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

const DURATION = 252;
const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);

  return `${m}:${s.toString().padStart(2, "0")}`;
};

const ProgressBar = () => {
  const [current, setCurrent] = useState<number>(83);

  return (
    <div className="flex w-full items-center gap-2">
      <span className="text-muted-foreground w-10 text-right text-xs tabular-nums">
        {formatTime(current)}
      </span>
      <Slider
        value={current}
        onValueChange={(value) => setCurrent(value as number)}
        min={0}
        max={DURATION}
        className="flex-1"
      />
      <span className="text-muted-foreground w-10 text-xs tabular-nums">
        {formatTime(DURATION)}
      </span>
    </div>
  );
};

export default ProgressBar;
