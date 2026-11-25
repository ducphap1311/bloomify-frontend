"use client";
// libs
import { useRef } from "react";
// components
import { Dialog } from "@/components/ui/dialog";
import ChatLauncher from "./mains/ChatLauncher";
import ChatPanel from "./mains/ChatPanel";
// contexts
import { AssistantProvider } from "@/contexts/AssistantProvider";
// hooks
import { useAuthStatus, useChat, useChatUnreadAndPresence } from "@/hooks";

const ChatWidget = () => {
  const authStatus = useAuthStatus();
  const { isChatOpen, setChatOpen, setActiveTab } = useChat();
  const { unreadCount } = useChatUnreadAndPresence();
  const layerRef = useRef<HTMLDivElement>(null);

  if (authStatus !== "authenticated") return null;

  const handleOpenChange = (open: boolean) => {
    if (open && unreadCount > 0) setActiveTab("support");
    setChatOpen(open);
  };

  return (
    <AssistantProvider>
      <div
        ref={layerRef}
        data-chat-widget
        className="pointer-events-none absolute inset-0 z-40"
      >
        <Dialog
          open={isChatOpen}
          onOpenChange={handleOpenChange}
          modal={false}
          disablePointerDismissal
        >
          <ChatLauncher />
          <ChatPanel containerRef={layerRef} />
        </Dialog>
      </div>
    </AssistantProvider>
  );
};

export default ChatWidget;
