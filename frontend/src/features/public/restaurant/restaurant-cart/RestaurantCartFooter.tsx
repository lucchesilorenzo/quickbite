import { useState } from "react";

import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import {
  Box,
  Button,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";

import RestaurantCartDeliveryFeeDialog from "./RestaurantCartDeliveryFeeDialog";

import ServiceFeeDialog from "@/components/common/ServiceFeeDialog";
import { useAuth } from "@/contexts/AuthProvider";
import { useMultiCart } from "@/contexts/MultiCartProvider";
import { useOffers } from "@/contexts/OffersProvider";
import { useRestaurant } from "@/contexts/RestaurantProvider";
import { isCustomer } from "@/lib/utils/auth.utils";
import { formatCurrency } from "@/lib/utils/formatting.utils";
import { getBestRestaurantOfferGivenSubtotal } from "@/lib/utils/restaurants.utils";

export default function RestaurantCartFooter() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { restaurantData } = useRestaurant();
  const { offersData } = useOffers();
  const { getCart, cartTotal, isCartUpdating } = useMultiCart();

  const [openDeliveryFeeDialog, setOpenDeliveryFeeDialog] = useState(false);
  const [openServiceFeeDialog, setOpenServiceFeeDialog] = useState(false);

  const subtotal = cartTotal(restaurantData.data.id);

  const isDeliveryFeeFree = restaurantData.data.delivery_fee === 0;

  const bestOffer = getBestRestaurantOfferGivenSubtotal(
    offersData?.data ?? [],
    subtotal,
  );

  const discount = subtotal * Number(bestOffer?.discount_rate || 0);

  const total =
    subtotal +
    restaurantData.data.delivery_fee +
    restaurantData.data.service_fee -
    discount;

  const isCheckoutDisabled =
    !restaurantData.data.is_open || subtotal < restaurantData.data.min_amount;

  const navigate = useNavigate();
  const { pathname } = useLocation();

  async function handleCartCheckout() {
    if (!isCustomer(user)) {
      navigate("/customer/auth/login");
      return;
    }

    localStorage.setItem("last_restaurant_url", pathname);

    const cart = getCart(restaurantData.data.id);
    navigate(`/checkout/${cart.id}`);
  }

  return (
    <Box component="section" sx={{ p: 2, mt: "auto" }}>
      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Typography variant="body2" component="div">
          {t("common.subtotal")}
        </Typography>

        <Typography variant="body2" component="div">
          {formatCurrency(subtotal)}
        </Typography>
      </Stack>

      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Stack direction="row" sx={{ alignItems: "center" }}>
          <Typography variant="body2" component="div">
            {t("common.deliveryFee")}
          </Typography>

          <IconButton
            color="inherit"
            onClick={() => setOpenDeliveryFeeDialog(true)}
            size="small"
            sx={{ "&:hover": { bgcolor: "transparent" } }}
          >
            <InfoOutlineIcon fontSize="inherit" />
          </IconButton>
        </Stack>

        <Typography variant="body2" component="div">
          {!isDeliveryFeeFree
            ? formatCurrency(restaurantData.data.delivery_fee)
            : t("common.free")}
        </Typography>
      </Stack>

      {restaurantData.data.service_fee > 0 && (
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Stack direction="row" sx={{ alignItems: "center" }}>
            <Typography variant="body2" component="div">
              {t("common.serviceFee")}
            </Typography>

            <IconButton
              color="inherit"
              onClick={() => setOpenServiceFeeDialog(true)}
              size="small"
              sx={{ "&:hover": { bgcolor: "transparent" } }}
            >
              <InfoOutlineIcon fontSize="inherit" />
            </IconButton>
          </Stack>

          <Typography variant="body2" component="div">
            {formatCurrency(restaurantData.data.service_fee)}
          </Typography>
        </Stack>
      )}

      {bestOffer && (
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Typography variant="body2" component="div">
            {t("cart.percentOff", {
              percent: Number(bestOffer.discount_rate) * 100,
            })}
          </Typography>

          <Typography variant="body2" component="div">
            -{formatCurrency(discount)}
          </Typography>
        </Stack>
      )}

      <Divider sx={{ my: 1 }} />

      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Typography variant="body2" component="div" sx={{ fontWeight: 700 }}>
          {t("common.total")}
        </Typography>

        <Typography variant="body2" component="div" sx={{ fontWeight: 700 }}>
          {formatCurrency(total)}
        </Typography>
      </Stack>

      <Box sx={{ mt: 2 }}>
        <Button
          onClick={handleCartCheckout}
          variant="contained"
          size="large"
          fullWidth
          sx={{ fontWeight: 700 }}
          disabled={isCheckoutDisabled || isCartUpdating}
        >
          {t("cart.checkoutWithTotal", { total: formatCurrency(total) })}
        </Button>
      </Box>

      <ServiceFeeDialog
        openServiceFeeDialog={openServiceFeeDialog}
        setOpenServiceFeeDialog={setOpenServiceFeeDialog}
      />

      <RestaurantCartDeliveryFeeDialog
        openDeliveryFeeDialog={openDeliveryFeeDialog}
        setOpenDeliveryFeeDialog={setOpenDeliveryFeeDialog}
      />
    </Box>
  );
}
