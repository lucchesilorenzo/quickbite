import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import StatsDetailsHeader from "../components/StatsDetailsHeader";
import StatsDetailsLineChart from "../components/StatsDetailsLineChart";

export default function LostRevenueSection() {
  const { t } = useTranslation();

  return (
    <Box component="section" sx={{ bgcolor: "white", py: 2 }}>
      <StatsDetailsHeader title={t("partner.stats.lostRevenue")} />
      <StatsDetailsLineChart
        linePrimaryColor="#D32F2F"
        lineId="lost_revenue"
        lineLabel={t("partner.stats.lostRevenue")}
      />
    </Box>
  );
}
