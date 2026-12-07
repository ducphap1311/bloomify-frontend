// libs
import { jwtDecode } from "jwt-decode";
// types
import type { TPlan } from "@/types/Billing";
// others
import { getAccessToken } from "./tokenManager";

interface ITokenPayload {
  sub?: string;
  email: string;
  username?: string;
  plan?: TPlan;
}

export interface ICurrentUser {
  id: string;
  email: string;
  displayName: string;
  plan: TPlan;
}

const decodeUser = (token: string): ICurrentUser | null => {
  try {
    const payload = jwtDecode<ITokenPayload>(token);
    if (!payload.email || !payload.sub) return null;

    return {
      id: payload.sub,
      email: payload.email,
      displayName: payload.username || payload.email,
      plan: payload.plan ?? "free"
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
