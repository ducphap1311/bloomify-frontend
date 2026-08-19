// components
import { Skeleton } from "@/components/ui/skeleton";

const PlaylistDetailsSkeleton = () => (
  <div className="flex flex-col">
    <div className="flex flex-col gap-6 px-8 py-6">
      <div className="flex items-end gap-6">
        <Skeleton className="size-48 shrink-0 rounded-xl" />
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-12 w-64" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Skeleton className="size-14 rounded-full" />
        <Skeleton className="size-5 rounded" />
        <Skeleton className="h-9 w-28 rounded-full" />
      </div>
    </div>

    <div className="mt-2 flex flex-col gap-1 px-8">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="grid grid-cols-[2rem_minmax(0,1fr)_5rem_2rem] items-center gap-4 px-4 py-2"
        >
          <Skeleton className="size-4" />
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-3.5 w-48" />
              <Skeleton className="h-3 w-28" />
            </div>
          </div>
          <Skeleton className="ml-auto h-3.5 w-10" />
          <span />
        </div>
      ))}
    </div>
  </div>
);

export default PlaylistDetailsSkeleton;
