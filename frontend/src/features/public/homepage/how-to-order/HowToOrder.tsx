import { Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import OrderSteps from "./OrderSteps";

import SectionHeader from "@/components/common/SectionHeader";

export default function HowToOrder() {
  const { t } = useTranslation();

  return (
    <Stack
      component="section"
      spacing={6}
      sx={{ py: 10, justifyContent: "center", alignItems: "center" }}
    >
      <SectionHeader
        title={t("homepage.howToOrder")}
        subtitle={t("homepage.howToOrderSubtitle")}
      />
      <OrderSteps />
    </Stack>
  );
}
