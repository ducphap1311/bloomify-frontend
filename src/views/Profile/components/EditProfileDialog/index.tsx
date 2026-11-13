"use client";
// libs
import { SubmitEvent, useState } from "react";
import { SquarePen, UserPen } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import BaseDialog from "@/components/BaseDialog";
import DialogIconBadge from "@/components/DialogIconBadge";
import EditProfileForm from "../EditProfileForm";
// hooks
import { useCurrentUser, useProfile } from "@/hooks";
import useUpdateProfile from "../../hooks/useUpdateProfile";

const EditProfileDialog = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const user = useCurrentUser();
  const { data: profile } = useProfile();
  const { mutate: updateProfile, isPending, error, reset } = useUpdateProfile();

  if (!user) return null;

  const currentName = profile?.username ?? user.displayName;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      setUsername(currentName);
      reset();
    }
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed || trimmed === currentName) return;

    updateProfile({ username: trimmed }, { onSuccess: () => setOpen(false) });
  };

  return (
    <BaseDialog
      open={open}
      onOpenChange={handleOpenChange}
      trigger={
        <DialogTrigger
          render={
            <Button variant="outline" className="cursor-pointer rounded-full" />
          }
        >
          <SquarePen className="size-4" />
          Edit profile
        </DialogTrigger>
      }
      icon={
        <DialogIconBadge
          icon={UserPen}
          className="bg-blue-500/10 text-blue-600"
        />
      }
      title="Edit profile"
      description="This name shows up across Bloomify."
    >
      <EditProfileForm
        username={username}
        email={user.email}
        isUnchanged={username.trim() === currentName}
        isPending={isPending}
        hasError={Boolean(error)}
        onUsernameChange={setUsername}
        onSubmit={handleSubmit}
      />
    </BaseDialog>
  );
};

export default EditProfileDialog;
