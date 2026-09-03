"use client";
// libs
import { useReducer } from "react";
// types
import type {
  IForgotPasswordState,
  TForgotPasswordAction
} from "@/types/ForgotPassword";
// dataSources
import { EForgotPasswordStep } from "@/dataSources/ForgotPassword/enum";
import { FORGOT_PASSWORD_STEPS } from "@/dataSources/ForgotPassword";
// components
import BrandLogo from "@/components/BrandLogo";

const initialState: IForgotPasswordState = {
  step: EForgotPasswordStep.EMAIL,
  email: "",
  resetToken: ""
};

const reducer = (
  state: IForgotPasswordState,
  action: TForgotPasswordAction
): IForgotPasswordState => {
  switch (action.type) {
    case "OTP_SENT":
      return { ...state, step: EForgotPasswordStep.OTP, email: action.email };
    case "OTP_VERIFIED":
      return {
        ...state,
        step: EForgotPasswordStep.RESET,
        resetToken: action.resetToken
      };
    case "PASSWORD_RESET":
      return { ...state, step: EForgotPasswordStep.DONE, resetToken: "" };
    case "RESTART":
      return { ...initialState, email: state.email };
    default:
      return state;
  }
};

const ForgotPassword = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="w-full max-w-md space-y-6">
      <BrandLogo />
      {FORGOT_PASSWORD_STEPS[state.step](state, dispatch)}
    </div>
  );
};

export default ForgotPassword;
