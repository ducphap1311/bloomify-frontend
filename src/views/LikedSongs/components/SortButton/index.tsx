"use client";
// libs
import { ArrowDownUp } from "lucide-react";
// types
import type { SortDir, SortKey } from "@/types/LikedSongs";
// dataSources
import { OPTIONS } from "@/dataSources/LikedSongs";
// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
// hooks
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";

const SortButton = () => {
  const { sortKey, setSortKey, sortDir, setSortDir } = useLikedSongsFilter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="text-muted-foreground hover:text-foreground data-[popup-open]:text-foreground flex cursor-pointer items-center outline-none">
        <ArrowDownUp className="size-5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuRadioGroup
          value={sortKey}
          onValueChange={(v) => setSortKey(v as SortKey)}
        >
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          {OPTIONS.map((o) => (
            <DropdownMenuRadioItem key={o.key} value={o.key}>
              {o.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={sortDir}
          onValueChange={(v) => setSortDir(v as SortDir)}
        >
          <DropdownMenuLabel>Direction</DropdownMenuLabel>
          <DropdownMenuRadioItem value="asc">Ascending</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="desc">Descending</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SortButton;
