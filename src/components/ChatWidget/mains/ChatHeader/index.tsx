"use client";
// components
import AssistantNameAndTagline from "../../components/AssistantNameAndTagline";
import AssistantNewChatButton from "../../components/AssistantNewChatButton";
import ChatCloseButton from "../../components/ChatCloseButton";
import ChatSupportAvatar from "../../components/ChatSupportAvatar";
import ChatSupportNameAndAvailability from "../../components/ChatSupportNameAndAvailability";
// hooks
import { useAssistant, useChat, useChatUnreadAndPresence } from "@/hooks";

const ChatHeader = () => {
  const { activeTab } = useChat();
  const { isAdminOnline } = useChatUnreadAndPresence();
  const { messages, clearConversation, isAnswering, isClearingConversation } =
    useAssistant();

  return (
    <div className="bg-brand-gradient flex shrink-0 items-center gap-3 p-4 text-white">
      {activeTab === "assistant" ? (
        <>
          <ChatSupportAvatar size="md" tone="onBrand" variant="assistant" />
          <AssistantNameAndTagline />
          {messages.length > 0 && (
            <AssistantNewChatButton
              isDisabled={isAnswering || isClearingConversation}
              onConfirm={clearConversation}
            />
          )}
        </>
      ) : (
        <>
          <ChatSupportAvatar
            size="md"
            tone="onBrand"
            isOnline={isAdminOnline}
          />
          <ChatSupportNameAndAvailability isAdminOnline={isAdminOnline} />
        </>
      )}
      <ChatCloseButton />
    </div>
  );
};

export default ChatHeader;
