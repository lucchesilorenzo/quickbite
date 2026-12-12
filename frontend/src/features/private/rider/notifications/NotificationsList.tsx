import { Box, Skeleton, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useNotifications } from "../contexts/NotificationsProvider";
import NotificationItem from "./NotificationItem";

import CustomPagination from "@/components/common/CustomPagination";

export default function NotificationsList() {
  const { t } = useTranslation();
  const { notificationsData, isLoadingNotifications, page, setPage } =
    useNotifications();

  if (isLoadingNotifications) {
    return (
      <Stack
        aria-busy="true"
        aria-label={t("common.loading")}
        spacing={2}
        sx={{ my: 3 }}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton
            key={index}
            variant="rectangular"
            animation="wave"
            height={100}
          />
        ))}
      </Stack>
    );
  }

  return (
    <Stack spacing={2} sx={{ my: 3 }}>
      {!notificationsData?.data.length ? (
        <Typography variant="body1" sx={{ textAlign: "center" }}>
          {t("rider.notifications.noNotificationsYet")}
        </Typography>
      ) : (
        <Stack spacing={2}>
          {notificationsData.data.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))}

          <Box sx={{ alignSelf: "center" }}>
            <CustomPagination
              page={page}
              totalPages={notificationsData.meta.last_page}
              setPage={setPage}
            />
          </Box>
        </Stack>
      )}
    </Stack>
  );
}
