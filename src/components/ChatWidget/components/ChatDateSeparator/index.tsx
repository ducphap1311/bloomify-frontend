const ChatDateSeparator = ({ label }: { label: string }) => (
  <div className="flex items-center gap-3 py-1">
    <span className="bg-border h-px flex-1" />
    <span className="text-muted-foreground text-xs font-medium">{label}</span>
    <span className="bg-border h-px flex-1" />
  </div>
);

export default ChatDateSeparator;
