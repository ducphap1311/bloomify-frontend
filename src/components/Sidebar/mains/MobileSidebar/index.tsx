"use client";
// libs
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet";
import SidebarNav from "../SidebarNav";

const MobileSidebar = () => {
  const pathname = usePathname();
  const [openedPath, setOpenedPath] = useState<string | null>(null);

  const isOpen = openedPath === pathname;

  const handleOpenChange = (open: boolean) =>
    setOpenedPath(open ? pathname : null);

  const handleNavClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("[data-slot='dialog-trigger']"))
      return;

    setOpenedPath(null);
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open navigation"
            className="size-10 cursor-pointer lg:hidden"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" showCloseButton={false}>
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <div className="flex justify-end">
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close navigation"
                className="size-10 cursor-pointer"
              />
            }
          >
            <X className="size-5" />
          </SheetClose>
        </div>
        <div
          onClick={handleNavClick}
          className="flex flex-1 flex-col overflow-y-auto"
        >
          <SidebarNav />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSidebar;
