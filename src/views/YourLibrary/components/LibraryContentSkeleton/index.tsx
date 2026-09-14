// components
import { Skeleton } from "@/components/ui/skeleton";
import LibraryGridSkeleton from "../LibraryGridSkeleton";

const LibraryContentSkeleton = () => (
  <div className="flex flex-col gap-6">
    <div className="flex items-center gap-2">
      <Skeleton className="h-8 w-16 rounded-full" />
      <Skeleton className="h-8 w-24 rounded-full" />
      <Skeleton className="h-8 w-20 rounded-full" />
    </div>
    <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-4 sm:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:gap-5">
      <LibraryGridSkeleton />
    </div>
  </div>
);

export default LibraryContentSkeleton;
