"use client";
// libs
import { useEffect, useState } from "react";
import { Camera, Loader2 } from "lucide-react";
// components
import AccountAvatar from "@/components/Header/components/AccountAvatar";
// hooks
import { useCurrentUser, useProfile } from "@/hooks";
import useUploadAvatar from "../../hooks/useUploadAvatar";
// others
import { getErrorMessage } from "@/lib/errors";

const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_SIZE_MB = 5;
const INPUT_ID = "avatar-upload";

const AvatarUpload = () => {
  const user = useCurrentUser();
  const { data: profile } = useProfile();
  const { mutate: uploadAvatar, isPending } = useUploadAvatar();
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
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

    if (!AVATAR_TYPES.includes(file.type)) {
      setError("Please choose a JPEG, PNG, WebP or GIF image.");
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`Image must be under ${MAX_SIZE_MB}MB.`);
      return;
    }

    setError("");
    setPreview(URL.createObjectURL(file));
    uploadAvatar(
      { file, onProgress: setProgress },
      {
        onSuccess: () => setPreview(null),
        onError: (uploadError) => {
          setPreview(null);
          setError(getErrorMessage(uploadError));
        },
        onSettled: () => setProgress(null)
      }
    );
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
          accept={AVATAR_TYPES.join(",")}
          onChange={handleFileChange}
          disabled={isPending}
          className="hidden"
        />
      </div>
      {isPending && (
        <p className="text-muted-foreground text-xs">
          {progress !== null && progress < 100
            ? `Uploading… ${progress}%`
            : "Processing…"}
        </p>
      )}
      {error && (
        <p role="alert" className="text-destructive text-xs">
          {error}
        </p>
      )}
    </div>
  );
};

export default AvatarUpload;
