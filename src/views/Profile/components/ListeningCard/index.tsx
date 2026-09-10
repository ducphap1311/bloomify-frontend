// libs
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
// others
import { cn } from "@/lib/utils";

const ListeningCard = ({
  href,
  eyebrow,
  title,
  subtitle,
  icon: Icon,
  iconClass
}: {
  href: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  iconClass: string;
}) => {
  return (
    <Link
      href={href}
      className="bg-card hover:bg-muted/50 flex flex-col gap-3 rounded-xl border p-4 transition md:p-6"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">{eyebrow}</span>
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-lg",
            iconClass
          )}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-2xl font-bold">{title}</span>
        <span className="text-muted-foreground text-sm">{subtitle}</span>
      </div>
    </Link>
  );
};

export default ListeningCard;
