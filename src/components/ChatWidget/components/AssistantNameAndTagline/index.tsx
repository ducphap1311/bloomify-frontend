// components
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
// dataSources
import { ASSISTANT } from "@/dataSources/Assistant";

const AssistantNameAndTagline = () => (
  <div className="flex min-w-0 flex-1 flex-col">
    <DialogTitle className="truncate text-base font-semibold">
      {ASSISTANT.name}
    </DialogTitle>
    <DialogDescription className="truncate text-xs text-white/80">
      {ASSISTANT.tagline}
    </DialogDescription>
  </div>
);

export default AssistantNameAndTagline;
