export type TAuthMessage = { type: "SIGN_OUT" };

const AUTH_CHANNEL_NAME = "bloomify-auth";

let authChannel: BroadcastChannel | null = null;

const getAuthChannel = () => {
  if (typeof window === "undefined") return null;

  authChannel ??= new BroadcastChannel(AUTH_CHANNEL_NAME);
  return authChannel;
};

export const broadcastSignOut = () => {
  getAuthChannel()?.postMessage({ type: "SIGN_OUT" } satisfies TAuthMessage);
};

export const subscribeAuthChannel = (
  handler: (message: TAuthMessage) => void
) => {
  const channel = getAuthChannel();
  if (!channel) return () => {};

  const listener = (event: MessageEvent<TAuthMessage>) => handler(event.data);
  channel.addEventListener("message", listener);

  return () => channel.removeEventListener("message", listener);
};
