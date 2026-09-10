"use client";
// libs
import { Sparkles } from "lucide-react";
// components
import BubbleText from "../BubbleText";
// hooks
import { useAuthStatus, useCurrentUser } from "@/hooks";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const GreetingMessage = () => {
  const user = useCurrentUser();
  const authStatus = useAuthStatus();

  const isReady = authStatus !== "pending";

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="flex items-center gap-1.5 text-sm font-medium">
        <Sparkles className="size-4 shrink-0 text-blue-600" />
        <span className="bg-brand-gradient bg-clip-text text-transparent">
          Made for you
        </span>
      </span>
      <h1 className="min-h-8 text-2xl font-bold tracking-tight sm:min-h-9 sm:text-3xl lg:min-h-10 lg:text-4xl">
        {isReady && (
          <BubbleText
            text={`${getGreeting()}, ${user?.displayName ?? "there"}`}
          />
        )}
      </h1>
      <p className="text-muted-foreground text-sm sm:text-base">
        Pick up where you left off or discover something new.
      </p>
    </div>
  );
};

export default GreetingMessage;
