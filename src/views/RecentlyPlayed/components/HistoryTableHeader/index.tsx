const HistoryTableHeader = () => {
  return (
    <div className="text-muted-foreground hidden grid-cols-[2rem_minmax(0,2fr)_minmax(0,1fr)_2.5rem] items-center gap-4 border-b px-4 py-2 text-xs font-medium tracking-wide md:grid">
      <span>#</span>
      <span>Track</span>
      <span>Played</span>
      <span />
    </div>
  );
};

export default HistoryTableHeader;
