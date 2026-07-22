// dataSources
import { MAIN_NAV } from "@/dataSources/sidebarTitles";
// types
import type { SetState } from "@/types/common";
// components
import SidebarItem from "../../components/SidebarItem";

const MainNavigation = ({
  activeItem,
  setActiveItem
}: {
  activeItem: string;
  setActiveItem: SetState<string>;
}) => {
  return (
    <nav className="flex flex-col gap-1">
      {MAIN_NAV.map((item) => (
        <SidebarItem
          key={item.label}
          {...item}
          active={activeItem === item.label}
          onClick={() => setActiveItem(item.label)}
        />
      ))}
    </nav>
  );
};

export default MainNavigation;
