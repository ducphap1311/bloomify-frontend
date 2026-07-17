// libs
import { LucideIcon } from "lucide-react";
// others
import { cn } from "@/lib/utils";

const SidebarItem = ({
  icon: Icon,
  label,
  active
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
}) => {
  return (
    <button
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition",
        active
          ? "bg-muted text-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <Icon className="size-5 shrink-0" />
      <span className="truncate">{label}</span>
    </button>
  );
};

export default SidebarItem;
