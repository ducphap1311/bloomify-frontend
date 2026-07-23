// components
import MainNavigation from "./mains/MainNavigation";
import NavigationActions from "./mains/NavigationActions";

const Sidebar = () => {
  return (
    <aside className="bg-background flex w-64 shrink-0 flex-col gap-4 border-r p-4">
      <MainNavigation />
      <div className="border-t" />
      <NavigationActions />
    </aside>
  );
};

export default Sidebar;
