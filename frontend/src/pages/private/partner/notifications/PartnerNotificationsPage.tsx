import { useEffect } from "react";

import { Container } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import NotificationsActionBar from "@partner/restaurant/notifications/NotificationsActionBar";
import NotificationsList from "@partner/restaurant/notifications/NotificationsList";
import { useTranslation } from "react-i18next";

import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerNotificationsPage() {
  const { t, i18n } = useTranslation();
  const { notificationsError } = useRestaurant();

  useEffect(() => {
    document.title = `${t("partner.profile.notifications")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock
        title={t("partner.profile.notifications")}
        description={t("partner.notifications.pageDescription")}
      />

      {notificationsError ? (
        <FullPageErrorMessage message={notificationsError.message} />
      ) : (
        <>
          <NotificationsActionBar />
          <NotificationsList />
        </>
      )}
    </Container>
  );
}
