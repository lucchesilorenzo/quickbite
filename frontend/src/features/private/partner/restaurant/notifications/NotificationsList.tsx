import { Box, Stack, Typography } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useTranslation } from "react-i18next";

import NotificationItem from "./NotificationItem";

import CustomPagination from "@/components/common/CustomPagination";

export default function NotificationsList() {
  const { t } = useTranslation();
  const { notificationsData, page, setPage } = useRestaurant();

  const notifications = notificationsData?.data ?? [];

  return (
    <Stack spacing={2} sx={{ my: 3 }}>
      {!notifications.length ? (
        <Typography variant="body1" sx={{ textAlign: "center" }}>
          {t("partner.notifications.noNotificationsYet")}
        </Typography>
      ) : (
        <Stack spacing={2}>
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))}

          <Box sx={{ alignSelf: "center" }}>
            <CustomPagination
              page={page}
              totalPages={notificationsData?.meta.last_page ?? 1}
              setPage={setPage}
            />
          </Box>
        </Stack>
      )}
    </Stack>
  );
}
