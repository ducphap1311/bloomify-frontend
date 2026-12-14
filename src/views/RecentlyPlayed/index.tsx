// libs
import { Suspense } from "react";
// components
import HistoryBanner from "./mains/HistoryBanner";
import HistoryTable from "./mains/HistoryTable";
import HistoryTableSkeleton from "./components/HistoryTableSkeleton";

const RecentlyPlayed = () => {
  return (
    <div className="flex flex-col">
      <HistoryBanner />
      <Suspense fallback={<HistoryTableSkeleton />}>
        <HistoryTable />
      </Suspense>
    </div>
  );
};

export default RecentlyPlayed;
