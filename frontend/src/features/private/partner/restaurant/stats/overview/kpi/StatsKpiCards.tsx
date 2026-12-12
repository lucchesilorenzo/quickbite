import { Alert, Grid } from "@mui/material";
import { useStats } from "@partner/contexts/StatsProvider";
import { useTranslation } from "react-i18next";

import StatsKpiCard from "./StatsKpiCard";

import { Kpi } from "@/api/backend/models";
import { formatCurrency, formatNumber } from "@/lib/utils/formatting.utils";

export default function StatsKpiCards() {
  const { t } = useTranslation();
  const { kpiSummary, activeKpi, kpiSummaryError } = useStats();

  const cards: { key: Kpi; value: string; title: string; color: string }[] = [
    {
      key: "accepted_orders",
      value: formatNumber(kpiSummary?.accepted_orders ?? 0),
      title: t("partner.dashboard.acceptedOrders"),
      color: "success",
    },
    {
      key: "revenue",
      value: formatCurrency(kpiSummary?.revenue ?? 0),
      title: t("partner.nav.stats"),
      color: "success",
    },
    {
      key: "rejected_orders",
      value: formatNumber(kpiSummary?.rejected_orders ?? 0),
      title: t("partner.dashboard.rejectedOrders"),
      color: "error",
    },
    {
      key: "lost_revenue",
      value: formatCurrency(kpiSummary?.lost_revenue ?? 0),
      title: t("partner.stats.lostRevenue"),
      color: "error",
    },
  ];

  if (kpiSummaryError) {
    return (
      <Alert sx={{ mt: 6, mb: 2 }} severity="error">
        {kpiSummaryError.message}
      </Alert>
    );
  }

  return (
    <Grid container sx={{ mt: 6 }}>
      {cards.map((card, i) => {
        const isActive = activeKpi === card.key;
        const nextCard = cards[i + 1];
        const nextCardActive = nextCard ? activeKpi === nextCard.key : false;

        return (
          <StatsKpiCard
            key={card.key}
            card={card}
            isActive={isActive}
            isLast={i === cards.length - 1}
            shouldHideDivider={isActive || nextCardActive}
          />
        );
      })}
    </Grid>
  );
}
