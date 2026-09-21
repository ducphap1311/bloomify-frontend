// components
import ChatSupportAvatar from "../ChatSupportAvatar";

const ChatEmptyState = () => (
  <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-10 text-center">
    <ChatSupportAvatar size="lg" />
    <div className="flex flex-col gap-1">
      <p className="font-medium">Hi 👋 Need a hand?</p>
      <p className="text-muted-foreground text-sm">
        Ask us anything about your account, playlists or billing. Start by
        typing a message below.
      </p>
    </div>
  </div>
);

export default ChatEmptyState;
