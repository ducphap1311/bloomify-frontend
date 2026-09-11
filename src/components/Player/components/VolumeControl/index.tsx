"use client";
// libs
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
// components
import { Slider } from "@/components/ui/slider";
import PlayerControlButton from "../PlayerControlButton";
// hooks
import { usePlayer } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const VALUE_VISIBLE_MS = 1000;

const VolumeControl = () => {
  const { volume, changeVolume } = usePlayer();
  const prevVolumeRef = useRef<number>(volume);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isAdjusting, setIsAdjusting] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const flashValue = () => {
    setIsAdjusting(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(
      () => setIsAdjusting(false),
      VALUE_VISIBLE_MS
    );
  };

  const handleVolumeChange = (value: number) => {
    changeVolume(value);
    flashValue();
  };

  const toggleMute = () => {
    if (volume > 0) {
      prevVolumeRef.current = volume;
      changeVolume(0);
    } else {
      changeVolume(prevVolumeRef.current || 75);
    }
    flashValue();
  };

  return (
    <div className="flex items-center gap-2">
      <PlayerControlButton
        label={volume === 0 ? "Unmute" : "Mute"}
        pressed={volume === 0}
        onClick={toggleMute}
        className="text-muted-foreground hover:text-foreground transition"
      >
        {volume === 0 ? (
          <VolumeX className="size-5" />
        ) : (
          <Volume2 className="size-5" />
        )}
      </PlayerControlButton>
      <div className="w-24">
        <Slider
          value={volume}
          onValueChange={(value) => handleVolumeChange(value as number)}
          min={0}
          max={100}
          getThumbAriaLabel={() => "Volume"}
        />
      </div>
      {/* chiếm chỗ sẵn để không xô layout khi hiện/ẩn */}
      <span
        className={cn(
          "text-muted-foreground w-7 text-right text-xs tabular-nums transition-opacity",
          isAdjusting ? "opacity-100" : "opacity-0"
        )}
      >
        {volume}
      </span>
    </div>
  );
};

export default VolumeControl;
