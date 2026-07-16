"use client";
// libs
import { Volume2, VolumeX } from "lucide-react";
import { useRef } from "react";
// components
import { Slider } from "@/components/ui/slider";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";

const VolumeControl = () => {
  const { volume, changeVolume } = usePlayer();
  const prevVolumeRef = useRef<number>(volume);

  const toggleMute = () => {
    if (volume > 0) {
      prevVolumeRef.current = volume;
      changeVolume(0);
    } else {
      changeVolume(prevVolumeRef.current || 75);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleMute}
        className="text-muted-foreground hover:text-foreground cursor-pointer transition"
      >
        {volume === 0 ? (
          <VolumeX className="size-5" />
        ) : (
          <Volume2 className="size-5" />
        )}
      </button>
      <div className="w-24">
        <Slider
          value={volume}
          onValueChange={(value) => changeVolume(value as number)}
          min={0}
          max={100}
        />
      </div>
    </div>
  );
};

export default VolumeControl;
