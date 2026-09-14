// components
import { Skeleton } from "@/components/ui/skeleton";
import SongRowSkeletonList from "@/components/SongRowSkeletonList";
import LikedSongsTableHeader from "../LikedSongsTableHeader";

const LikedSongsContentSkeleton = () => (
  <>
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-1 pb-4 md:px-6 lg:px-8">
      <div className="flex items-center gap-5">
        <Skeleton className="size-11 shrink-0 rounded-full" />
        <Skeleton className="size-5 shrink-0 rounded" />
      </div>
      <Skeleton className="h-9 w-full rounded-md sm:w-72" />
    </div>
    <div className="px-4 md:px-6 lg:px-8">
      <LikedSongsTableHeader />
      <SongRowSkeletonList />
    </div>
  </>
);

export default LikedSongsContentSkeleton;
