import { useMutation } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core/useNotifications";

import { getPrivateMe } from "@/api/backend/endpoints";
import {
  UpdateLocale200,
  UpdateLocale500,
  UpdateLocaleRequest,
} from "@/api/backend/models";
import api from "@/lib/api-client";
import { ApiError } from "@/lib/api-error";

export function useUpdateLocale() {
  const notifications = useNotifications();

  return useMutation<
    UpdateLocale200,
    ApiError<UpdateLocale500>,
    UpdateLocaleRequest
  >({
    mutationFn: async (data) => {
      const response = await getPrivateMe(api).updateLocale(data);

      return response.data;
    },
    onError: (error) => {
      notifications.show(error.message, {
        key: "update-locale-error",
        severity: "error",
      });
    },
  });
}
