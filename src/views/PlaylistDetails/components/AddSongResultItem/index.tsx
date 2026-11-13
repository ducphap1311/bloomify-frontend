// libs
import Image from "next/image";
import { Check } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// components
import { Button } from "@/components/ui/button";

const AddSongResultItem = ({
  song,
  isAdded,
  isPending,
  onAdd
}: {
  song: ISong;
  isAdded: boolean;
  isPending: boolean;
  onAdd: () => void;
}) => (
  <div className="hover:bg-muted flex items-center gap-3 rounded-md p-2">
    <Image
      src={song.thumbnail}
      alt={song.title}
      width={80}
      height={80}
      className="size-10 shrink-0 rounded object-cover"
    />
    <div className="flex min-w-0 flex-col">
      <span className="truncate text-sm font-medium">{song.title}</span>
      <span className="text-muted-foreground truncate text-xs">
        {song.author}
      </span>
    </div>
    <Button
      size="sm"
      variant={isAdded ? "outline" : "default"}
      loading={isPending}
      disabled={isAdded}
      aria-label={isAdded ? `${song.title} added` : `Add ${song.title}`}
      onClick={onAdd}
      className="ml-auto w-14 cursor-pointer"
    >
      {isPending ? null : isAdded ? <Check className="size-4" /> : "Add"}
    </Button>
  </div>
);

export default AddSongResultItem;
