"use client";
import { Heart } from "lucide-react";
import { useState } from "react";
// others
import { cn } from "@/lib/utils";

const FavoriteHeart = () => {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  return (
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
  );
};

export default FavoriteHeart;
