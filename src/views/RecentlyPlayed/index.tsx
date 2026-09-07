// components
import HistoryBanner from "./mains/HistoryBanner";
import HistoryTable from "./mains/HistoryTable";

const RecentlyPlayed = () => {
  return (
    <div className="flex flex-col">
      <HistoryBanner />
      <HistoryTable />
    </div>
  );
};

export default RecentlyPlayed;
