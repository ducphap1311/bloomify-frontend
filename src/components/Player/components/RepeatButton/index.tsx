"use client";
// libs
import { Repeat } from "lucide-react";
import { useState } from "react";
// others
import { cn } from "@/lib/utils";

const RepeatButton = () => {
  const [isRepeat, setIsRepeat] = useState<boolean>(false);

  return (
    <button
      onClick={() => setIsRepeat((prev) => !prev)}
      className={cn(
        "cursor-pointer transition hover:scale-110 active:scale-95",
        isRepeat
          ? "text-green-500"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Repeat className="size-4" />
    </button>
  );
};

export default RepeatButton;
