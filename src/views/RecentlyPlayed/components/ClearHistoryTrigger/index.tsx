// libs
import { Trash2 } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const ClearHistoryTrigger = () => (
  <DialogTrigger
    render={<Button variant="outline" className="cursor-pointer rounded-lg" />}
  >
    <Trash2 className="size-4" />
    Clear history
  </DialogTrigger>
);

export default ClearHistoryTrigger;
