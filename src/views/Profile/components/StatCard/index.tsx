// libs
import type { LucideIcon } from "lucide-react";
// components
import { Skeleton } from "@/components/ui/skeleton";
// others
import { cn } from "@/lib/utils";

const StatCard = ({
  icon: Icon,
  label,
  value,
  iconClass,
  isLoading
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  iconClass: string;
  isLoading: boolean;
}) => {
  return (
    <div className="bg-card flex items-center gap-4 rounded-xl border p-5">
      <div
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-lg",
          iconClass
        )}
      >
        <Icon className="size-5" />
      </div>
      <div className="flex flex-col gap-0.5">
        {isLoading ? (
          <Skeleton className="h-7 w-12" />
        ) : (
          <span className="text-2xl font-bold">{value}</span>
        )}
        <span className="text-muted-foreground text-sm">{label}</span>
      </div>
    </div>
  );
};

export default StatCard;
