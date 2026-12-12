import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core/useNotifications";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { getPublicAuth } from "@/api/backend/endpoints/public-auth/public-auth";
import {
  ResetPassword200,
  ResetPassword400,
  ResetPasswordRequest,
} from "@/api/backend/models";
import api from "@/lib/api-client";
import { ApiError } from "@/lib/api-error";

export function useResetPassword() {
  const { t } = useTranslation();

  const queryClient = useQueryClient();
  const notifications = useNotifications();
  const navigate = useNavigate();

  return useMutation<
    ResetPassword200,
    ApiError<ResetPassword400>,
    ResetPasswordRequest
  >({
    mutationFn: async (data) => {
      const response = await getPublicAuth(api).resetPassword(data);

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      navigate("/");

      notifications.show(t("resetPassword.success"), {
        key: "reset-password-success",
        severity: "success",
      });
    },
    onError: (error) => {
      notifications.show(error.message, {
        key: "reset-password-error",
        severity: "error",
      });
    },
  });
}
