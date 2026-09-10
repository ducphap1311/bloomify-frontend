// components
import { Skeleton } from "@/components/ui/skeleton";

const RecentRowSkeleton = () => {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_2rem] items-center gap-3 px-2 py-2 md:grid-cols-[2rem_minmax(0,1fr)_4rem_2rem] md:gap-4 md:px-3">
      <Skeleton className="hidden size-4 md:block" />
      <div className="flex min-w-0 items-center gap-3">
        <Skeleton className="size-10 shrink-0 rounded" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <Skeleton className="h-3 w-full max-w-40" />
          <Skeleton className="h-2.5 w-full max-w-24" />
        </div>
      </div>
      <Skeleton className="hidden h-3 w-10 justify-self-end md:block" />
    </div>
  );
};

export default RecentRowSkeleton;
