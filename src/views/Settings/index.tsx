// components
import AccountSection from "./mains/AccountSection";

const Settings = () => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-8">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-blue-600">Bloomify</span>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground text-sm">
          Make Bloomify feel like yours.
        </p>
      </div>

      <AccountSection />
    </div>
  );
};

export default Settings;
