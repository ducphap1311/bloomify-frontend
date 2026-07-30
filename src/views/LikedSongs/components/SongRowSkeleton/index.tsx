// components
import { Skeleton } from "@/components/ui/skeleton";

const SongRowSkeleton = () => {
  return (
    <div className="grid grid-cols-[2rem_minmax(0,2fr)_minmax(0,1fr)_5rem] items-center gap-4 px-4 py-2">
      <Skeleton className="h-4 w-4" />
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded" />
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="h-2.5 w-24" />
        </div>
      </div>
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-3 w-10 justify-self-end" />
    </div>
  );
};

export default SongRowSkeleton;
