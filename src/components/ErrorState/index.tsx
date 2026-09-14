"use client";
// libs
import { RotateCcw, TriangleAlert } from "lucide-react";
// components
import { Button } from "@/components/ui/button";

const ErrorState = ({
  title = "Something went wrong",
  description = "An unexpected error interrupted this page. Trying again usually fixes it.",
  digest,
  onRetry,
  children
}: {
  title?: string;
  description?: string;
  digest?: string;
  onRetry: () => void;
  children?: React.ReactNode;
}) => (
  <div
    role="alert"
    className="flex flex-col items-center gap-5 px-4 py-12 text-center"
  >
    <span
      aria-hidden
      className="bg-destructive/10 text-destructive flex size-14 items-center justify-center rounded-full"
    >
      <TriangleAlert className="size-7" />
    </span>

    <div className="flex max-w-md flex-col gap-2">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      <p className="text-muted-foreground text-sm sm:text-base">
        {description}
      </p>
      {digest && (
        <p className="text-muted-foreground/70 font-mono text-xs">
          Error ID: {digest}
        </p>
      )}
    </div>

    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-center">
      <Button
        onClick={onRetry}
        className="w-full cursor-pointer bg-blue-600 py-5 text-white transition hover:bg-blue-600/90 sm:w-auto sm:px-6"
      >
        <RotateCcw className="size-4" />
        Try again
      </Button>
      {children}
    </div>
  </div>
);

export default ErrorState;
