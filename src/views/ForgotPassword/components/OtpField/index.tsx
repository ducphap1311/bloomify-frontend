// libs
import { Controller, type Control, type FieldErrors } from "react-hook-form";
// types
import type { TOtpValues } from "@/types/ForgotPassword";
// components
import { FieldError } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/components/ui/input-otp";

const OTP_LENGTH = 6;

const OtpField = ({
  control,
  errors
}: {
  control: Control<TOtpValues>;
  errors: FieldErrors<TOtpValues>;
}) => {
  return (
    <div className="flex flex-col items-center gap-3">
      <Controller
        name="otp"
        control={control}
        render={({ field }) => (
          <InputOTP
            maxLength={OTP_LENGTH}
            value={field.value}
            onChange={field.onChange}
            autoComplete="one-time-code"
          >
            <InputOTPGroup>
              {Array.from({ length: OTP_LENGTH }).map((_, i) => (
                <InputOTPSlot key={i} index={i} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        )}
      />
      <FieldError errors={[errors.otp]} />
    </div>
  );
};

export default OtpField;
