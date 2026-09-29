"use client";
// libs
import { Sparkles } from "lucide-react";
// components
import SettingsSectionHeader from "../../components/SettingsSectionHeader";
import SubscriptionSkeleton from "../../components/SubscriptionSkeleton";
import CurrentPlanRow from "../../components/CurrentPlanRow";
// hooks
import { useProfile } from "@/hooks";

const SubscriptionSection = () => {
  const { data: profile } = useProfile();

  return (
    <section className="bg-card rounded-xl border">
      <SettingsSectionHeader
        icon={Sparkles}
        title="Subscription"
        description="Your current plan"
        iconClass="bg-violet-500/10 text-violet-600"
      />
      <div className="flex flex-col divide-y px-4 md:px-5">
        {profile ? (
          <CurrentPlanRow isPremium={profile.plan === "premium"} />
        ) : (
          <SubscriptionSkeleton />
        )}
      </div>
    </section>
  );
};

export default SubscriptionSection;
