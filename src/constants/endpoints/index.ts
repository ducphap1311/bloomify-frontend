const ENDPOINTS = {
  SEARCH_SONGS: "/songs/search",
  GET_LIKED_SONGS: "/liked-songs",
  ADD_LIKED_SONG: "/liked-songs",
  SIGN_UP: "/auth/sign-up",
  SIGN_IN: "/auth/sign-in",
  REFRESH: "/auth/refresh",
  SIGN_OUT: "/auth/sign-out",
  PLAYLISTS: "/playlists",
  FORGOT_PASSWORD: "/auth/forgot-password",
  VERIFY_OTP: "/auth/verify-reset-otp",
  RESET_PASSWORD: "/auth/reset-password",
  CHANGE_PASSWORD: "/users/me/password",
  SET_PASSWORD: "/users/me/password",
  HISTORY: "/history",
  MY_PROFILE: "/users/me",
  MY_PROFILE_AVATAR: "/users/me/avatar",
  MY_PROFILE_AVATAR_UPLOAD_URL: "/users/me/avatar/upload-url",
  BILLING_CHECKOUT_SESSION: "/billing/checkout-session",
  BILLING_PORTAL_SESSION: "/billing/portal-session",
  BILLING_SUBSCRIPTION: "/billing/subscription",
  CHAT_UNREAD_AND_PRESENCE: "/chat/conversation",
  CHAT_MESSAGES: "/chat/messages",
  MARK_CHAT_READ: "/chat/read",
  SIGN_IN_WITH_GOOGLE: "/auth/google"
};

export default ENDPOINTS;
