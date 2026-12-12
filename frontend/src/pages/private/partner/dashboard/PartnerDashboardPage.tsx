import { useEffect } from "react";

import PartnerRestaurantReviewsProvider from "@partner/contexts/ReviewsProvider";
import DashboardLayout from "@partner/restaurant/dashboard/layouts/DashboardLayout";
import { useTranslation } from "react-i18next";

export default function PartnerDashboardPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.nav.dashboard")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <PartnerRestaurantReviewsProvider>
      <DashboardLayout />
    </PartnerRestaurantReviewsProvider>
  );
}
