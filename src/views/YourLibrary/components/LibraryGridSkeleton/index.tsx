// components
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_COUNT = 4;

const LibraryGridSkeleton = () => {
  return (
    <>
      {Array.from({ length: SKELETON_COUNT }, (_, index) => (
        <div key={index} className="flex flex-col gap-3">
          <Skeleton className="aspect-square rounded-xl" />
          <div className="flex flex-col">
            <span className="flex h-6 items-center">
              <Skeleton className="h-4 w-3/4" />
            </span>
            <span className="flex h-5 items-center">
              <Skeleton className="h-3 w-1/2" />
            </span>
          </div>
        </div>
      ))}
    </>
  );
};

export default LibraryGridSkeleton;
