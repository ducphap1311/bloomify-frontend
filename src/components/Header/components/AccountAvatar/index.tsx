// libs
import Image from "next/image";
// others
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "size-8 text-sm",
  lg: "size-10 text-base",
  xl: "size-24 text-4xl"
} as const;

const SIZE_PX = {
  sm: 32,
  lg: 40,
  xl: 96
} as const;

const isLocalPreview = (src: string) =>
  src.startsWith("blob:") || src.startsWith("data:");

const AccountAvatar = ({
  name,
  size = "sm",
  src
}: {
  name: string;
  size?: keyof typeof SIZE_CLASSES;
  src?: string | null;
}) => (
  <span
    className={cn(
      "bg-brand-gradient flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold text-white",
      SIZE_CLASSES[size]
    )}
  >
    {src ? (
      <Image
        src={src}
        alt={name}
        width={SIZE_PX[size]}
        height={SIZE_PX[size]}
        unoptimized={isLocalPreview(src)}
        className="size-full object-cover"
      />
    ) : (
      name.charAt(0).toUpperCase()
    )}
  </span>
);

export default AccountAvatar;
