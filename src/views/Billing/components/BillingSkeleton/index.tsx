// components
import { Skeleton } from "@/components/ui/skeleton";

const BillingSkeleton = () => (
  <div className="bg-card flex flex-col gap-5 rounded-xl border p-6">
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <Skeleton className="h-8 w-24" />
    </div>
    <Skeleton className="h-px w-full" />
    <Skeleton className="h-5 w-56" />
    <div className="flex gap-3">
      <Skeleton className="h-10 w-36" />
      <Skeleton className="h-10 w-32" />
    </div>
  </div>
);

export default BillingSkeleton;
