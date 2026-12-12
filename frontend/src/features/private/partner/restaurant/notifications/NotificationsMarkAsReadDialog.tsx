import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useMarkNotificationsAsRead } from "@partner/hooks/notifications/useMarkNotificationsAsRead";
import { useTranslation } from "react-i18next";

type NotificationsMarkAsReadDialogProps = {
  openMarkUserNotificationsAsRead: boolean;
  setOpenMarkUserNotificationsAsRead: React.Dispatch<
    React.SetStateAction<boolean>
  >;
};

export default function NotificationsMarkAsReadDialog({
  openMarkUserNotificationsAsRead,
  setOpenMarkUserNotificationsAsRead,
}: NotificationsMarkAsReadDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: markUserNotificationsAsRead, isPending: isMarking } =
    useMarkNotificationsAsRead({
      restaurantId: restaurantData.data.id,
      setOpenMarkUserNotificationsAsRead,
    });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleMarkAsRead() {
    markUserNotificationsAsRead();
  }

  return (
    <Dialog
      open={openMarkUserNotificationsAsRead}
      onClose={() => setOpenMarkUserNotificationsAsRead(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.notifications.markAllAsReadDialog")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenMarkUserNotificationsAsRead(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("partner.notifications.areYouSureMarkAllRead")}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenMarkUserNotificationsAsRead(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleMarkAsRead}
            disabled={isMarking}
            loading={isMarking}
            loadingIndicator={t("partner.notifications.marking")}
            autoFocus
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
