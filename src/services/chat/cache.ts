// libs
import type { InfiniteData, QueryClient } from "@tanstack/react-query";
// types
import type {
  IChatMessage,
  IChatMessagesPage,
  IChatUnreadAndPresence
} from "@/types/Chat";
// dataSources
import { getChatMessageKey } from "@/dataSources/Chat";
// others
import CONSTANTS from "@/constants";

const { CHAT_MESSAGES, CHAT_UNREAD_AND_PRESENCE } = CONSTANTS.ENDPOINTS;

type TMessagesCache = InfiniteData<IChatMessagesPage, string | undefined>;

const updateNewestPage = (
  queryClient: QueryClient,
  updater: (messages: IChatMessage[]) => IChatMessage[]
) => {
  queryClient.setQueryData<TMessagesCache>([CHAT_MESSAGES], (cached) => {
    if (!cached?.pages.length) return cached;

    const [newestPage, ...olderPages] = cached.pages;

    return {
      ...cached,
      pages: [
        { ...newestPage, messages: updater(newestPage.messages) },
        ...olderPages
      ]
    };
  });
};

const byCreatedAt = (a: IChatMessage, b: IChatMessage) =>
  new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

export const upsertChatMessage = (
  queryClient: QueryClient,
  message: IChatMessage
) => {
  const key = getChatMessageKey(message);

  updateNewestPage(queryClient, (messages) => {
    const index = messages.findIndex((item) => getChatMessageKey(item) === key);
    const merged =
      index === -1
        ? [...messages, message]
        : messages.with(index, { ...messages[index], ...message });

    return merged.sort(byCreatedAt);
  });
};

export const patchChatMessage = (
  queryClient: QueryClient,
  key: string,
  patch: Partial<IChatMessage>
) =>
  updateNewestPage(queryClient, (messages) => {
    const index = messages.findIndex((item) => getChatMessageKey(item) === key);
    if (index === -1) return messages;

    return messages.with(index, { ...messages[index], ...patch });
  });

export const markOwnMessagesRead = (
  queryClient: QueryClient,
  lastReadMessageId: string,
  readAt: string
) =>
  updateNewestPage(queryClient, (messages) => {
    const lastIndex = messages.findIndex(
      (item) => item._id === lastReadMessageId
    );
    if (lastIndex === -1) return messages;

    return messages.map((item, index) =>
      index <= lastIndex && item.sender === "user" && !item.readAt
        ? { ...item, readAt }
        : item
    );
  });

export const bumpUnreadCount = (queryClient: QueryClient) =>
  queryClient.setQueryData<IChatUnreadAndPresence>(
    [CHAT_UNREAD_AND_PRESENCE],
    (cached) => cached && { ...cached, unreadCount: cached.unreadCount + 1 }
  );

export const keepInFlightMessages = (
  queryClient: QueryClient,
  serverMessages: IChatMessage[]
) => {
  const cached = queryClient.getQueryData<TMessagesCache>([CHAT_MESSAGES]);
  const serverKeys = new Set(serverMessages.map(getChatMessageKey));
  const inFlight =
    cached?.pages[0]?.messages.filter(
      (message) =>
        (message.status === "sending" || message.status === "failed") &&
        !serverKeys.has(getChatMessageKey(message))
    ) ?? [];

  if (inFlight.length === 0) return serverMessages;

  return [...serverMessages, ...inFlight].sort(byCreatedAt);
};

export const setAdminPresence = (
  queryClient: QueryClient,
  isAdminOnline: boolean
) =>
  queryClient.setQueryData<IChatUnreadAndPresence>(
    [CHAT_UNREAD_AND_PRESENCE],
    (cached) => cached && { ...cached, isAdminOnline }
  );
