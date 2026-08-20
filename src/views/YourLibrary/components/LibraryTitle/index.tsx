const LibraryTitle = () => {
  return (
    <div className="flex flex-col gap-1">
      <span className="bg-brand-gradient bg-linear-to-r bg-clip-text text-sm font-medium text-transparent">
        Your music space
      </span>
      <h1 className="text-4xl font-bold tracking-tight">Your Library</h1>
      <p className="text-muted-foreground">
        Everything you&rsquo;ve saved, in one place.
      </p>
    </div>
  );
};

export default LibraryTitle;
