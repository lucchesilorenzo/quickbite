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
import { useMarkNotificationsAsRead } from "@rider/hooks/notifications/useMarkNotificationsAsRead";
import { useTranslation } from "react-i18next";

type MarkNotificationsAsReadDialogProps = {
  openMarkNotificationsAsReadDialog: boolean;
  setOpenMarkNotificationsAsReadDialog: React.Dispatch<
    React.SetStateAction<boolean>
  >;
};

export default function MarkNotificationsAsReadDialog({
  openMarkNotificationsAsReadDialog,
  setOpenMarkNotificationsAsReadDialog,
}: MarkNotificationsAsReadDialogProps) {
  const { t } = useTranslation();

  const { mutate: markNotificationsAsRead, isPending: isMarking } =
    useMarkNotificationsAsRead({ setOpenMarkNotificationsAsReadDialog });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleMarkAsRead() {
    markNotificationsAsRead();
  }

  return (
    <Dialog
      open={openMarkNotificationsAsReadDialog}
      onClose={() => setOpenMarkNotificationsAsReadDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("rider.notifications.markAllAsReadDialog")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenMarkNotificationsAsReadDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("rider.notifications.areYouSureMarkAllRead")}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenMarkNotificationsAsReadDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleMarkAsRead}
            disabled={isMarking}
            loading={isMarking}
            loadingIndicator={t("rider.notifications.marking")}
            autoFocus
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
