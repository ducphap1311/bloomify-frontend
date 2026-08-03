"use client";
// libs
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
// components
import { Input } from "../ui/input";
// others
import { cn } from "@/lib/utils";

const PasswordInput = ({
  className,
  ...props
}: React.ComponentProps<typeof Input>) => {
  const [show, setShow] = useState<boolean>(false);

  return (
    <div className="relative">
      <Input
        type={show ? "text" : "password"}
        className={cn("pr-9", className)}
        {...props}
      />
      <button
        aria-label={show ? "Hide password" : "Show password"}
        type="button"
        onClick={() => setShow((prev) => !prev)}
        className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer"
      >
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
};

export default PasswordInput;
