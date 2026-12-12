import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import { useRestaurant } from "@/contexts/RestaurantProvider";
import { formatCurrency } from "@/lib/utils/formatting.utils";

type RestaurantCartDeliveryFeeDialogProps = {
  openDeliveryFeeDialog: boolean;
  setOpenDeliveryFeeDialog: (openDeliveryFeeDialog: boolean) => void;
};

export default function RestaurantCartDeliveryFeeDialog({
  openDeliveryFeeDialog,
  setOpenDeliveryFeeDialog,
}: RestaurantCartDeliveryFeeDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));
  const isDeliveryFeeFree = restaurantData.data.delivery_fee === 0;

  return (
    <Dialog
      open={openDeliveryFeeDialog}
      onClose={() => setOpenDeliveryFeeDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("common.deliveryFee")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeliveryFeeDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          <Typography sx={{ mb: 2 }}>
            {t("checkout.deliveryFeeDescription")}
          </Typography>

          <Box sx={{ bgcolor: grey[100], p: 2, borderRadius: 3 }}>
            <Stack
              direction="row"
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <Typography variant="body2">{t("common.deliveryFee")}</Typography>

              <Typography variant="body2">
                {!isDeliveryFeeFree
                  ? formatCurrency(restaurantData.data.delivery_fee)
                  : t("common.free")}
              </Typography>
            </Stack>
          </Box>
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
