// types
import type {
  IAssistantMessage,
  IAssistantServerMessage,
  TAssistantRole
} from "@/types/Assistant";
// dataSources
import { CHAT_TIME_FORMATTER } from "@/dataSources/Chat";

export const ASSISTANT = {
  name: "Bloomify Assistant",
  tagline: "Instant answers about Bloomify"
};

export const ASSISTANT_SUGGESTED_QUESTIONS = [
  "How many playlists can I create on the Free plan?",
  "What do I get with Premium?",
  "How do I cancel my Premium subscription?",
  "How do I change my password?"
];

export const createAssistantMessage = (
  role: TAssistantRole,
  text: string,
  status: IAssistantMessage["status"]
): IAssistantMessage => ({
  id: crypto.randomUUID(),
  role,
  text,
  createdAt: new Date().toISOString(),
  status
});

export const toAssistantMessage = ({
  _id,
  role,
  content,
  createdAt
}: IAssistantServerMessage): IAssistantMessage => ({
  id: _id,
  role,
  text: content,
  createdAt,
  status: "sent"
});

const countMatches = (text: string, pattern: RegExp) =>
  text.match(pattern)?.length ?? 0;

export const closeOpenMarkdown = (text: string) => {
  let closed = text.replace(/[*`]+$/, "");

  if (countMatches(closed, /\*\*/g) % 2 === 1) closed += "**";
  if (countMatches(closed, /`/g) % 2 === 1) closed += "`";

  return closed;
};

const formatAssistantWait = (seconds: number) => {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 60 * 60) return `${Math.ceil(seconds / 60)} min`;

  return `${Math.ceil(seconds / (60 * 60))} h`;
};

export const getAssistantQuotaResetTime = (now = new Date()) =>
  CHAT_TIME_FORMATTER.format(
    new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
    )
  );

export const getAssistantRetryHint = (
  status?: number,
  retryAfterSeconds?: number
) => {
  if (status !== 429) return undefined;
  if (retryAfterSeconds)
    return `You can ask again in ${formatAssistantWait(retryAfterSeconds)}.`;

  return `Your questions reset at ${getAssistantQuotaResetTime()}.`;
};
