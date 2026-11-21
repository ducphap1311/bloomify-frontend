"use client";
// components
import ChatConnectionBanner from "../../components/ChatConnectionBanner";
import ChatComposer from "../ChatComposer";
import ChatMessageList from "../ChatMessageList";
// hooks
import { useChat } from "@/hooks";

const SupportChatView = ({
  composerRef
}: {
  composerRef: React.RefObject<HTMLTextAreaElement | null>;
}) => {
  const { connectionStatus } = useChat();

  return (
    <>
      <ChatConnectionBanner connectionStatus={connectionStatus} />
      <ChatMessageList />
      <ChatComposer composerRef={composerRef} />
    </>
  );
};

export default SupportChatView;
