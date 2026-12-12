import { Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import WhyChooseUsFeatures from "./WhyChooseUsFeatures";

import SectionHeader from "@/components/common/SectionHeader";

export default function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <Stack
      component="section"
      spacing={6}
      sx={{ py: 10, justifyContent: "center", alignItems: "center" }}
    >
      <SectionHeader
        title="QuickBite"
        subtitle={t("homepage.whyChooseUsSubtitle")}
      />
      <WhyChooseUsFeatures />
    </Stack>
  );
}
