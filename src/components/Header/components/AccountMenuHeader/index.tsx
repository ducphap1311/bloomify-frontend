// components
import AccountAvatar from "../AccountAvatar";

const AccountMenuHeader = ({
  displayName,
  email,
  avatarUrl
}: {
  displayName: string;
  email: string;
  avatarUrl?: string | null;
}) => {
  return (
    <div className="flex items-center gap-3 p-2">
      <AccountAvatar name={displayName} src={avatarUrl} size="lg" />
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold">{displayName}</span>
        <span className="text-muted-foreground truncate text-xs">{email}</span>
      </div>
    </div>
  );
};

export default AccountMenuHeader;
