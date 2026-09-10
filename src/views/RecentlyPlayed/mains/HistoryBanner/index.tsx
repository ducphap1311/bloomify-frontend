// components
import HistoryInfo from "../../components/HistoryInfo";
import ClearHistoryButton from "../../components/ClearHistoryButton";

const HistoryBanner = () => {
  return (
    <div className="to-background flex items-end justify-between gap-6 border-b px-8 pt-8 pb-6">
      <HistoryInfo />
      <ClearHistoryButton />
    </div>
  );
};

export default HistoryBanner;
