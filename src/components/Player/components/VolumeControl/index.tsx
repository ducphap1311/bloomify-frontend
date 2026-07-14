"use client";
// libs
import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
// components
import { Slider } from "@/components/ui/slider";

const VolumeControl = () => {
  const [volume, setVolume] = useState<number>(75);

  return (
    <div className="flex items-center gap-2">
      <button className="text-muted-foreground hover:text-foreground cursor-pointer transition">
        {volume === 0 ? (
          <VolumeX className="size-5" />
        ) : (
          <Volume2 className="size-5" />
        )}
      </button>
      <div className="w-24">
        <Slider
          value={volume}
          onValueChange={(value) => setVolume(value as number)}
          min={0}
          max={100}
        />
      </div>
    </div>
  );
};

export default VolumeControl;
