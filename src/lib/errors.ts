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

export class ApiResponseError extends Error {
  readonly apiError: IApiError;

  constructor({ msg, ...details }: Partial<IApiError>) {
    const message = typeof msg === "string" ? msg : FALLBACK_MESSAGE;

    super(message);
    this.name = "ApiResponseError";
    this.apiError = { msg: message, ...details };
  }
}

export const createNetworkError = () =>
  new ApiResponseError({ msg: OFFLINE_MESSAGE });

export const createApiResponseError = async (response: Response) => {
  const data: Partial<IApiError> = await response.json().catch(() => ({}));

  return new ApiResponseError({
    msg: data.msg,
    code: data.code,
    status: response.status,
    errors: data.errors,
    retryAfterSeconds: parseRetryAfter(response.headers.get("retry-after"))
  });
};

export const getApiError = (error: unknown): IApiError => {
  if (error instanceof ApiResponseError) return error.apiError;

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

export const isPlanLimitError = (error: unknown) =>
  getApiError(error).code === CONSTANTS.ERROR_CODES.PLAN_LIMIT_REACHED;
