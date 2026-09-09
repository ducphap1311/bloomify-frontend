// components
import { Input } from "@/components/ui/input";

const EditProfileField = ({
  id,
  label,
  ...inputProps
}: {
  id: string;
  label: string;
} & React.ComponentProps<typeof Input>) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Input id={id} className="h-10" {...inputProps} />
    </div>
  );
};

export default EditProfileField;
