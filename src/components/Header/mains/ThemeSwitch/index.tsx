"use client";
// libs
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
// components
import { Button } from "@/components/ui/button";

const ThemeSwitch = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="hover:bg-muted-foreground/10 size-9 cursor-pointer"
    >
      <Sun className="size-5 dark:hidden" />
      <Moon className="hidden size-5 dark:block" />
    </Button>
  );
};

export default ThemeSwitch;
