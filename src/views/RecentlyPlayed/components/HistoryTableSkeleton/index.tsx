// components
import { Skeleton } from "@/components/ui/skeleton";
import SongRowSkeletonList from "@/components/SongRowSkeletonList";
import HistoryTableHeader from "../HistoryTableHeader";

const SKELETON_ROWS = 4;

const HistoryTableSkeleton = () => (
  <div className="flex flex-col gap-4 px-4 py-5 md:px-6 md:py-6 lg:px-8">
    <div className="flex items-center justify-between gap-3 sm:gap-4">
      <Skeleton className="h-9 w-full max-w-72 rounded-md" />
      <Skeleton className="h-4 w-16 shrink-0 rounded" />
    </div>
    <div className="flex flex-col">
      <HistoryTableHeader />
      <SongRowSkeletonList count={SKELETON_ROWS} />
    </div>
  </div>
);

export default HistoryTableSkeleton;
