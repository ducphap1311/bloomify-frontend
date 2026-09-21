"use client";
// components
import ChatCloseButton from "../../components/ChatCloseButton";
import ChatSupportAvatar from "../../components/ChatSupportAvatar";
import ChatSupportNameAndAvailability from "../../components/ChatSupportNameAndAvailability";
// hooks
import { useChatUnreadAndPresence } from "@/hooks";

const ChatHeader = () => {
  const { isAdminOnline } = useChatUnreadAndPresence();

  return (
    <div className="bg-brand-gradient flex shrink-0 items-center gap-3 p-4 text-white">
      <ChatSupportAvatar size="md" tone="onBrand" isOnline={isAdminOnline} />
      <ChatSupportNameAndAvailability isAdminOnline={isAdminOnline} />
      <ChatCloseButton />
    </div>
  );
};

export default ChatHeader;
