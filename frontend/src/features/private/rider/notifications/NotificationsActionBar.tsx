import { useState } from "react";

import { Button, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useNotifications } from "../contexts/NotificationsProvider";
import MarkNotificationsAsReadDialog from "./MarkNotificationsAsReadDialog";

export default function NotificationsActionBar() {
  const { t } = useTranslation();
  const { notificationsData } = useNotifications();

  const [
    openMarkNotificationsAsReadDialog,
    setOpenMarkNotificationsAsReadDialog,
  ] = useState(false);

  return (
    <Stack direction="row">
      {notificationsData && notificationsData.unread_count > 0 && (
        <Button
          sx={{ ml: "auto" }}
          onClick={() => setOpenMarkNotificationsAsReadDialog(true)}
        >
          {t("rider.notifications.markAllAsRead")}
        </Button>
      )}

      <MarkNotificationsAsReadDialog
        openMarkNotificationsAsReadDialog={openMarkNotificationsAsReadDialog}
        setOpenMarkNotificationsAsReadDialog={
          setOpenMarkNotificationsAsReadDialog
        }
      />
    </Stack>
  );
}
