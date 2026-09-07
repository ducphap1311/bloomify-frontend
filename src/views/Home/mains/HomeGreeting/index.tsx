"use client";
// libs
import { Sparkles, TrendingUp } from "lucide-react";
// hooks
import { useCurrentUser } from "@/hooks";
import { useSearchFocus } from "@/contexts/SearchFocusProvider";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const HomeGreeting = () => {
  const user = useCurrentUser();
  const { focusSearch } = useSearchFocus();

  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <span className="flex items-center gap-1.5 text-sm font-medium text-blue-600">
          <Sparkles className="size-4" />
          Made for you
        </span>
        <h1 className="text-4xl font-bold tracking-tight">
          {getGreeting()}, {user?.displayName ?? "there"}
        </h1>
        <p className="text-muted-foreground">
          Pick up where you left off or discover something new.
        </p>
      </div>
      <button
        onClick={focusSearch}
        className="hover:bg-muted flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition"
      >
        <TrendingUp className="size-4" />
        Explore new music
      </button>
    </div>
  );
};

export default HomeGreeting;
