// libs
import type { Dispatch, ReactNode } from "react";
// types
import type {
  IForgotPasswordState,
  TForgotPasswordAction
} from "@/types/ForgotPassword";
// components
import EmailStep from "@/views/ForgotPassword/mains/EmailStep";
import OtpStep from "@/views/ForgotPassword/mains/OtpStep";
import ResetStep from "@/views/ForgotPassword/mains/ResetStep";
import DoneStep from "@/views/ForgotPassword/mains/DoneStep";
// others
import { EForgotPasswordStep } from "./enum";

export const STEP_CONTENT: Record<
  EForgotPasswordStep,
  { title: string; description: string }
> = {
  [EForgotPasswordStep.EMAIL]: {
    title: "Forgot password",
    description: "Enter your email and we'll send you a verification code."
  },
  [EForgotPasswordStep.OTP]: {
    title: "Enter verification code",
    description: "We sent a 6-digit code to"
  },
  [EForgotPasswordStep.RESET]: {
    title: "Set new password",
    description: "Create a new password for your account."
  },
  [EForgotPasswordStep.DONE]: {
    title: "Password updated",
    description: "Sign in with your new password."
  }
};

export const RESEND_COOLDOWN_S = 60;

type TStepRenderer = (
  state: IForgotPasswordState,
  dispatch: Dispatch<TForgotPasswordAction>
) => ReactNode;

export const FORGOT_PASSWORD_STEPS: Record<EForgotPasswordStep, TStepRenderer> =
  {
    [EForgotPasswordStep.EMAIL]: (_state, dispatch) => (
      <EmailStep onSent={(email) => dispatch({ type: "OTP_SENT", email })} />
    ),
    [EForgotPasswordStep.OTP]: (state, dispatch) => (
      <OtpStep
        email={state.email}
        onVerified={(resetToken) =>
          dispatch({ type: "OTP_VERIFIED", resetToken })
        }
      />
    ),
    [EForgotPasswordStep.RESET]: (state, dispatch) => (
      <ResetStep
        resetToken={state.resetToken}
        onDone={() => dispatch({ type: "PASSWORD_RESET" })}
      />
    ),
    [EForgotPasswordStep.DONE]: () => <DoneStep />
  };
