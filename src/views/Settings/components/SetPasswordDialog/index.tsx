"use client";
// libs
import { useState } from "react";
import { ChevronRight, KeyRound } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
// types
import type { TSetPasswordValues } from "@/types/Settings";
// components
import { DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import BaseDialog from "@/components/BaseDialog";
import DialogIconBadge from "@/components/DialogIconBadge";
import DialogCancelButton from "@/components/DialogCancelButton";
import { FieldGroup } from "@/components/ui/field";
import SettingsPasswordField from "../SettingsPasswordField";
// hooks
import useSetPassword from "../../hooks/useSetPassword";
// forms
import { settingsProps } from "@/forms/Settings/props";
// others
import CONSTANTS from "@/constants";

const { PASSWORD, CONFIRM_PASSWORD } = CONSTANTS.FIELD_NAMES.SETTINGS;

const SetPasswordDialog = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const methods = useForm<TSetPasswordValues>({
    mode: "onTouched",
    resolver: zodResolver(settingsProps.setPasswordSchema),
    defaultValues: settingsProps.setPasswordInitialValues
  });
  const { mutateAsync: setPassword } = useSetPassword();

  const handleOpenChange = (nextOpen: boolean) => {
    setIsDialogOpen(nextOpen);
    if (nextOpen) methods.reset(settingsProps.setPasswordInitialValues);
  };

  const onSubmit = async ({ password }: TSetPasswordValues) => {
    try {
      await setPassword({ newPassword: password });
      setIsDialogOpen(false);
    } catch {}
  };

  return (
    <BaseDialog
      open={isDialogOpen}
      onOpenChange={handleOpenChange}
      trigger={
        <DialogTrigger className="flex cursor-pointer items-center gap-0.5 text-sm font-medium text-blue-600 hover:text-blue-600/80">
          Set password <ChevronRight className="size-4" />
        </DialogTrigger>
      }
      icon={
        <DialogIconBadge
          icon={KeyRound}
          className="bg-blue-500/10 text-blue-600"
        />
      }
      title="Set a password"
      description="Add a password so you can also sign in with your email."
    >
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <FieldGroup className="gap-3">
            <SettingsPasswordField
              name={PASSWORD}
              label="New password"
              autoComplete="new-password"
            />
            <SettingsPasswordField
              name={CONFIRM_PASSWORD}
              label="Confirm password"
              autoComplete="new-password"
            />
            <div className="flex justify-end gap-2 pt-1">
              <DialogCancelButton />
              <Button
                type="submit"
                loading={methods.formState.isSubmitting}
                className="cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
              >
                Set password
              </Button>
            </div>
          </FieldGroup>
        </form>
      </FormProvider>
    </BaseDialog>
  );
};

export default SetPasswordDialog;
