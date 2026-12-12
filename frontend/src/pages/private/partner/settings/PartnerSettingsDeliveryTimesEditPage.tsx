import { useEffect } from "react";

import { Container } from "@mui/material";
import DeliveryTimesEditTabs from "@partner/restaurant/settings/delivery-times/edit/DeliveryTimesEditTabs";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerSettingsDeliveryTimesEditPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.settings.editDeliveryTimes")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock
        title={t("partner.settings.editDeliveryTimes")}
        description={t("partner.settings.editDeliveryTimesDescription")}
        backButton
      />
      <DeliveryTimesEditTabs />
    </Container>
  );
}
