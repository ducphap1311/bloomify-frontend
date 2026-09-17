"use client";
// libs
import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
// components
import BaseDialog from "@/components/BaseDialog";
import DialogIconBadge from "@/components/DialogIconBadge";
import DialogCancelButton from "@/components/DialogCancelButton";
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";
import { registerUpgradePrompt } from "@/lib/utils";

const { PRICING } = CONSTANTS.ROUTES;

const UpgradeDialog = () => {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => registerUpgradePrompt(setMessage), []);

  const close = () => setMessage(null);

  return (
    <BaseDialog
      open={message !== null}
      onOpenChange={(open) => {
        if (!open) close();
      }}
      icon={
        <DialogIconBadge
          icon={Sparkles}
          className="bg-violet-500/10 text-violet-600"
        />
      }
      title="Plan limit reached"
      description={message ?? ""}
    >
      <div className="flex justify-end gap-2 pt-1">
        <DialogCancelButton>Not now</DialogCancelButton>
        <Button
          nativeButton={false}
          render={<Link href={PRICING} />}
          onClick={close}
          className="cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
        >
          See plans
        </Button>
      </div>
    </BaseDialog>
  );
};

export default UpgradeDialog;
