// components
import { Button } from "@/components/ui/button";
import DialogCancelButton from "@/components/DialogCancelButton";

const EditProfileFooter = ({
  isPending,
  disabled
}: {
  isPending: boolean;
  disabled: boolean;
}) => {
  return (
    <div className="flex justify-end gap-2 pt-1">
      <DialogCancelButton />
      <Button
        type="submit"
        loading={isPending}
        disabled={disabled}
        className="cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
      >
        Save
      </Button>
    </div>
  );
};

export default EditProfileFooter;
