// libs
import type { LucideIcon } from "lucide-react";
// others
import { cn } from "@/lib/utils";

const DialogIconBadge = ({
  icon: Icon,
  className
}: {
  icon: LucideIcon;
  className?: string;
}) => {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-full",
        className
      )}
    >
      <Icon className="size-5" />
    </span>
  );
};

export default DialogIconBadge;
