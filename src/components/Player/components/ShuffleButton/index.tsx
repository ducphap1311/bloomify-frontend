"use client";
// libs
import { Shuffle } from "lucide-react";
// components
import PlayerControlButton from "../PlayerControlButton";
// hooks
import { usePlayer } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const ShuffleButton = () => {
  const { isShuffle, toggleShuffle } = usePlayer();

  return (
    <PlayerControlButton
      label={isShuffle ? "Disable shuffle" : "Enable shuffle"}
      pressed={isShuffle}
      onClick={toggleShuffle}
      className={cn(
        "p-2 transition hover:scale-110 active:scale-95 md:p-0",
        isShuffle
          ? "text-green-500"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Shuffle className="size-4" />
    </PlayerControlButton>
  );
};

export default ShuffleButton;
