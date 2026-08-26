// others
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "size-8 text-sm",
  lg: "size-10 text-base"
} as const;

const AccountAvatar = ({
  name,
  size = "sm"
}: {
  name: string;
  size?: keyof typeof SIZE_CLASSES;
}) => (
  <span
    className={cn(
      "bg-brand-gradient flex shrink-0 items-center justify-center rounded-full font-bold text-white",
      SIZE_CLASSES[size]
    )}
  >
    {name.charAt(0).toUpperCase()}
  </span>
);

export default AccountAvatar;
