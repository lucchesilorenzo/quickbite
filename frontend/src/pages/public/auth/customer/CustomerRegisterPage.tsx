import { useEffect } from "react";

import RegisterFormCardDesktop from "@customer/auth/register/RegisterFormCardDesktop";
import RegisterFormCardMobile from "@customer/auth/register/mobile/RegisterFormCardMobile";
import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function CustomerRegisterPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("auth.createAccount")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="sm" disableGutters>
      <RegisterFormCardDesktop />
      <RegisterFormCardMobile />
    </Container>
  );
}
