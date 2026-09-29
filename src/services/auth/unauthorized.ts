let onUnauthorized: (() => void) | null = null;
let notified = false;

export const registerUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler;
};

export const notifyUnauthorized = () => {
  if (notified) return;

  notified = true;
  onUnauthorized?.();
};

export const resetUnauthorizedGuard = () => {
  notified = false;
};
