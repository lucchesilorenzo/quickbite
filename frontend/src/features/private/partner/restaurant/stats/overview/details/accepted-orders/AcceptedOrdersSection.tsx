import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import StatsDetailsBarChart from "../components/StatsDetailsBarChart";
import StatsDetailsHeader from "../components/StatsDetailsHeader";

export default function AcceptedOrdersSection() {
  const { t } = useTranslation();

  return (
    <Box component="section" sx={{ bgcolor: "white", py: 2 }}>
      <StatsDetailsHeader title={t("partner.dashboard.acceptedOrders")} />
      <StatsDetailsBarChart
        barPrimaryColor="#007840"
        barSecondaryColor="#E0E0E0"
        barId="accepted"
        barLabel={t("partner.dashboard.acceptedOrders")}
      />
    </Box>
  );
}
