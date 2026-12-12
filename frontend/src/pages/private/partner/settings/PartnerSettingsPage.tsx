import { useEffect } from "react";

import { Container } from "@mui/material";
import SettingsMainCards from "@partner/restaurant/settings/SettingsMainCards";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerSettingsPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.nav.settings")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock title={t("partner.nav.settings")} />
      <SettingsMainCards />
    </Container>
  );
}
