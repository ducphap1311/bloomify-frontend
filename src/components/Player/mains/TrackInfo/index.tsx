"use client";
// libs
import { Heart } from "lucide-react";
import { useState } from "react";
// others
import { cn } from "@/lib/utils";

const TrackInfo = () => {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  return (
    <div className="flex items-center gap-3">
      <div className="bg-muted size-12 shrink-0 rounded-md" />
      <div className="flex min-w-0 flex-col">
        <span className="text-foreground truncate text-sm font-semibold">
          City of stars
        </span>
        <span className="text-muted-foreground truncate text-xs tracking-wide">
          Bloomify
        </span>
      </div>
      <button
        onClick={() => setIsFavorite((prev) => !prev)}
        className={cn(
          "ml-2 shrink-0 cursor-pointer transition hover:scale-110 active:scale-90",
          isFavorite
            ? "text-red-500/80"
            : "text-muted-foreground hover:text-red-500"
        )}
      >
        <Heart className={cn("size-5", isFavorite && "fill-current")} />
      </button>
    </div>
  );
};

export default TrackInfo;
