import CloseIcon from "@mui/icons-material/Close";
import {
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
import { Link } from "react-router-dom";

import { useRestaurant } from "@/contexts/RestaurantProvider";
import { getRestaurantOpeningTime } from "@/lib/utils/restaurants.utils";

type RestaurantClosedDialogProps = {
  openRestaurantClosedDialog: boolean;
  setOpenRestaurantClosedDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function RestaurantClosedDialog({
  openRestaurantClosedDialog,
  setOpenRestaurantClosedDialog,
}: RestaurantClosedDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const openingTime = getRestaurantOpeningTime(restaurantData.data);

  const availabilityTitle = restaurantData.data.force_close
    ? t("restaurant.closedTemporarily", { name: restaurantData.data.name })
    : openingTime
      ? t("restaurant.startsDeliveringAt", {
          name: restaurantData.data.name,
          time: openingTime,
        })
      : t("restaurant.closedForDeliveryTitle", {
          name: restaurantData.data.name,
        });

  const availabilityContent = restaurantData.data.force_close
    ? t("restaurant.temporarilyUnavailable")
    : openingTime
      ? t("restaurant.deliveryFrom", { time: openingTime })
      : t("restaurant.closedForDelivery");

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Dialog
      open={openRestaurantClosedDialog}
      onClose={() => setOpenRestaurantClosedDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
        >
          <DialogTitle sx={{ p: 0, fontWeight: 700, maxWidth: "80%" }}>
            {availabilityTitle}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenRestaurantClosedDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          <Typography sx={{ mb: 2 }}>{availabilityContent}</Typography>
        </DialogContent>

        <DialogActions sx={{ p: 0 }}>
          <Button
            component={Link}
            to="/"
            variant="text"
            size="large"
            color="inherit"
            sx={{
              fontWeight: 700,
              justifyContent: "flex-end",
              borderRadius: 5,
            }}
          >
            {t("restaurant.seeOtherPlaces")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
