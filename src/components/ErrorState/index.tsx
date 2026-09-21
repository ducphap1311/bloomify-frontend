"use client";
// libs
import { RotateCcw, TriangleAlert } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
// others
import { cn } from "@/lib/utils";

const ErrorState = ({
  title = "Something went wrong",
  description = "An unexpected error interrupted this page. Trying again usually fixes it.",
  digest,
  onRetry,
  compact = false,
  children
}: {
  title?: string;
  description?: string;
  digest?: string;
  onRetry: () => void;
  compact?: boolean;
  children?: React.ReactNode;
}) => (
  <div
    role="alert"
    className={cn(
      "flex flex-col items-center px-4 text-center",
      compact ? "gap-3 py-8" : "gap-5 py-12"
    )}
  >
    <span
      aria-hidden
      className={cn(
        "bg-destructive/10 text-destructive flex items-center justify-center rounded-full",
        compact ? "size-11" : "size-14"
      )}
    >
      <TriangleAlert className={compact ? "size-5" : "size-7"} />
    </span>

    <div className={cn("flex flex-col", compact ? "gap-1" : "max-w-md gap-2")}>
      {compact ? (
        <p className="font-medium">{title}</p>
      ) : (
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h1>
      )}
      <p
        className={cn(
          "text-muted-foreground text-sm",
          !compact && "sm:text-base"
        )}
      >
        {description}
      </p>
      {digest && (
        <p className="text-muted-foreground/70 font-mono text-xs">
          Error ID: {digest}
        </p>
      )}
    </div>

    <div
      className={cn(
        "flex gap-2",
        compact
          ? "flex-row"
          : "w-full flex-col sm:w-auto sm:flex-row sm:justify-center"
      )}
    >
      <Button
        onClick={onRetry}
        size={compact ? "sm" : "default"}
        className={cn(
          "cursor-pointer bg-blue-600 text-white transition hover:bg-blue-600/90",
          !compact && "w-full py-5 sm:w-auto sm:px-6"
        )}
      >
        <RotateCcw className={compact ? "size-3.5" : "size-4"} />
        Try again
      </Button>
      {children}
    </div>
  </div>
);

export default ErrorState;
