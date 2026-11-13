// libs
import { SubmitEvent } from "react";
// components
import EditProfileField from "../EditProfileField";
import EditProfileFooter from "../EditProfileFooter";

const EditProfileForm = ({
  username,
  email,
  isUnchanged,
  isPending,
  hasError,
  onUsernameChange,
  onSubmit
}: {
  username: string;
  email: string;
  isUnchanged: boolean;
  isPending: boolean;
  hasError: boolean;
  onUsernameChange: (value: string) => void;
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <EditProfileField
        id="profile-username"
        label="Username"
        placeholder="Your display name"
        value={username}
        onChange={(e) => onUsernameChange(e.target.value)}
        autoFocus
      />
      <EditProfileField
        id="profile-email"
        label="Email"
        value={email}
        disabled
      />
      {hasError && (
        <p className="text-destructive text-sm">
          Couldn&apos;t save your profile. Please try again.
        </p>
      )}
      <EditProfileFooter
        isPending={isPending}
        disabled={!username.trim() || isUnchanged || isPending}
      />
    </form>
  );
};

export default EditProfileForm;
