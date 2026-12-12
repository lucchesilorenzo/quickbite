import { useEffect } from "react";

import { Container } from "@mui/material";
import StatsProvider from "@partner/contexts/StatsProvider";
import StatsHeader from "@partner/restaurant/stats/header/StatsHeader";
import StatsOverview from "@partner/restaurant/stats/overview/StatsOverview";
import { useTranslation } from "react-i18next";

export default function PartnerStatsPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.nav.stats")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <StatsProvider>
      <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
        <StatsHeader />
        <StatsOverview />
      </Container>
    </StatsProvider>
  );
}
