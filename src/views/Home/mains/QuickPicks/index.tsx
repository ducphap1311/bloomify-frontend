// libs
import { Clock } from "lucide-react";
// dataSources
import { QUICK_PICKS } from "@/dataSources/Home";
// components
import QuickPickCard from "../../components/QuickPickCard";

const QuickPicks = () => {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold">Quick picks</h2>
          <p className="text-muted-foreground text-sm">
            One click away from your next favorite
          </p>
        </div>
        <Clock className="text-muted-foreground size-5" />
      </div>

      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {QUICK_PICKS.map((pick) => (
          <QuickPickCard key={pick.title} {...pick} />
        ))}
      </div>
    </section>
  );
};

export default QuickPicks;
