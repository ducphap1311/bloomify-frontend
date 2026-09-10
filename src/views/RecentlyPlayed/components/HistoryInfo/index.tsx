const HistoryInfo = () => {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <span className="text-sm font-medium text-blue-600">
        Your listening activity
      </span>
      <div className="space-y-1">
        <h1 className="text-2xl font-bold sm:text-3xl">Recently played</h1>
        <p className="text-muted-foreground text-sm">
          Pick up where you left off.
        </p>
      </div>
    </div>
  );
};

export default HistoryInfo;
