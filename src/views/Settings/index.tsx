// components
import SettingsHeader from "./components/SettingsHeader";
import AccountSection from "./mains/AccountSection";
import SubscriptionSection from "./mains/SubscriptionSection";

const Settings = () => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 md:p-6 lg:p-8">
      <SettingsHeader />
      <SubscriptionSection />
      <AccountSection />
    </div>
  );
};

export default Settings;
