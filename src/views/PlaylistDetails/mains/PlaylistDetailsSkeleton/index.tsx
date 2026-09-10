// components
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_ROWS = 3;

const PlaylistDetailsSkeleton = () => (
  <div className="flex flex-col">
    <div className="flex flex-col gap-5 px-4 pt-3 pb-5 md:gap-6 md:px-6 md:pb-6 lg:px-8">
      <Skeleton className="h-5 w-40" />
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:gap-6">
        <Skeleton className="size-32 shrink-0 rounded-xl sm:size-40 lg:size-48" />
        <div className="flex flex-col gap-2 sm:gap-3">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-8 w-48 sm:h-9 sm:w-56 lg:h-12 lg:w-64" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <Skeleton className="size-11 shrink-0 rounded-full" />
        <Skeleton className="size-5 shrink-0 rounded" />
        <Skeleton className="size-5 shrink-0 rounded" />
        <Skeleton className="h-9 w-full rounded-md sm:ml-auto sm:w-72" />
      </div>
    </div>

    <div className="mt-2 flex flex-col gap-1 px-4 md:px-6 lg:px-8">
      {Array.from({ length: SKELETON_ROWS }, (_, index) => (
        <div
          key={index}
          className="grid grid-cols-1 items-center gap-2 px-2 py-2 md:grid-cols-[2rem_minmax(0,1fr)_5rem_2rem] md:gap-4 md:px-4"
        >
          <Skeleton className="hidden size-4 md:block" />
          <div className="flex min-w-0 items-center gap-3">
            <Skeleton className="size-10 shrink-0 rounded" />
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Skeleton className="h-3.5 w-full max-w-48" />
              <Skeleton className="h-3 w-full max-w-28" />
            </div>
          </div>
          <Skeleton className="ml-auto hidden h-3.5 w-10 md:block" />
          <span className="hidden md:block" />
        </div>
      ))}
    </div>
  </div>
);

export default PlaylistDetailsSkeleton;
