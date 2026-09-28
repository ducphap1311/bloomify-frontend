// libs
import { Loader2 } from "lucide-react";
// components
import { Skeleton } from "@/components/ui/skeleton";
// others
import { cn } from "@/lib/utils";

interface IGoogleButtonFrameProps {
  ref: React.Ref<HTMLDivElement>;
  isReady: boolean;
  isPending: boolean;
  children: React.ReactNode;
}

const GoogleButtonFrame = ({
  ref,
  isReady,
  isPending,
  children
}: IGoogleButtonFrameProps) => (
  <div ref={ref} className="relative min-h-10" aria-busy={isPending}>
    {!isReady && <Skeleton className="absolute inset-0 rounded-md" />}
    <div className={cn(isPending && "pointer-events-none opacity-50")}>
      {children}
    </div>
    {isPending && (
      <Loader2
        aria-hidden
        className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 animate-spin"
      />
    )}
  </div>
);

export default GoogleButtonFrame;
