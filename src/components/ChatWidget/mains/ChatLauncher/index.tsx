"use client";
// libs
import { MessageCircle } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@/components/ui/dialog";
import ChatUnreadBadge from "../../components/ChatUnreadBadge";
// hooks
import { useChat, useChatUnreadAndPresence } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const ChatLauncher = () => {
  const { isChatOpen } = useChat();
  const { unreadCount } = useChatUnreadAndPresence();

  const launcherLabel =
    unreadCount > 0
      ? `Open support chat, ${unreadCount} unread`
      : "Open support chat";

  return (
    <DialogTrigger
      render={
        <Button
          size="icon"
          aria-label={launcherLabel}
          className={cn(
            "pointer-events-auto absolute right-4 bottom-4 size-14 cursor-pointer rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-600/90",
            isChatOpen && "invisible"
          )}
        />
      }
    >
      <MessageCircle className="size-6" />
      <ChatUnreadBadge unreadCount={unreadCount} />
    </DialogTrigger>
  );
};

export default ChatLauncher;
