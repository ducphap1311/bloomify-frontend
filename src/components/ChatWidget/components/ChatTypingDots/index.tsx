const DOT_DELAYS = ["", "[animation-delay:0.2s]", "[animation-delay:0.4s]"];

const ChatTypingDots = ({ label }: { label: string }) => (
  <div className="bg-muted flex items-center gap-1 rounded-2xl rounded-bl-md px-3.5 py-3.5">
    <span role="status" className="sr-only">
      {label}
    </span>
    {DOT_DELAYS.map((delay, index) => (
      <span
        key={index}
        aria-hidden
        className={`bg-muted-foreground size-1.5 animate-[bubble_1.2s_ease-in-out_infinite] rounded-full motion-reduce:animate-none ${delay}`}
      />
    ))}
  </div>
);

export default ChatTypingDots;
