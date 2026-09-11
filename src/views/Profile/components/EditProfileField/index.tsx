// components
import { Input } from "@/components/ui/input";

const EditProfileField = ({
  id,
  label,
  description,
  ...inputProps
}: {
  id: string;
  label: string;
  description?: string;
} & React.ComponentProps<typeof Input>) => {
  const descriptionId = description ? `${id}-description` : undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Input
        id={id}
        aria-describedby={descriptionId}
        className="read-only:text-muted-foreground read-only:bg-muted/50 h-10"
        {...inputProps}
      />
      {description && (
        <p id={descriptionId} className="text-muted-foreground text-xs">
          {description}
        </p>
      )}
    </div>
  );
};

export default EditProfileField;
