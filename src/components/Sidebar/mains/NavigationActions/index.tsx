// dataSources
import { ACTIONS } from "@/dataSources/sidebarTitles";
// types
import type { SetState } from "@/types/common";
// components
import SidebarItem from "../../components/SidebarItem";

const NavigationActions = ({
  activeItem,
  setActiveItem
}: {
  activeItem: string;
  setActiveItem: SetState<string>;
}) => {
  return (
    <nav className="flex flex-col gap-1">
      {ACTIONS.map((item) => (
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

export default NavigationActions;
