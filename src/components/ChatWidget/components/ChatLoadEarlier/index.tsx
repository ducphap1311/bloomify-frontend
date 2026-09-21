// libs
import { Loader2 } from "lucide-react";

const ChatLoadEarlier = ({
  isFetchingNextPage,
  sentinelRef
}: {
  isFetchingNextPage: boolean;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
}) => (
  <>
    <div ref={sentinelRef} className="h-px" />
    {isFetchingNextPage && (
      <div className="flex justify-center py-2">
        <Loader2 className="text-muted-foreground size-4 animate-spin motion-reduce:animate-none" />
      </div>
    )}
  </>
);

export default ChatLoadEarlier;
