import { useEffect } from "react";

import { Container } from "@mui/material";
import MenuMainCards from "@partner/restaurant/menu/MenuMainCards";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerMenuPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.nav.menu")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock title={t("partner.nav.menu")} />
      <MenuMainCards />
    </Container>
  );
}
