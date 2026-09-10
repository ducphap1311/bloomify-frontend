// components
import MainNavigation from "../MainNavigation";
import NavigationActions from "../NavigationActions";

const SidebarNav = () => {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <MainNavigation />
      <div className="border-t" />
      <NavigationActions />
    </div>
  );
};

export default SidebarNav;
