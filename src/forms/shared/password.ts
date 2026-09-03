export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{8,}$/;

export const PASSWORD_RULE_MESSAGE =
  "Password must be at least 8 characters and contain uppercase, lowercase, number and special character";
