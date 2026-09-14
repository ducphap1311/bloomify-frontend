// libs
import { AxiosError } from "axios";

// Shape lỗi thống nhất từ backend:
//   msg     luôn có, là câu đem hiển thị cho người dùng
//   errors  chỉ có khi lỗi theo từng field, dùng để gắn vào đúng ô input
export interface IApiError {
  msg: string;
  errors?: Record<string, string>;
}

const FALLBACK_MESSAGE = "Something went wrong. Please try again.";
const OFFLINE_MESSAGE = "Cannot reach the server. Check your connection.";

export const getApiError = (error: unknown): IApiError => {
  const axiosError = error as AxiosError<Partial<IApiError>> | undefined;
  const data = axiosError?.response?.data;

  if (data && typeof data.msg === "string") {
    return { msg: data.msg, errors: data.errors };
  }

  if (axiosError?.request) return { msg: OFFLINE_MESSAGE };

  return { msg: FALLBACK_MESSAGE };
};

export const getErrorMessage = (error: unknown) => getApiError(error).msg;
