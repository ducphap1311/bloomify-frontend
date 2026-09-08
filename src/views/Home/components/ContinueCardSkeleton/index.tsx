// components
import { Skeleton } from "@/components/ui/skeleton";

const ContinueCardSkeleton = () => {
  return (
    <div className="bg-card flex items-center gap-4 rounded-xl border p-4">
      <Skeleton className="size-16 shrink-0 rounded-lg" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
};

export default ContinueCardSkeleton;
