// others
import { cn } from "@/lib/utils";

const BARS = [
  "[animation-delay:-0.6s]",
  "[animation-delay:-0.2s]",
  "[animation-delay:-0.4s]",
  ""
];

const NowPlayingBars = ({ paused = false }: { paused?: boolean }) => {
  return (
    <div className="flex h-4 items-end gap-0.5">
      {BARS.map((delay, index) => (
        <span
          key={index}
          className={cn(
            "h-full w-0.75 origin-bottom animate-[equalize_0.9s_ease-in-out_infinite] rounded-full bg-white",
            delay,
            paused && "paused"
          )}
        />
      ))}
    </div>
  );
};

export default NowPlayingBars;
