"use client";
// libs
import dynamic from "next/dynamic";
import { useRef } from "react";
// types
import type { TChatTab } from "@/types/Chat";
// components
import { DialogPopup, DialogPortal } from "@/components/ui/dialog";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import ChatHeader from "../ChatHeader";
import ChatTabsList from "../ChatTabsList";
import SupportChatView from "../SupportChatView";
// hooks
import { useChat } from "@/hooks";

const AssistantChatView = dynamic(() => import("../AssistantChatView"));

const TAB_PANEL_CLASS = "flex min-h-0 flex-1 flex-col text-base";

const ChatPanel = ({
  containerRef
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) => {
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const { activeTab, setActiveTab } = useChat();

  return (
    <DialogPortal container={containerRef}>
      <DialogPopup
        initialFocus={(type) => (type === "touch" ? true : composerRef.current)}
        className="bg-background text-foreground sm:data-open:animate-in sm:data-open:fade-in-0 sm:data-open:zoom-in-95 sm:data-open:slide-in-from-bottom-2 sm:data-closed:animate-out sm:data-closed:fade-out-0 sm:data-closed:zoom-out-95 pointer-events-auto flex flex-col overflow-hidden duration-150 outline-none motion-reduce:animate-none! max-sm:fixed max-sm:inset-0 max-sm:z-50 sm:absolute sm:right-4 sm:bottom-[5.25rem] sm:h-[min(40rem,calc(100%-6.25rem))] sm:w-[380px] sm:origin-bottom-right sm:rounded-2xl sm:border sm:shadow-2xl"
      >
        <ChatHeader />
        <Tabs
          value={activeTab}
          onValueChange={(value: TChatTab) => setActiveTab(value)}
          className="min-h-0 flex-1 flex-col gap-0"
        >
          <ChatTabsList />
          <TabsContent value="support" className={TAB_PANEL_CLASS}>
            <SupportChatView composerRef={composerRef} />
          </TabsContent>
          <TabsContent value="assistant" className={TAB_PANEL_CLASS}>
            <AssistantChatView composerRef={composerRef} />
          </TabsContent>
        </Tabs>
      </DialogPopup>
    </DialogPortal>
  );
};

export default ChatPanel;
