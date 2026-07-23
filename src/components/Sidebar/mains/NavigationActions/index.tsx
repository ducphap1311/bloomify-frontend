"use client";
// dataSources
import { ACTIONS } from "@/dataSources/sidebarTitles";
// components
import SidebarItem from "../../components/SidebarItem";

const NavigationActions = () => {
  return (
    <nav className="flex flex-col gap-1">
      {ACTIONS.map((item) => (
        <SidebarItem key={item.label} {...item} />
      ))}
    </nav>
  );
};

export default NavigationActions;
