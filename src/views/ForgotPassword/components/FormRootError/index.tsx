"use client";
// libs
import { useFormContext } from "react-hook-form";

const FormRootError = () => {
  const {
    formState: { errors }
  } = useFormContext();

  if (!errors.root) return null;

  return (
    <p role="alert" className="text-destructive text-sm">
      {errors.root.message}
    </p>
  );
};

export default FormRootError;
