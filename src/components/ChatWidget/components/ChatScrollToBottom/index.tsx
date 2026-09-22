// libs
import { ChevronDown } from "lucide-react";

const ChatScrollToBottom = ({
  unseenCount,
  onScrollToBottom
}: {
  unseenCount: number;
  onScrollToBottom: () => void;
}) => {
  if (unseenCount <= 0) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
      <button
        type="button"
        onClick={onScrollToBottom}
        className="pointer-events-auto flex cursor-pointer items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-lg transition hover:bg-blue-600/90"
      >
        {unseenCount} new message{unseenCount > 1 ? "s" : ""}
        <ChevronDown className="size-3.5" />
      </button>
    </div>
  );
};

export default ChatScrollToBottom;
