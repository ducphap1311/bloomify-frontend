"use client";
// libs
import { useEffect, useState } from "react";
import { Camera, Loader2 } from "lucide-react";
// components
import AccountAvatar from "@/components/Header/components/AccountAvatar";
// hooks
import { useCurrentUser, useProfile, useUploadAvatar } from "@/hooks";

const MAX_SIZE_MB = 5;
const INPUT_ID = "avatar-upload";

const AvatarUpload = () => {
  const user = useCurrentUser();
  const { data: profile } = useProfile();
  const { mutate: uploadAvatar, isPending } = useUploadAvatar();
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  if (!user) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`Image must be under ${MAX_SIZE_MB}MB.`);
      return;
    }

    setError("");
    setPreview(URL.createObjectURL(file));
    uploadAvatar(file, {
      onError: () => {
        setPreview(null);
        setError("Couldn't upload avatar. Please try again.");
      }
    });
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <AccountAvatar
          name={profile?.username ?? user.displayName}
          src={preview ?? profile?.avatarUrl}
          size="xl"
        />
        {isPending && (
          <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40">
            <Loader2 className="size-6 animate-spin text-white" />
          </span>
        )}
        <label
          htmlFor={INPUT_ID}
          className="bg-background hover:bg-muted absolute right-0 bottom-0 flex size-8 cursor-pointer items-center justify-center rounded-full border shadow-sm transition"
        >
          <Camera className="size-4" />
          <span className="sr-only">Change avatar</span>
        </label>
        <input
          id={INPUT_ID}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isPending}
          className="hidden"
        />
      </div>
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  );
};

export default AvatarUpload;
