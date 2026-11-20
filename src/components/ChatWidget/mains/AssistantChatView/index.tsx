"use client";
// components
import AssistantComposer from "../AssistantComposer";
import AssistantMessageList from "../AssistantMessageList";

const AssistantChatView = ({
  composerRef
}: {
  composerRef: React.RefObject<HTMLTextAreaElement | null>;
}) => (
  <>
    <AssistantMessageList />
    <AssistantComposer composerRef={composerRef} />
  </>
);

export default AssistantChatView;
