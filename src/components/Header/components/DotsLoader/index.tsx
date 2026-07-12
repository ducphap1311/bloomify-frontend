const DotsLoader = () => {
  return (
    <div className="flex items-center justify-center gap-1.5 p-6">
      <span className="bg-muted-foreground size-2 [animation:bubble_1.2s_ease-in-out_infinite] rounded-full" />
      <span className="bg-muted-foreground/90 size-2 [animation:bubble_1.2s_ease-in-out_infinite] rounded-full [animation-delay:0.2s]" />
      <span className="bg-muted-foreground/80 size-2 [animation:bubble_1.2s_ease-in-out_infinite] rounded-full [animation-delay:0.4s]" />
    </div>
  );
};

export default DotsLoader;
