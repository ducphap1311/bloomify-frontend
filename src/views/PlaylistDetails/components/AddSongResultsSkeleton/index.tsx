// components
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_ROWS = 4;

const AddSongResultsSkeleton = ({ className }: { className?: string }) => {
  return (
    <div className={className}>
      {Array.from({ length: SKELETON_ROWS }, (_, index) => (
        <div key={index} className="flex items-center gap-3 rounded-md p-2">
          <Skeleton className="size-10 shrink-0 rounded" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Skeleton className="h-3.5 w-3/5" />
            <Skeleton className="h-3 w-2/5" />
          </div>
          <Skeleton className="h-7 w-14 rounded-md" />
        </div>
      ))}
    </div>
  );
};

export default AddSongResultsSkeleton;
