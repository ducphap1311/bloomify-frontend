// libs
import { jwtDecode } from "jwt-decode";
// others
import { getAccessToken } from "./tokenManager";

interface ITokenPayload {
  email: string;
  username?: string;
}

export interface ICurrentUser {
  email: string;
  displayName: string;
}

const decodeUser = (token: string): ICurrentUser | null => {
  try {
    const payload = jwtDecode<ITokenPayload>(token);
    if (!payload.email) return null;

    return {
      email: payload.email,
      displayName: payload.username || payload.email
    };
  } catch {
    return null;
  }
};

let cachedToken: string | null = null;
let cachedUser: ICurrentUser | null = null;

export const getCurrentUser = (): ICurrentUser | null => {
  const token = getAccessToken();

  if (token !== cachedToken) {
    cachedToken = token;
    cachedUser = token ? decodeUser(token) : null;
  }

  return cachedUser;
};
