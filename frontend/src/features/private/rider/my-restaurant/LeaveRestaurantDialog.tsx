import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import { useLeaveRestaurant } from "../hooks/restaurant/useLeaveRestaurant";

type LeaveRestaurantDialogProps = {
  openLeaveRestaurantDialog: boolean;
  setOpenLeaveRestaurantDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function LeaveRestaurantDialog({
  openLeaveRestaurantDialog,
  setOpenLeaveRestaurantDialog,
}: LeaveRestaurantDialogProps) {
  const { t } = useTranslation();
  const { mutate: leaveRestaurant, isPending: isLeaving } =
    useLeaveRestaurant();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleLeaveRestaurant() {
    leaveRestaurant();
  }

  return (
    <Dialog
      open={openLeaveRestaurantDialog}
      onClose={() => setOpenLeaveRestaurantDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("rider.myRestaurant.leaveRestaurant")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenLeaveRestaurantDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          <Typography variant="body1">
            {t("rider.myRestaurant.leaveDescription")}
          </Typography>

          <Box sx={{ mt: 2 }}>
            <Typography variant="body1">
              {t("rider.myRestaurant.confirmSure")}{" "}
              <Typography
                component="span"
                variant="body1"
                sx={{ fontWeight: 700 }}
              >
                {t("common.confirm")}
              </Typography>
              .
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenLeaveRestaurantDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleLeaveRestaurant}
            disabled={isLeaving}
            loading={isLeaving}
            loadingIndicator={t("rider.myRestaurant.leaving")}
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
