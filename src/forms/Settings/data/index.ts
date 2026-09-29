// others
import CONSTANTS from "@/constants";

const { CURRENT_PASSWORD, PASSWORD, CONFIRM_PASSWORD } =
  CONSTANTS.FIELD_NAMES.SETTINGS;

export const changePasswordInitialValues = {
  [CURRENT_PASSWORD]: "",
  [PASSWORD]: "",
  [CONFIRM_PASSWORD]: ""
};

export const setPasswordInitialValues = {
  [PASSWORD]: "",
  [CONFIRM_PASSWORD]: ""
};
