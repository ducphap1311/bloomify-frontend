"use client";
// libs
import { Sparkles } from "lucide-react";
// components
import SettingsSectionHeader from "../../components/SettingsSectionHeader";
import SubscriptionSkeleton from "../../components/SubscriptionSkeleton";
import CurrentPlanRow from "../../components/CurrentPlanRow";
import PlanUsageList from "../../components/PlanUsageList";
// hooks
import { usePlanUsage } from "@/hooks";

const SubscriptionSection = () => {
  const { isLoading, isPremium, playlistCount, likedSongCount } =
    usePlanUsage();

  return (
    <section className="bg-card rounded-xl border">
      <SettingsSectionHeader
        icon={Sparkles}
        title="Subscription"
        description="Your plan and how much of it you are using"
        iconClass="bg-violet-500/10 text-violet-600"
      />
      <div className="flex flex-col divide-y px-4 md:px-5">
        {isLoading ? (
          <SubscriptionSkeleton />
        ) : (
          <>
            <CurrentPlanRow isPremium={isPremium} />
            {!isPremium && (
              <PlanUsageList
                playlistCount={playlistCount}
                likedSongCount={likedSongCount}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default SubscriptionSection;
