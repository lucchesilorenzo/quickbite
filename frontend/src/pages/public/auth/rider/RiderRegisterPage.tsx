import { useEffect } from "react";

import { Box } from "@mui/material";
import HeroBackground from "@rider/auth/register/HeroBackground";
import RegisterWizard from "@rider/auth/register/form/RegisterWizard";
import { useTranslation } from "react-i18next";

export default function RiderRegisterPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("auth.becomeARider")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Box component="main">
      <HeroBackground />
      <RegisterWizard />
    </Box>
  );
}
