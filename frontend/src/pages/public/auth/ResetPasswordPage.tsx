import { useEffect } from "react";

import { Container } from "@mui/material";
import ResetPasswordCard from "@public/auth/reset-password/ResetPasswordCard";
import { useTranslation } from "react-i18next";
import { Navigate, useSearchParams } from "react-router-dom";

export default function ResetPasswordPage() {
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    document.title = `${t("auth.resetPassword")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  if (!searchParams.get("token")) {
    return <Navigate to="/" replace />;
  }

  return (
    <Container component="main" maxWidth="sm" disableGutters>
      <ResetPasswordCard />
    </Container>
  );
}
