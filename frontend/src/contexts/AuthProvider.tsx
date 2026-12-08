import { createContext, useContext, useEffect } from "react";

import { useNavigate, useSearchParams } from "react-router-dom";

import { UserResource } from "@/api/backend/models";
import FullPageSpinner from "@/components/common/FullPageSpinner";
import { useGetCurrentAuthenticatedUser } from "@/features/private/shared/hooks/me/useGetCurrentAuthenticatedUser";

type AuthProviderProps = {
  children: React.ReactNode;
};

type AuthContext = {
  user?: UserResource | null;
};

const AuthContext = createContext<AuthContext | null>(null);

export default function AuthProvider({ children }: AuthProviderProps) {
  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  useEffect(() => {
    const accessToken =
      !localStorage.getItem("access_token") && searchParams.get("access_token");
    const refreshToken =
      !localStorage.getItem("refresh_token") &&
      searchParams.get("refresh_token");

    if (accessToken && refreshToken) {
      localStorage.setItem("access_token", accessToken);
      localStorage.setItem("refresh_token", refreshToken);

      navigate("/");
    }
  }, [searchParams, navigate]);

  const {
    data: user,
    isLoading: isLoadingUser,
    isError,
  } = useGetCurrentAuthenticatedUser();

  if (isLoadingUser) {
    return <FullPageSpinner />;
  }

  const authenticatedUser =
    localStorage.getItem("access_token") &&
    localStorage.getItem("refresh_token") &&
    !isError
      ? user?.data
      : null;

  return (
    <AuthContext.Provider value={{ user: authenticatedUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within a AuthProvider.");
  }

  return context;
}
