"use client";
// libs
import { Sparkles } from "lucide-react";
// components
import { Skeleton } from "@/components/ui/skeleton";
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

  return (
    <div className="flex flex-col gap-1.5">
      <span className="flex items-center gap-1.5 text-sm font-medium">
        <Sparkles className="size-4 text-blue-600" />
        <span className="bg-brand-gradient bg-clip-text text-transparent">
          Made for you
        </span>
      </span>
      <h1 className="text-4xl font-bold tracking-tight">
        <span suppressHydrationWarning>{getGreeting()}</span>
        {", "}
        {authStatus === "pending" ? (
          <Skeleton className="inline-block h-8 w-44 align-middle" />
        ) : (
          (user?.displayName ?? "there")
        )}
      </h1>
      <p className="text-muted-foreground">
        Pick up where you left off or discover something new.
      </p>
    </div>
  );
};

export default GreetingMessage;
