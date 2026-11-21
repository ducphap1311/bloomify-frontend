"use client";
// libs
import { useEffect, useLayoutEffect, useRef } from "react";
// types
import type { IAssistantMessage } from "@/types/Assistant";

const BOTTOM_THRESHOLD_PX = 48;

const useAssistantScroll = (
  listRef: React.RefObject<HTMLDivElement | null>,
  contentRef: React.RefObject<HTMLDivElement | null>,
  messages: IAssistantMessage[]
) => {
  const isPinnedRef = useRef<boolean>(true);
  const lastMessage = messages.at(-1);
  const lastMessageId = lastMessage?.id;
  const isNewQuestion =
    lastMessage?.role === "user" ||
    (lastMessage?.status === "streaming" && lastMessage.text === "");

  useEffect(() => {
    const listElement = listRef.current;
    const contentElement = contentRef.current;
    if (!listElement || !contentElement) return;

    const handleScroll = () => {
      isPinnedRef.current =
        listElement.scrollHeight -
          listElement.scrollTop -
          listElement.clientHeight <=
        BOTTOM_THRESHOLD_PX;
    };

    const resizeObserver = new ResizeObserver(() => {
      if (isPinnedRef.current) listElement.scrollTop = listElement.scrollHeight;
    });

    listElement.addEventListener("scroll", handleScroll, { passive: true });
    resizeObserver.observe(contentElement);

    return () => {
      listElement.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, [listRef, contentRef]);

  useLayoutEffect(() => {
    const listElement = listRef.current;
    if (!listElement || !isNewQuestion) return;

    isPinnedRef.current = true;
    listElement.scrollTop = listElement.scrollHeight;
  }, [listRef, lastMessageId, isNewQuestion]);
};

export default useAssistantScroll;
