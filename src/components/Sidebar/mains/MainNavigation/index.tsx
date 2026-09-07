"use client";
// dataSources
import { MAIN_NAV } from "@/dataSources/Sidebar";
// components
import SidebarItem from "../../components/SidebarItem";
import SearchButton from "../../components/SearchButton";

const MainNavigation = () => {
  return (
    <nav className="flex flex-col gap-1">
      <SidebarItem {...MAIN_NAV[0]} />
      <SearchButton />
      <SidebarItem {...MAIN_NAV[1]} />
      <SidebarItem {...MAIN_NAV[2]} />
    </nav>
  );
};

export default MainNavigation;
