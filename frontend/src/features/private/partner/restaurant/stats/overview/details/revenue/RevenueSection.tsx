import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import StatsDetailsHeader from "../components/StatsDetailsHeader";
import StatsDetailsLineChart from "../components/StatsDetailsLineChart";

export default function RevenueSection() {
  const { t } = useTranslation();

  return (
    <Box component="section" sx={{ bgcolor: "white", py: 2 }}>
      <StatsDetailsHeader title={t("partner.stats.revenue")} />
      <StatsDetailsLineChart
        linePrimaryColor="#007840"
        lineId="revenue"
        lineLabel={t("partner.stats.revenue")}
      />
    </Box>
  );
}
