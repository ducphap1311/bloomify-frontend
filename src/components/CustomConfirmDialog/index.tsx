"use client";
// components
import BaseDialog from "@/components/BaseDialog";
import CustomConfirmDialogFooter from "./components/CustomConfirmDialogFooter";
import CustomConfirmDialogIcon, {
  type TConfirmTone
} from "./components/CustomConfirmDialogIcon";

const CustomConfirmDialog = ({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel,
  confirmVariant,
  tone = "danger",
  isPending,
  disabled,
  onConfirm,
  children
}: {
  open: boolean;
  onOpenChange: React.ComponentProps<typeof BaseDialog>["onOpenChange"];
  trigger: React.ReactNode;
  title: React.ReactNode;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  confirmVariant?: React.ComponentProps<
    typeof CustomConfirmDialogFooter
  >["confirmVariant"];
  tone?: TConfirmTone;
  isPending?: boolean;
  disabled?: boolean;
  onConfirm: () => void;
  children?: React.ReactNode;
}) => {
  return (
    <BaseDialog
      {...{ open, onOpenChange, trigger, title, description }}
      icon={<CustomConfirmDialogIcon tone={tone} />}
    >
      {children}
      <CustomConfirmDialogFooter
        {...{
          confirmLabel,
          cancelLabel,
          confirmVariant,
          isPending,
          disabled,
          onConfirm
        }}
      />
    </BaseDialog>
  );
};

export default CustomConfirmDialog;
