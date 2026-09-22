// types
import type {
  IChatMessage,
  IChatUnreadAndPresence,
  TChatConnectionStatus
} from "@/types/Chat";

export const MOCK_CHAT_STATE: "messages" | "loading" | "error" | "empty" =
  "messages";

export const MOCK_CHAT_TYPING = false;
export const MOCK_CHAT_CONNECTION_STATUS: TChatConnectionStatus = "connected";

export const MOCK_CHAT_UNREAD_AND_PRESENCE: IChatUnreadAndPresence = {
  unreadCount: 2,
  isAdminOnline: true
};

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const isoAgo = (offsetMs: number) =>
  new Date(Date.now() - offsetMs).toISOString();

type TMockSeed = Pick<IChatMessage, "sender" | "text"> &
  Partial<Pick<IChatMessage, "status" | "readAt">> & { ago: number };

const MOCK_SEEDS: TMockSeed[] = [
  {
    ago: 3 * DAY + 3 * HOUR,
    sender: "user",
    text: "Hi, I just upgraded to Premium but my playlist limit still says 5."
  },
  {
    ago: DAY + 3 * HOUR,
    sender: "user",
    text: "Hi, I just upgraded to Premium but my playlist limit still says 5."
  },
  {
    ago: DAY + 3 * HOUR - MINUTE,
    sender: "user",
    text: "Do I need to sign out and back in?"
  },
  {
    ago: DAY + 2 * HOUR,
    sender: "admin",
    text: "Hey! Thanks for reaching out 👋"
  },
  {
    ago: DAY + 2 * HOUR - 30 * 1000,
    sender: "admin",
    text: "Your plan updates within a minute or two. Signing out is not required."
  },
  {
    ago: DAY + 2 * HOUR - 20 * 1000,
    sender: "admin",
    text: "Let me take a look at your account."
  },
  {
    ago: DAY + HOUR,
    sender: "admin",
    text: "All good now — your account shows Premium with unlimited playlists."
  },
  {
    ago: DAY + 50 * MINUTE,
    sender: "user",
    text: "Confirmed, it works. Thank you!"
  },
  {
    ago: 5 * HOUR,
    sender: "user",
    text: "One more thing: can I switch from monthly to yearly without losing the current period?"
  },
  {
    ago: 4 * HOUR,
    sender: "admin",
    text: "Yes. Stripe prorates it, so the days you already paid for are credited to the yearly plan."
  },
  {
    ago: 4 * HOUR - 40 * 1000,
    sender: "admin",
    text: "You can do it yourself from Settings → Billing → Manage subscription."
  },
  { ago: 30 * MINUTE, sender: "user", text: "Perfect, switching now." },
  { ago: 20 * MINUTE, sender: "admin", text: "Anything else I can help with?" },
  {
    ago: 2 * MINUTE,
    sender: "user",
    text: "This one is still on its way to the server.",
    status: "sending"
  },
  {
    ago: MINUTE,
    sender: "user",
    text: "And this one never made it — good place to check the retry affordance.",
    status: "failed"
  }
];

export const MOCK_CHAT_MESSAGES: IChatMessage[] = MOCK_SEEDS.map(
  ({ ago, sender, text, status, readAt }, index) => ({
    _id: `mock-${index}`,
    clientId: sender === "user" ? `mock-client-${index}` : undefined,
    sender,
    text,
    createdAt: isoAgo(ago),
    readAt: readAt ?? null,
    status: sender === "user" ? (status ?? "sent") : undefined
  })
);
