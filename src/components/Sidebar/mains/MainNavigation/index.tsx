"use client";
// dataSources
import { MAIN_NAV } from "@/dataSources/sidebarTitles";
// components
import SidebarItem from "../../components/SidebarItem";

const MainNavigation = () => {
  return (
    <nav className="flex flex-col gap-1">
      {MAIN_NAV.map((item) => (
        <SidebarItem {...item} key={item.href} />
      ))}
    </nav>
  );
};

export default MainNavigation;
