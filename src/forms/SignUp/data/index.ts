import CONSTANTS from "@/constants";

const { USERNAME, EMAIL, PASSWORD, CONFIRM_PASSWORD } =
  CONSTANTS.FIELD_NAMES.SIGN_UP;

export const signUpInitialValues = {
  [USERNAME]: "",
  [EMAIL]: "",
  [PASSWORD]: "",
  [CONFIRM_PASSWORD]: ""
};
