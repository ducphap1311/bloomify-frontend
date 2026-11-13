"use client";
// dataSources
import { PRICING_NAV } from "@/dataSources/Sidebar";
// components
import SidebarItem from "../../components/SidebarItem";

const PricingNavigation = () => {
  return (
    <nav className="mt-auto flex flex-col gap-1">
      <SidebarItem {...PRICING_NAV} />
    </nav>
  );
};

export default PricingNavigation;
