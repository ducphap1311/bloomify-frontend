"use client";
// libs
import { TrendingUp } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
// hooks
import { useSearchFocus } from "@/hooks";

const ExploreMusicButton = () => {
  const { focusSearch } = useSearchFocus();

  return (
    <Button
      variant="outline"
      size="lg"
      onClick={focusSearch}
      className="cursor-pointer self-end px-4"
    >
      <TrendingUp className="size-4" />
      Explore new music
    </Button>
  );
};

export default ExploreMusicButton;
