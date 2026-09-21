"use client";
// components
import ChatDraftInput from "../../components/ChatDraftInput";
import ChatDraftLengthCounter from "../../components/ChatDraftLengthCounter";
import ChatSendButton from "../../components/ChatSendButton";
// hooks
import { useChat, useSendChatMessage, useTypingSignal } from "@/hooks";
// dataSources
import { CHAT_MAX_MESSAGE_LENGTH } from "@/dataSources/Chat";

const ChatComposer = ({
  composerRef
}: {
  composerRef: React.RefObject<HTMLTextAreaElement | null>;
}) => {
  const { messageDraft, setMessageDraft } = useChat();
  const { send } = useSendChatMessage();
  const { signalTyping, stopTyping } = useTypingSignal();

  const trimmedDraft = messageDraft.trim();
  const canSend =
    trimmedDraft.length > 0 && messageDraft.length <= CHAT_MAX_MESSAGE_LENGTH;

  const handleSend = () => {
    if (!canSend) return;

    stopTyping();
    send(trimmedDraft);
    setMessageDraft("");
  };

  const handleDraftChange = (value: string) => {
    setMessageDraft(value);
    signalTyping();
  };

  return (
    <div className="bg-background flex shrink-0 flex-col gap-1 border-t p-3">
      <div className="flex items-end gap-2">
        <ChatDraftInput
          inputRef={composerRef}
          value={messageDraft}
          onChange={handleDraftChange}
          onSend={handleSend}
        />
        <ChatSendButton disabled={!canSend} onSend={handleSend} />
      </div>
      <ChatDraftLengthCounter draftLength={messageDraft.length} />
    </div>
  );
};

export default ChatComposer;
