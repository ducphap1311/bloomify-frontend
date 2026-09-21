const ChatUnreadBadge = ({ unreadCount }: { unreadCount: number }) => {
  if (unreadCount <= 0) return null;

  return (
    <span
      aria-hidden
      className="bg-destructive ring-background absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] leading-none font-semibold text-white ring-2"
    >
      {unreadCount > 9 ? "9+" : unreadCount}
    </span>
  );
};

export default ChatUnreadBadge;
