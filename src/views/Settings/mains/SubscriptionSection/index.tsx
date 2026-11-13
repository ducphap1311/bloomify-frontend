"use client";
// libs
import { Sparkles } from "lucide-react";
// components
import SettingsSectionHeader from "../../components/SettingsSectionHeader";
import SubscriptionSkeleton from "../../components/SubscriptionSkeleton";
import CurrentPlanRow from "../../components/CurrentPlanRow";
import SignInPrompt from "@/components/SignInPrompt";
// hooks
import { useAuthStatus, useProfile } from "@/hooks";

const SubscriptionSection = () => {
  const authStatus = useAuthStatus();
  const { data: profile } = useProfile();

  const renderBody = () => {
    if (authStatus === "anonymous") {
      return (
        <SignInPrompt
          compact
          title="Sign in to see your plan"
          description="Your subscription and account settings show up here once you're signed in."
        />
      );
    }

    if (!profile) return <SubscriptionSkeleton />;

    return <CurrentPlanRow isPremium={profile.plan === "premium"} />;
  };

  return (
    <section className="bg-card rounded-xl border">
      <SettingsSectionHeader
        icon={Sparkles}
        title="Subscription"
        description="Your current plan"
        iconClass="bg-violet-500/10 text-violet-600"
      />
      <div className="flex flex-col divide-y px-4 md:px-5">{renderBody()}</div>
    </section>
  );
};

export default SubscriptionSection;
