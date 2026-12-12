import { useEffect } from "react";

import { Container } from "@mui/material";
import OffersContainer from "@partner/restaurant/offers/OffersContainer";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerOffersPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.nav.offers")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock
        title={t("partner.nav.offers")}
        description={t("partner.offers.pageDescription")}
      />
      <OffersContainer />
    </Container>
  );
}
