// libs
import Link from "next/link";
import { Heart, Music } from "lucide-react";
// others
import { cn } from "@/lib/utils";

const ContinueCard = ({
  href,
  title,
  subtitle,
  gradient,
  isLiked = false
}: {
  href: string;
  title: string;
  subtitle: string;
  gradient: string;
  isLiked?: boolean;
}) => {
  const Icon = isLiked ? Heart : Music;

  return (
    <Link
      href={href}
      className="bg-card hover:bg-muted/50 flex items-center gap-4 rounded-xl border p-4 transition"
    >
      <div
        className={cn(
          "flex size-16 shrink-0 items-center justify-center rounded-lg bg-linear-to-br",
          gradient
        )}
      >
        <Icon
          className={cn("size-7 text-white/90", isLiked && "fill-current")}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate font-semibold">{title}</span>
        <span className="text-muted-foreground truncate text-sm">
          {subtitle}
        </span>
      </div>
    </Link>
  );
};

export default ContinueCard;
