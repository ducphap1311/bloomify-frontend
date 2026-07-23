"use client";
// libs
import { Heart } from "lucide-react";
import { useState } from "react";
// others
import { cn } from "@/lib/utils";

const LikeButton = () => {
  const [isLiked, setIsLiked] = useState<boolean>(true);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        setIsLiked((prev) => !prev);
      }}
      className={cn(
        "transition",
        isLiked
          ? "text-green-500"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Heart className={cn("size-4", isLiked && "fill-current")} />
    </button>
  );
};

export default LikeButton;
