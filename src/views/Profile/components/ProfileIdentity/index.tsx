const ProfileIdentity = ({
  username,
  email
}: {
  username: string;
  email: string;
}) => {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className="text-muted-foreground text-sm">Your profile</span>
      <h1 className="truncate text-2xl font-bold sm:text-3xl">{username}</h1>
      <span className="text-muted-foreground truncate text-sm">{email}</span>
    </div>
  );
};

export default ProfileIdentity;
