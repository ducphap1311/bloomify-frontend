const ProfileHeader = () => (
  <div className="flex flex-col gap-1">
    <span className="bg-brand-gradient w-fit bg-clip-text text-sm font-medium text-transparent">
      Your account
    </span>
    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Profile</h1>
    <p className="text-muted-foreground text-sm sm:text-base">
      Your details and a snapshot of what you listen to.
    </p>
  </div>
);

export default ProfileHeader;
