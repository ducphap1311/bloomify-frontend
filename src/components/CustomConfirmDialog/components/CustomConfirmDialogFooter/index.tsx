// components
import { Button } from "@/components/ui/button";
import DialogCancelButton from "@/components/DialogCancelButton";

const CustomConfirmDialogFooter = ({
  confirmLabel,
  cancelLabel,
  confirmVariant = "destructive",
  isPending,
  disabled,
  onConfirm
}: {
  confirmLabel: string;
  cancelLabel?: string;
  confirmVariant?: React.ComponentProps<typeof Button>["variant"];
  isPending?: boolean;
  disabled?: boolean;
  onConfirm: () => void;
}) => {
  return (
    <div className="flex justify-end gap-2 pt-1">
      <DialogCancelButton>{cancelLabel}</DialogCancelButton>
      <Button
        variant={confirmVariant}
        loading={isPending}
        disabled={disabled}
        onClick={onConfirm}
        className="cursor-pointer"
      >
        {confirmLabel}
      </Button>
    </div>
  );
};

export default CustomConfirmDialogFooter;
