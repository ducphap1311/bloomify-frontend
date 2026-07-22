"use client";
// libs
import { useState } from "react";
// components
import MainNavigation from "./mains/MainNavigation";
import NavigationActions from "./mains/NavigationActions";

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState<string>("Home");

  return (
    <aside className="bg-background flex w-64 shrink-0 flex-col gap-4 border-r p-4">
      <MainNavigation {...{ activeItem, setActiveItem }} />
      <div className="border-t" />
      <NavigationActions {...{ activeItem, setActiveItem }} />
    </aside>
  );
};

export default Sidebar;
