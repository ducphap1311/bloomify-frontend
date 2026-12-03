// libs
import { Check, Loader2, X } from "lucide-react";
// types
import type { IAssistantToolStep } from "@/types/Assistant";
// dataSources
import { getAssistantToolLabel } from "@/dataSources/Assistant";
// others
import { cn } from "@/lib/utils";

const STATUS_ICONS = {
  running: Loader2,
  done: Check,
  failed: X
} as const;

const STATUS_LABELS = {
  running: "in progress",
  done: "done",
  failed: "did not work"
} as const;

const AssistantToolSteps = ({ steps }: { steps: IAssistantToolStep[] }) => (
  <ul
    aria-label="What the assistant is doing"
    className="flex flex-col gap-1 px-1"
  >
    {steps.map(({ id, name, status }) => {
      const Icon = STATUS_ICONS[status];

      return (
        <li
          key={id}
          className="text-muted-foreground flex items-center gap-1.5 text-xs"
        >
          <span
            aria-hidden
            className={cn(
              "flex shrink-0",
              status === "running" && "animate-spin motion-reduce:animate-none"
            )}
          >
            <Icon className="size-3.5" />
          </span>
          {getAssistantToolLabel(name)}
          <span className="sr-only">: {STATUS_LABELS[status]}</span>
        </li>
      );
    })}
  </ul>
);

export default AssistantToolSteps;
