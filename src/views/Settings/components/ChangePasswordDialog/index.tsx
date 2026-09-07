"use client";
// libs
import { useState } from "react";
import axios from "axios";
import { ChevronRight } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
// types
import type { TChangePasswordValues } from "@/types/Settings";
// components
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import SettingsPasswordField from "../SettingsPasswordField";
import FormRootError from "@/views/ForgotPassword/components/FormRootError";
// hooks
import { useChangePassword } from "@/hooks";
// forms
import { settingsProps } from "@/forms/Settings/props";

const FALLBACK_MESSAGE = "Couldn't change your password. Please try again.";

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError<{ msg?: string }>(error))
    return error.response?.data?.msg ?? FALLBACK_MESSAGE;

  return FALLBACK_MESSAGE;
};

const ChangePasswordDialog = () => {
  const [open, setOpen] = useState<boolean>(false);
  const methods = useForm<TChangePasswordValues>({
    mode: "onTouched",
    resolver: zodResolver(settingsProps.changePasswordSchema),
    defaultValues: settingsProps.changePasswordInitialValues
  });
  const { mutateAsync: changePassword } = useChangePassword();

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) methods.reset(settingsProps.changePasswordInitialValues);
  };

  const onSubmit = async ({
    currentPassword,
    password
  }: TChangePasswordValues) => {
    try {
      await changePassword({ currentPassword, newPassword: password });
      setOpen(false);
    } catch (error) {
      methods.setError("root", { message: getErrorMessage(error) });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger className="flex cursor-pointer items-center gap-0.5 text-sm font-medium text-blue-600 hover:text-blue-600/80">
        Change <ChevronRight className="size-4" />
      </DialogTrigger>
      <DialogContent className="gap-4 p-6 sm:max-w-md">
        <DialogHeader className="gap-1.5">
          <DialogTitle className="text-xl font-medium">
            Change password
          </DialogTitle>
          <DialogDescription>
            Enter your current password, then pick a new one.
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <FieldGroup className="gap-3">
              <SettingsPasswordField
                name="currentPassword"
                label="Current password"
                autoComplete="current-password"
              />
              <SettingsPasswordField
                name="password"
                label="New password"
                autoComplete="new-password"
              />
              <SettingsPasswordField
                name="confirmPassword"
                label="Confirm new password"
                autoComplete="new-password"
              />
              <FormRootError />
              <div className="flex justify-end gap-2 pt-1">
                <DialogClose
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      className="cursor-pointer"
                    />
                  }
                >
                  Cancel
                </DialogClose>
                <Button
                  type="submit"
                  loading={methods.formState.isSubmitting}
                  className="cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
                >
                  Save password
                </Button>
              </div>
            </FieldGroup>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
};

export default ChangePasswordDialog;
