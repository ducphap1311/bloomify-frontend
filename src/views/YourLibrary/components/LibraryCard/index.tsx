// libs
import Link from "next/link";
import { Heart, Music } from "lucide-react";
// types
import type { ILibraryItem } from "@/types/YourLibrary";
// others
import { cn } from "@/lib/utils";

const LibraryCard = ({ item }: { item: ILibraryItem }) => {
  const Icon = item.kind === "liked" ? Heart : Music;

  const content = (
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
  );

  return item.href ? (
    <Link href={item.href} className="group cursor-pointer">
      {content}
    </Link>
  ) : (
    <div className="group cursor-default">{content}</div>
  );
};

export default LibraryCard;
