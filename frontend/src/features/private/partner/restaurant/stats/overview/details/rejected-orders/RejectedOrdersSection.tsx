import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import StatsDetailsBarChart from "../components/StatsDetailsBarChart";
import StatsDetailsHeader from "../components/StatsDetailsHeader";

export default function RejectedOrdersSection() {
  const { t } = useTranslation();

  return (
    <Box component="section" sx={{ bgcolor: "white", py: 2 }}>
      <StatsDetailsHeader title={t("partner.dashboard.rejectedOrders")} />
      <StatsDetailsBarChart
        barPrimaryColor="#D32F2F"
        barSecondaryColor="#E0E0E0"
        barId="rejected"
        barLabel={t("partner.dashboard.rejectedOrders")}
      />
    </Box>
  );
}
