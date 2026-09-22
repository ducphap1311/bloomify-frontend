// types
import type { IChatMessage, TChatListItem } from "@/types/Chat";

export const CHAT_TRANSPORT: "mock" | "socket" = "mock";

export const CHAT_PAGE_SIZE = 30;
export const CHAT_MAX_MESSAGE_LENGTH = 1000;
export const CHAT_COUNTER_THRESHOLD = 0.9;

export const CHAT_GROUP_WINDOW_MS = 5 * 60 * 1000;
export const CHAT_TYPING_IDLE_MS = 2000;
export const CHAT_TYPING_TIMEOUT_MS = 4000;

export const CHAT_SUPPORT = {
  name: "Bloomify Support",
  tagline: "Typically replies within a few minutes"
};

export const getChatMessageKey = (message: IChatMessage) =>
  message.clientId ?? message._id;

export const CHAT_TIME_FORMATTER = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit"
});

export const CHAT_FULL_TIME_FORMATTER = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short"
});

const CHAT_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric"
});

const CHAT_DATE_YEAR_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});

const DAY_MS = 24 * 60 * 60 * 1000;

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

export const formatChatDate = (iso: string) => {
  const date = new Date(iso);
  const now = new Date();
  const diffDays = Math.round((startOfDay(now) - startOfDay(date)) / DAY_MS);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (date.getFullYear() === now.getFullYear())
    return CHAT_DATE_FORMATTER.format(date);

  return CHAT_DATE_YEAR_FORMATTER.format(date);
};

export const groupChatMessages = (
  messages: IChatMessage[]
): TChatListItem[] => {
  const listItems: TChatListItem[] = [];
  let currentGroup: Extract<TChatListItem, { type: "group" }> | null = null;
  let currentDateKey = "";

  for (const message of messages) {
    const messageDate = new Date(message.createdAt);
    const messageDateKey = messageDate.toDateString();

    if (messageDateKey !== currentDateKey) {
      currentDateKey = messageDateKey;
      currentGroup = null;
      listItems.push({
        type: "date",
        key: `date-${messageDateKey}`,
        label: formatChatDate(message.createdAt)
      });
    }

    const previousMessage = currentGroup?.messages.at(-1);
    const belongsToCurrentGroup =
      currentGroup !== null &&
      previousMessage !== undefined &&
      currentGroup.sender === message.sender &&
      messageDate.getTime() - new Date(previousMessage.createdAt).getTime() <=
        CHAT_GROUP_WINDOW_MS;

    if (belongsToCurrentGroup && currentGroup) {
      currentGroup.messages.push(message);
      continue;
    }

    currentGroup = {
      type: "group",
      key: `group-${getChatMessageKey(message)}`,
      sender: message.sender,
      messages: [message]
    };
    listItems.push(currentGroup);
  }

  return listItems;
};
