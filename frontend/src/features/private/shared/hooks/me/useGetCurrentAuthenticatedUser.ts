import { useQuery } from "@tanstack/react-query";

import { getPrivateMe } from "@/api/backend/endpoints";
import {
  GetAuthenticatedUser200,
  GetAuthenticatedUser500,
} from "@/api/backend/models";
import api from "@/lib/api-client";
import { ApiError } from "@/lib/api-error";

export function useGetCurrentAuthenticatedUser() {
  return useQuery<GetAuthenticatedUser200, ApiError<GetAuthenticatedUser500>>({
    queryKey: ["auth"],
    queryFn: async () => {
      const response = await getPrivateMe(api).getAuthenticatedUser();

      return response.data;
    },
    retry: false,
    refetchOnWindowFocus: false,
    enabled:
      !!localStorage.getItem("access_token") &&
      !!localStorage.getItem("refresh_token"),
  });
}
