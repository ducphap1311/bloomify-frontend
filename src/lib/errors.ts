// libs
import { AxiosError } from "axios";
// others
import CONSTANTS from "@/constants";

export interface IApiError {
  msg: string;
  code?: string;
  status?: number;
  errors?: Record<string, string>;
  retryAfterSeconds?: number;
}

const parseRetryAfter = (value: unknown) => {
  const seconds = Number(value);

  return Number.isFinite(seconds) && seconds > 0 ? seconds : undefined;
};

const FALLBACK_MESSAGE = "Something went wrong. Please try again.";
const OFFLINE_MESSAGE = "Cannot reach the server. Check your connection.";

export const getApiError = (error: unknown): IApiError => {
  const axiosError = error as AxiosError<Partial<IApiError>> | undefined;
  const status = axiosError?.response?.status;
  const data = axiosError?.response?.data;
  const retryAfterSeconds = parseRetryAfter(
    axiosError?.response?.headers?.["retry-after"]
  );

  if (data && typeof data.msg === "string") {
    return {
      msg: data.msg,
      code: data.code,
      status,
      errors: data.errors,
      retryAfterSeconds
    };
  }

  if (axiosError?.request) return { msg: OFFLINE_MESSAGE, status };

  return { msg: FALLBACK_MESSAGE };
};

export const getErrorMessage = (error: unknown) => getApiError(error).msg;

export const isPlanLimitError = (error: unknown) => {
  const { status, code } = getApiError(error);

  return status === 403 && code === CONSTANTS.ERROR_CODES.PLAN_LIMIT_REACHED;
};

export const isPasswordNotSetError = (error: unknown) => {
  const { status, code, msg } = getApiError(error);

  return (
    code === CONSTANTS.ERROR_CODES.PASSWORD_NOT_SET ||
    (status === 400 && /no password/i.test(msg))
  );
};
