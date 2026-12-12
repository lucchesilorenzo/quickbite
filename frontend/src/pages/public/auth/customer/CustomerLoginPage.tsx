import { useEffect } from "react";

import LoginFormCardDesktop from "@customer/auth/login/LoginFormCardDesktop";
import LoginFormCardMobile from "@customer/auth/login/mobile/LoginFormCardMobile";
import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function CustomerLoginPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("auth.login")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="sm" disableGutters>
      <LoginFormCardDesktop />
      <LoginFormCardMobile />
    </Container>
  );
}
