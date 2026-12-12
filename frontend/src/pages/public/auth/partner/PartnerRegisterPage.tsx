import { useEffect } from "react";

import { Box } from "@mui/material";
import RegisterFormCard from "@partner/auth/register/hero/RegisterFormCard";
import RegisterHero from "@partner/auth/register/hero/RegisterHero";
import RegisterHeroMobile from "@partner/auth/register/hero/mobile/RegisterHeroMobile";
import { useTranslation } from "react-i18next";

export default function PartnerRegisterPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("auth.becomeAPartner")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <>
      <Box component="main" sx={{ display: { xs: "none", lg: "block" } }}>
        <RegisterHero />
      </Box>

      <Box component="main" sx={{ display: { xs: "block", lg: "none" } }}>
        <RegisterHeroMobile />
        <RegisterFormCard />
      </Box>
    </>
  );
}
