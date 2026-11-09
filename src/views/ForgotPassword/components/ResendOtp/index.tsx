"use client";
// dataSources
import { RESEND_COOLDOWN_S } from "@/dataSources/ForgotPassword";
// hooks
import { useCountdown } from "@/hooks";
import useForgotPassword from "../../hooks/useForgotPassword";

const ResendOtp = ({ email }: { email: string }) => {
  const { seconds, isDone, restart } = useCountdown(RESEND_COOLDOWN_S);
  const { mutate: resendOtp } = useForgotPassword();

  const handleResend = () => {
    resendOtp({ email });
    restart();
  };

  return (
    <p className="text-muted-foreground text-center text-sm">
      Didn&apos;t receive it?{" "}
      {isDone ? (
        <button
          type="button"
          onClick={handleResend}
          className="cursor-pointer font-medium text-blue-600 hover:text-blue-600/80"
        >
          Resend code
        </button>
      ) : (
        <span>Resend in {seconds}s</span>
      )}
    </p>
  );
};

export default ResendOtp;
