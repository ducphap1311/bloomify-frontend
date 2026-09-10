// components
import HistoryInfo from "../../components/HistoryInfo";
import ClearHistoryButton from "../../components/ClearHistoryButton";

const HistoryBanner = () => {
  return (
    <div className="to-background flex flex-col items-start gap-4 border-b px-4 pt-6 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 md:px-6 md:pt-8 md:pb-6 lg:px-8">
      <HistoryInfo />
      <ClearHistoryButton />
    </div>
  );
};

export default HistoryBanner;
