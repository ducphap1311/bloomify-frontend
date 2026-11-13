// components
import MainNavigation from "../MainNavigation";
import NavigationActions from "../NavigationActions";
import PricingNavigation from "../PricingNavigation";

const SidebarNav = () => {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <MainNavigation />
      <div className="border-t" />
      <NavigationActions />
      <PricingNavigation />
    </div>
  );
};

export default SidebarNav;
