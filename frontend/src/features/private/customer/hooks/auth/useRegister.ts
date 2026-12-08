import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core/useNotifications";
import { useNavigate } from "react-router-dom";

import { getCustomerAuth } from "@/api/backend/endpoints/customer-auth/customer-auth";
import {
  CustomerRegisterRequest,
  RegisterCustomer201,
  RegisterCustomer400,
  RegisterCustomer401,
  RegisterCustomer500,
} from "@/api/backend/models";
import api from "@/lib/api-client";
import { ApiError } from "@/lib/api-error";
import { changeAppLanguage } from "@/lib/i18n";

export function useRegister() {
  const queryClient = useQueryClient();
  const notifications = useNotifications();
  const navigate = useNavigate();

  return useMutation<
    RegisterCustomer201,
    ApiError<RegisterCustomer400 | RegisterCustomer401 | RegisterCustomer500>,
    CustomerRegisterRequest
  >({
    mutationFn: async (data) => {
      const response = await getCustomerAuth(api).registerCustomer(data);

      return response.data;
    },
    onSuccess: ({ data }) => {
      changeAppLanguage(data.locale);

      queryClient.resetQueries();

      navigate("/auth/verify-email");
    },
    onError: (error) => {
      notifications.show(error.message, {
        key: "customer-register-error",
        severity: "error",
      });
    },
  });
}
