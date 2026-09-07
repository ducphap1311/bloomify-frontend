"use client";
// libs
import { SubmitEvent, useState } from "react";
import { SquarePen } from "lucide-react";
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
import { Input } from "@/components/ui/input";
// hooks
import { useCurrentUser, useProfile, useUpdateProfile } from "@/hooks";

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
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button variant="outline" className="cursor-pointer rounded-full" />
        }
      >
        <SquarePen className="size-4" />
        Edit profile
      </DialogTrigger>
      <DialogContent className="gap-4 p-6 sm:max-w-md">
        <DialogHeader className="gap-1.5">
          <DialogTitle className="text-xl font-medium">
            Edit profile
          </DialogTitle>
          <DialogDescription>
            This name shows up across Bloomify.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="profile-username" className="text-sm font-medium">
              Username
            </label>
            <Input
              id="profile-username"
              placeholder="Your display name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              className="h-10"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="profile-email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="profile-email"
              value={user.email}
              disabled
              className="h-10"
            />
          </div>

          {error && (
            <p className="text-destructive text-sm">
              Couldn&apos;t save your profile. Please try again.
            </p>
          )}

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
              loading={isPending}
              disabled={!username.trim() || isPending}
              className="cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
            >
              Save
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
