// components
import SidebarNav from "./mains/SidebarNav";

const Sidebar = () => {
  return (
    <aside className="bg-background hidden w-64 shrink-0 flex-col border-r p-4 lg:flex">
      <SidebarNav />
    </aside>
  );
};

export default Sidebar;
