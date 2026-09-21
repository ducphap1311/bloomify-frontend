"use client";
// libs
import { useRef } from "react";
// components
import { Dialog } from "@/components/ui/dialog";
import ChatLauncher from "./mains/ChatLauncher";
import ChatPanel from "./mains/ChatPanel";
// hooks
import { useAuthStatus, useChat } from "@/hooks";

const ChatWidget = () => {
  const authStatus = useAuthStatus();
  const { isChatOpen, setChatOpen } = useChat();
  const layerRef = useRef<HTMLDivElement>(null);

  if (authStatus !== "authenticated") return null;

  return (
    <div ref={layerRef} className="pointer-events-none absolute inset-0 z-40">
      <Dialog
        open={isChatOpen}
        onOpenChange={setChatOpen}
        modal={false}
        disablePointerDismissal
      >
        <ChatLauncher />
        <ChatPanel containerRef={layerRef} />
      </Dialog>
    </div>
  );
};

export default ChatWidget;
