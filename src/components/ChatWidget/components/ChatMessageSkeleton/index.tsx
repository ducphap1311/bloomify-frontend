// components
import { Skeleton } from "@/components/ui/skeleton";
// others
import { cn } from "@/lib/utils";

const ROWS = [
  { isOwn: false, width: "w-40" },
  { isOwn: true, width: "w-28" },
  { isOwn: false, width: "w-52" },
  { isOwn: true, width: "w-36" }
];

const ChatMessageSkeleton = () => (
  <div className="mt-auto flex flex-col gap-3">
    {ROWS.map(({ isOwn, width }, index) => (
      <div
        key={index}
        className={cn("flex", isOwn ? "justify-end" : "justify-start")}
      >
        <Skeleton className={cn("h-9 rounded-2xl", width)} />
      </div>
    ))}
  </div>
);

export default ChatMessageSkeleton;
