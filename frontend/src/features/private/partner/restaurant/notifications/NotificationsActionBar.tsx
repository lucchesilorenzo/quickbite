import { useState } from "react";

import { Button, Stack } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useTranslation } from "react-i18next";

import NotificationsMarkAsReadDialog from "./NotificationsMarkAsReadDialog";

export default function NotificationsActionBar() {
  const { t } = useTranslation();
  const { notificationsData } = useRestaurant();

  const [openMarkUserNotificationsAsRead, setOpenMarkUserNotificationsAsRead] =
    useState(false);

  return (
    <Stack direction="row">
      {notificationsData && notificationsData.unread_count > 0 && (
        <Button
          sx={{ ml: "auto" }}
          onClick={() => setOpenMarkUserNotificationsAsRead(true)}
        >
          {t("partner.notifications.markAllAsRead")}
        </Button>
      )}

      <NotificationsMarkAsReadDialog
        openMarkUserNotificationsAsRead={openMarkUserNotificationsAsRead}
        setOpenMarkUserNotificationsAsRead={setOpenMarkUserNotificationsAsRead}
      />
    </Stack>
  );
}
