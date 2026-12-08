import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core/useNotifications";
import { useNavigate } from "react-router-dom";

import { getPartnerAuth } from "@/api/backend/endpoints/partner-auth/partner-auth";
import {
  PartnerRegisterRequest,
  RegisterPartner201,
  RegisterPartner404,
  RegisterPartner409,
  RegisterPartner500,
} from "@/api/backend/models";
import api from "@/lib/api-client";
import { ApiError } from "@/lib/api-error";
import { changeAppLanguage } from "@/lib/i18n";

export function useRegister() {
  const queryClient = useQueryClient();
  const notifications = useNotifications();
  const navigate = useNavigate();

  return useMutation<
    RegisterPartner201,
    ApiError<RegisterPartner404 | RegisterPartner409 | RegisterPartner500>,
    PartnerRegisterRequest
  >({
    mutationFn: async (data) => {
      const response = await getPartnerAuth(api).registerPartner(data);

      return response.data;
    },
    onSuccess: ({ data }) => {
      changeAppLanguage(data.locale);

      queryClient.resetQueries();

      navigate("/auth/verify-email");
    },
    onError: (error) => {
      notifications.show(error.message, {
        key: "partner-register-error",
        severity: "error",
      });
    },
  });
}
