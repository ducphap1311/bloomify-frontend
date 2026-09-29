"use client";
// libs
import { useMutation } from "@tanstack/react-query";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { BILLING_PORTAL_SESSION } = CONSTANTS.ENDPOINTS;

const useCreatePortalSession = () =>
  useMutation({
    mutationFn: () => axiosClient.post<{ url: string }>(BILLING_PORTAL_SESSION),
    onSuccess: ({ data }) => window.location.assign(data.url)
  });

export default useCreatePortalSession;
