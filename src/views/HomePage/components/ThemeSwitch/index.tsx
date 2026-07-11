// libs
import { Moon } from "lucide-react";
// components
import { Button } from "@/components/ui/button";

const ThemeSwitch = () => {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="hover:bg-muted-foreground/10 size-9 cursor-pointer"
    >
      <Moon className="size-5 text-gray-800" />
    </Button>
  );
};

export default ThemeSwitch;
