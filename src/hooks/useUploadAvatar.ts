"use client";
// libs
import axios, { AxiosProgressEvent, isAxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IUserProfile } from "@/types/common";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { MY_PROFILE, MY_PROFILE_AVATAR, MY_PROFILE_AVATAR_UPLOAD_URL } =
  CONSTANTS.ENDPOINTS;

const S3_UNAVAILABLE_STATUSES = [404, 503];

type TProgressHandler = (percent: number) => void;

interface IAvatarUploadTarget {
  url: string;
  fields: Record<string, string>;
  key: string;
}

interface IUploadAvatarVariables {
  file: File;
  onProgress?: TProgressHandler;
}

const toProgressCallback =
  (onProgress?: TProgressHandler) =>
  ({ loaded, total }: AxiosProgressEvent) => {
    if (total) onProgress?.(Math.round((loaded / total) * 100));
  };

const requestUploadTarget = async (contentType: string) => {
  const { data } = await axiosClient.post<IAvatarUploadTarget>(
    MY_PROFILE_AVATAR_UPLOAD_URL,
    { contentType }
  );

  return data;
};

const uploadToS3 = async (
  { url, fields }: IAvatarUploadTarget,
  file: File,
  onProgress?: TProgressHandler
) => {
  const formData = new FormData();
  Object.entries(fields).forEach(([name, value]) =>
    formData.append(name, value)
  );
  formData.append("file", file);

  try {
    await axios.post(url, formData, {
      onUploadProgress: toProgressCallback(onProgress)
    });
  } catch (error) {
    throw new Error("Avatar upload to storage failed", { cause: error });
  }
};

const confirmUpload = async (
  key: string,
  previousAvatarUrl?: string | null
) => {
  try {
    const { data } = await axiosClient.put<{ user: IUserProfile }>(
      MY_PROFILE_AVATAR,
      { key }
    );

    return data.user;
  } catch (error) {
    if (!isAxiosError(error) || error.response) throw error;

    const { data } = await axiosClient.get<{ user: IUserProfile }>(MY_PROFILE);
    if (data.user.avatarUrl !== previousAvatarUrl) return data.user;

    throw error;
  }
};

const uploadViaLegacyEndpoint = (file: File, onProgress?: TProgressHandler) => {
  const formData = new FormData();
  formData.append("avatar", file);

  return axiosClient.post(MY_PROFILE_AVATAR, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: toProgressCallback(onProgress)
  });
};

const useUploadAvatar = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ file, onProgress }: IUploadAvatarVariables) => {
      const previousAvatarUrl = queryClient.getQueryData<IUserProfile>([
        MY_PROFILE
      ])?.avatarUrl;

      let target: IAvatarUploadTarget;
      try {
        target = await requestUploadTarget(file.type);
      } catch (error) {
        const status = isAxiosError(error) ? error.response?.status : undefined;
        if (!status || !S3_UNAVAILABLE_STATUSES.includes(status)) throw error;

        await uploadViaLegacyEndpoint(file, onProgress);
        return null;
      }

      await uploadToS3(target, file, onProgress);

      return confirmUpload(target.key, previousAvatarUrl);
    },
    onSuccess: (user) => {
      if (user) {
        queryClient.setQueryData([MY_PROFILE], user);
        return;
      }

      return queryClient.invalidateQueries({ queryKey: [MY_PROFILE] });
    }
  });
};

export default useUploadAvatar;
