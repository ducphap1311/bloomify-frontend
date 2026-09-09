const SettingsRow = ({
  label,
  description,
  children
}: {
  label: string;
  description: React.ReactNode;
  children?: React.ReactNode;
}) => (
  <div className="flex items-center justify-between gap-4 py-4">
    <div className="flex min-w-0 flex-col gap-0.5">
      <span className="text-sm font-medium">{label}</span>
      <span className="text-muted-foreground truncate text-sm">
        {description}
      </span>
    </div>
    {children}
  </div>
);

export default SettingsRow;
