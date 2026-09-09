// components
import { DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const DialogCancelButton = ({
  children = "Cancel"
}: {
  children?: React.ReactNode;
}) => (
  <DialogClose
    render={
      <Button type="button" variant="outline" className="cursor-pointer" />
    }
  >
    {children}
  </DialogClose>
);

export default DialogCancelButton;
