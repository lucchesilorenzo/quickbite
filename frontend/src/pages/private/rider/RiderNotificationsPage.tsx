import { useEffect } from "react";

import { Container } from "@mui/material";
import { useNotifications } from "@rider/contexts/NotificationsProvider";
import NotificationsActionBar from "@rider/notifications/NotificationsActionBar";
import NotificationsList from "@rider/notifications/NotificationsList";
import { useTranslation } from "react-i18next";

import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import HeadingBlock from "@/components/common/HeadingBlock";

export default function RiderNotificationsPage() {
  const { t, i18n } = useTranslation();
  const { notificationsError } = useNotifications();

  useEffect(() => {
    document.title = `${t("rider.profile.notifications")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock
        title={t("rider.profile.notifications")}
        description={t("rider.notifications.pageDescription")}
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
