// libs
import { CircleAlert, Info, TriangleAlert } from "lucide-react";
// components
import DialogIconBadge from "@/components/DialogIconBadge";

const TONES = {
  danger: {
    icon: TriangleAlert,
    className: "bg-destructive/10 text-destructive"
  },
  warning: { icon: CircleAlert, className: "bg-amber-500/10 text-amber-600" },
  info: { icon: Info, className: "bg-blue-500/10 text-blue-600" }
} as const;

export type TConfirmTone = keyof typeof TONES;

const CustomConfirmDialogIcon = ({ tone }: { tone: TConfirmTone }) => {
  const { icon, className } = TONES[tone];

  return <DialogIconBadge {...{ icon, className }} />;
};

export default CustomConfirmDialogIcon;
