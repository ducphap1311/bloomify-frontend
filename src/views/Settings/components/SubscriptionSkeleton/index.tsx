// components
import { Skeleton } from "@/components/ui/skeleton";

const SubscriptionSkeleton = () => (
  <div className="flex items-center justify-between gap-4 py-4">
    <div className="flex flex-col gap-2">
      <Skeleton className="h-5 w-28" />
      <Skeleton className="h-4 w-56" />
    </div>
    <Skeleton className="h-8 w-24" />
  </div>
);

export default SubscriptionSkeleton;
