// others
import { cn } from "@/lib/utils";

const PlanUsageRow = ({
  label,
  used,
  limit
}: {
  label: string;
  used: number;
  limit: number;
}) => {
  const ratio = Math.min(used / limit, 1);
  const isFull = used >= limit;

  return (
    <div className="flex flex-col gap-2 py-4">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium">{label}</span>
        <span
          className={cn(
            "text-sm tabular-nums",
            isFull ? "text-destructive font-medium" : "text-muted-foreground"
          )}
        >
          {used} / {limit}
        </span>
      </div>
      <div className="bg-muted h-1.5 overflow-hidden rounded-full">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            isFull ? "bg-destructive" : "bg-brand-gradient"
          )}
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
    </div>
  );
};

export default PlanUsageRow;
