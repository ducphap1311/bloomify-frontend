// libs
import { Clock } from "lucide-react";
// components
import ClearHistoryButton from "../../components/ClearHistoryButton";
// dataSources
import { HISTORY_PAGE_LIMIT } from "@/dataSources/RecentlyPlayed";

const HistoryBanner = () => {
  return (
    <div className="to-background flex items-end justify-between gap-6 border-b bg-linear-to-b from-blue-500/10 px-8 pt-8 pb-6">
      <div className="flex flex-col gap-2">
        <div className="bg-brand-gradient flex size-12 items-center justify-center rounded-xl">
          <Clock className="size-6 text-white" />
        </div>
        <span className="text-sm font-medium text-blue-600">
          Your listening activity
        </span>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">Recently played</h1>
          <p className="text-muted-foreground text-sm">
            Pick up where you left off — only your last {HISTORY_PAGE_LIMIT}{" "}
            plays are kept.
          </p>
        </div>
      </div>
      <ClearHistoryButton />
    </div>
  );
};

export default HistoryBanner;
