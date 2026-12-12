import { useEffect } from "react";

import { Container } from "@mui/material";
import DeliveryTimesTabs from "@partner/restaurant/settings/delivery-times/DeliveryTimesTabs";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerSettingsDeliveryTimesPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.settings.deliveryTimes")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 4 }}>
      <HeadingBlock
        title={t("partner.settings.deliveryTimes")}
        description={t("partner.settings.deliveryTimesPageDescription")}
        backButton
      />
      <DeliveryTimesTabs />
    </Container>
  );
}
