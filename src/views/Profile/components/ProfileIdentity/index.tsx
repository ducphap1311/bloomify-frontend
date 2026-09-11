const ProfileIdentity = ({
  username,
  email
}: {
  username: string;
  email: string;
}) => {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <p className="truncate text-2xl font-bold sm:text-3xl">{username}</p>
      <span className="text-muted-foreground truncate text-sm">{email}</span>
    </div>
  );
};

export default ProfileIdentity;
