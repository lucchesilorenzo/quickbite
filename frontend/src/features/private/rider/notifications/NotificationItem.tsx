import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import { Alert, AlertTitle, Stack, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import { formatDistanceToNow } from "date-fns";
import { useTranslation } from "react-i18next";

import { NotificationResource } from "@/api/backend/models";
import { getDateLocale } from "@/lib/utils/formatting.utils";

type NotificationItemProps = {
  notification: NotificationResource;
};

export default function NotificationItem({
  notification,
}: NotificationItemProps) {
  useTranslation();

  return (
    <Alert
      variant="outlined"
      severity="info"
      icon={<NotificationsActiveIcon color="action" />}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        bgcolor: notification.read_at ? "background.paper" : grey[200],
        color: "inherit",
      }}
    >
      <AlertTitle sx={{ fontWeight: 600 }}>
        {notification.data.title}
      </AlertTitle>

      <Stack spacing={1}>
        <Typography variant="body2">{notification.data.description}</Typography>

        <Typography variant="body2">
          {notification.created_at &&
            formatDistanceToNow(notification.created_at, {
              addSuffix: true,
              locale: getDateLocale(),
            })}
        </Typography>
      </Stack>
    </Alert>
  );
}
