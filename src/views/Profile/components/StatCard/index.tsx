// libs
import type { LucideIcon } from "lucide-react";
// others
import { cn } from "@/lib/utils";

const StatCard = ({
  icon: Icon,
  label,
  value,
  iconClass
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  iconClass: string;
}) => {
  return (
    <div className="bg-card flex items-center gap-3 rounded-xl border p-4 md:gap-4 md:p-5">
      <div
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-lg",
          iconClass
        )}
      >
        <Icon className="size-5" />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-muted-foreground text-sm">{label}</span>
      </div>
    </div>
  );
};

export default StatCard;
