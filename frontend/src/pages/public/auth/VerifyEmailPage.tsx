import { useEffect } from "react";

import { Container } from "@mui/material";
import VerifyEmailCard from "@public/auth/verify-email/VerifyEmailCard";
import { useTranslation } from "react-i18next";

export default function VerifyEmailPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("auth.verifyEmail")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="sm" disableGutters>
      <VerifyEmailCard />
    </Container>
  );
}
