"use client";
// components
import AssistantMarkdown from "../AssistantMarkdown";
// hooks
import { useSmoothText } from "@/hooks";
// dataSources
import { closeOpenMarkdown } from "@/dataSources/Assistant";

const AssistantReplyContent = ({
  text,
  isStreaming
}: {
  text: string;
  isStreaming: boolean;
}) => {
  const { visibleText, isRevealing } = useSmoothText(text, isStreaming);

  return (
    <AssistantMarkdown
      text={
        isStreaming || isRevealing
          ? closeOpenMarkdown(visibleText)
          : visibleText
      }
    />
  );
};

export default AssistantReplyContent;
