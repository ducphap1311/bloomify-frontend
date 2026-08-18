// libs
import Link from "next/link";
import { Heart, Music } from "lucide-react";
// types
import type { ILibraryItem } from "@/types/YourLibrary";
// others
import { cn } from "@/lib/utils";

const LibraryCard = ({ item }: { item: ILibraryItem }) => {
  const Icon = item.kind === "liked" ? Heart : Music;

  return (
    <Link href={item.href} className="group cursor-pointer">
      <div className="flex flex-col gap-3">
        <div
          className={cn(
            "flex aspect-square items-center justify-center rounded-xl bg-linear-to-br transition group-hover:brightness-105",
            item.gradient
          )}
        >
          <Icon className="size-14 text-white/90" />
        </div>
        <div className="flex flex-col">
          <span className="truncate font-semibold">{item.title}</span>
          <span className="text-muted-foreground truncate text-sm">
            {item.subtitle}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default LibraryCard;
