"use client";
// libs
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
// types
import type { IChatMessage } from "@/types/Chat";
// dataSources
import { getChatMessageKey } from "@/dataSources/Chat";

const BOTTOM_THRESHOLD = 40;

const useChatScroll = (
  listRef: React.RefObject<HTMLDivElement | null>,
  messages: IChatMessage[],
  isAdminTyping = false
) => {
  const [isAtBottom, setIsAtBottom] = useState<boolean>(true);
  const isAtBottomRef = useRef<boolean>(true);
  const [lastSeenMessageKey, setLastSeenMessageKey] = useState<string | null>(
    null
  );
  const messagesRef = useRef(messages);
  const previousLayoutRef = useRef({
    messageCount: 0,
    firstMessageKey: "",
    lastMessageKey: "",
    scrollHeight: 0,
    clientHeight: 0
  });

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    const listElement = listRef.current;
    if (!listElement) return;

    const handleScroll = () => {
      const isNowAtBottom =
        listElement.scrollHeight -
          listElement.scrollTop -
          listElement.clientHeight <=
        BOTTOM_THRESHOLD;

      isAtBottomRef.current = isNowAtBottom;
      setIsAtBottom(isNowAtBottom);

      const newestMessage = messagesRef.current.at(-1);
      if (isNowAtBottom && newestMessage)
        setLastSeenMessageKey(getChatMessageKey(newestMessage));
    };

    listElement.addEventListener("scroll", handleScroll, { passive: true });

    return () => listElement.removeEventListener("scroll", handleScroll);
  }, [listRef]);

  useLayoutEffect(() => {
    const listElement = listRef.current;
    if (!listElement) return;

    const previousLayout = previousLayoutRef.current;
    const firstMessage = messages[0];
    const lastMessage = messages.at(-1);
    const firstMessageKey = firstMessage ? getChatMessageKey(firstMessage) : "";
    const lastMessageKey = lastMessage ? getChatMessageKey(lastMessage) : "";

    const wasAtBottom =
      previousLayout.scrollHeight === 0 ||
      previousLayout.scrollHeight -
        listElement.scrollTop -
        previousLayout.clientHeight <=
        BOTTOM_THRESHOLD;

    if (previousLayout.messageCount === 0 && messages.length > 0) {
      listElement.scrollTop = listElement.scrollHeight;
    } else if (
      firstMessageKey !== previousLayout.firstMessageKey &&
      messages.length > previousLayout.messageCount
    ) {
      listElement.scrollTop +=
        listElement.scrollHeight - previousLayout.scrollHeight;
    } else if (
      lastMessageKey !== previousLayout.lastMessageKey &&
      (lastMessage?.sender === "user" || wasAtBottom)
    ) {
      listElement.scrollTo({
        top: listElement.scrollHeight,
        behavior: "smooth"
      });
    }

    previousLayoutRef.current = {
      messageCount: messages.length,
      firstMessageKey,
      lastMessageKey,
      scrollHeight: listElement.scrollHeight,
      clientHeight: listElement.clientHeight
    };
  }, [messages, listRef]);

  useLayoutEffect(() => {
    const listElement = listRef.current;
    if (!listElement || !isAdminTyping || !isAtBottomRef.current) return;

    listElement.scrollTo({ top: listElement.scrollHeight, behavior: "smooth" });
    previousLayoutRef.current.scrollHeight = listElement.scrollHeight;
  }, [isAdminTyping, listRef]);

  const scrollToBottom = useCallback(() => {
    const listElement = listRef.current;
    if (!listElement) return;

    listElement.scrollTo({ top: listElement.scrollHeight, behavior: "smooth" });
  }, [listRef]);

  const lastSeenIndex =
    lastSeenMessageKey === null
      ? -1
      : messages.findLastIndex(
          (message) => getChatMessageKey(message) === lastSeenMessageKey
        );

  return {
    isAtBottom,
    unseenCount: lastSeenIndex === -1 ? 0 : messages.length - 1 - lastSeenIndex,
    scrollToBottom
  };
};

export default useChatScroll;
