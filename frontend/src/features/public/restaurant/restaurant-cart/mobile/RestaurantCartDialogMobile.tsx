import CloseIcon from "@mui/icons-material/Close";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import RestaurantCartFooter from "../RestaurantCartFooter";
import RestaurantCartList from "../RestaurantCartList";
import RestaurantCartMOVNotReachedAlert from "../components/RestaurantCartMOVNotReachedAlert";
import RestaurantCartShippingInfo from "../components/RestaurantCartShippingInfo";
import RestaurantCartSpinner from "../components/RestaurantCartSpinner";

import { useMultiCart } from "@/contexts/MultiCartProvider";
import { useRestaurant } from "@/contexts/RestaurantProvider";

type RestaurantCartDialogMobileProps = {
  openRestaurantCartDialogMobile: boolean;
  setOpenRestaurantCartDialogMobile: React.Dispatch<
    React.SetStateAction<boolean>
  >;
};

export default function RestaurantCartDialogMobile({
  openRestaurantCartDialogMobile,
  setOpenRestaurantCartDialogMobile,
}: RestaurantCartDialogMobileProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();
  const { cartTotal, isEmpty, isCartUpdating } = useMultiCart();

  const subtotal = cartTotal(restaurantData.data.id);
  const amountToReachMOV = restaurantData.data.min_amount - subtotal;
  const showMOVNotReachedAlert =
    restaurantData.data.min_amount > 0 &&
    amountToReachMOV > 0 &&
    !isEmpty(restaurantData.data.id);

  return (
    <Dialog
      open={openRestaurantCartDialogMobile}
      onClose={() => setOpenRestaurantCartDialogMobile(false)}
      fullScreen
      disableRestoreFocus
    >
      {isCartUpdating && <RestaurantCartSpinner />}

      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("common.cart")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenRestaurantCartDialogMobile(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          <RestaurantCartShippingInfo />
          {showMOVNotReachedAlert && (
            <RestaurantCartMOVNotReachedAlert
              amountToReachMOV={amountToReachMOV}
            />
          )}
          <RestaurantCartList />
          <RestaurantCartFooter />
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
