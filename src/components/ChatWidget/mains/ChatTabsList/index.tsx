"use client";
// libs
import { Flower } from "lucide-react";
// components
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
// hooks
import { useChatUnreadAndPresence } from "@/hooks";

const ChatTabsList = () => {
  const { unreadCount } = useChatUnreadAndPresence();

  return (
    <div className="shrink-0 border-b px-3 py-2">
      <TabsList className="h-9 w-full">
        <TabsTrigger value="support" className="cursor-pointer">
          Support
          {unreadCount > 0 && (
            <>
              <span
                aria-hidden
                className="bg-destructive flex min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] leading-4 font-semibold text-white"
              >
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
              <span className="sr-only">, {unreadCount} unread</span>
            </>
          )}
        </TabsTrigger>
        <TabsTrigger value="assistant" className="cursor-pointer">
          <Flower data-icon="inline-start" />
          Assistant
        </TabsTrigger>
      </TabsList>
    </div>
  );
};

export default ChatTabsList;
