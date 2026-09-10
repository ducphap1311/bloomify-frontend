const LibraryTitle = () => {
  return (
    <div className="flex flex-col gap-1">
      <span className="bg-brand-gradient w-fit bg-linear-to-r bg-clip-text text-sm font-medium text-transparent">
        Your music space
      </span>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
        Your Library
      </h1>
      <p className="text-muted-foreground text-sm sm:text-base">
        Everything you&rsquo;ve saved, in one place.
      </p>
    </div>
  );
};

export default LibraryTitle;
