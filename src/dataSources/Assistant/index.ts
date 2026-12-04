// types
import type {
  IAssistantAction,
  IAssistantMessage,
  IAssistantServerMessage,
  IAssistantToolStep,
  TAssistantRole
} from "@/types/Assistant";
// dataSources
import { CHAT_TIME_FORMATTER } from "@/dataSources/Chat";

export const ASSISTANT = {
  name: "Bloomify Assistant",
  tagline: "Instant answers about Bloomify"
};

export const ASSISTANT_SUGGESTED_QUESTIONS = [
  "Make me a chill playlist for a rainy day",
  "Build a playlist of songs I might like",
  "What do I get with Premium?",
  "How do I cancel my Premium subscription?"
];

export const ASSISTANT_INTERRUPTED_REPLY =
  "I made the change below, but I could not finish my reply.";

const ASSISTANT_TOOL_LABELS: Record<string, string> = {
  search_songs: "Searching for songs",
  list_playlists: "Checking your playlists",
  create_playlist: "Creating the playlist",
  add_songs_to_playlist: "Adding songs to the playlist",
  get_listening_profile: "Looking at what you listen to",
  get_playlist_songs: "Looking at the playlist",
  remove_songs_from_playlist: "Removing songs from the playlist"
};

export const getAssistantToolLabel = (name: string) =>
  ASSISTANT_TOOL_LABELS[name] ?? "Working on it";

export const upsertAssistantToolStep = (
  steps: IAssistantToolStep[] = [],
  step: IAssistantToolStep
) =>
  steps.some(({ id }) => id === step.id)
    ? steps.map((current) => (current.id === step.id ? step : current))
    : [...steps, step];

const formatSongCount = (count: number) =>
  `${count} ${count === 1 ? "song" : "songs"}`;

export const getAssistantActionSummary = ({
  type,
  songCount,
  added,
  removed
}: IAssistantAction) => {
  if (type === "songs_added" && added) {
    return `${formatSongCount(added)} added · ${songCount} in total`;
  }
  if (type === "songs_removed" && removed) {
    return `${formatSongCount(removed)} removed · ${songCount} left`;
  }

  return `Playlist · ${formatSongCount(songCount)}`;
};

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
  createdAt,
  actions
}: IAssistantServerMessage): IAssistantMessage => ({
  id: _id,
  role,
  text: content,
  createdAt,
  status: "sent",
  actions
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
