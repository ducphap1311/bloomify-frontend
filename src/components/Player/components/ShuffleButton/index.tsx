"use client";
// libs
import { Shuffle } from "lucide-react";
import { useState } from "react";
// others
import { cn } from "@/lib/utils";

const ShuffleButton = () => {
  const [isShuffle, setIsShuffle] = useState<boolean>(false);

  return (
    <button
      onClick={() => setIsShuffle((prev) => !prev)}
      className={cn(
        "cursor-pointer transition hover:scale-110 active:scale-95",
        isShuffle
          ? "text-green-500"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Shuffle className="size-4" />
    </button>
  );
};

export default ShuffleButton;
