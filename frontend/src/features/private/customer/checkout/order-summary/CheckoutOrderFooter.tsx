import { useState } from "react";

import CheckoutStripePaymentDialog from "@customer/checkout/order-summary/CheckoutStripePaymentDialog";
import { useCheckout } from "@customer/contexts/CheckoutProvider";
import { useDeleteCart } from "@customer/hooks/carts/useDeleteCart";
import { useCreateOrder } from "@customer/hooks/orders/useCreateOrder";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import {
  Alert,
  Box,
  Button,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useNotifications } from "@toolpad/core/useNotifications";
import { Trans, useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";

import DeliveryFeeDialog from "./DeliveryFeeDialog";

import { CreateOrderRequest } from "@/api/backend/models";
import ServiceFeeDialog from "@/components/common/ServiceFeeDialog";
import { useMultiCart } from "@/contexts/MultiCartProvider";
import { formatCurrency } from "@/lib/utils/formatting.utils";
import { getBestRestaurantOfferGivenSubtotal } from "@/lib/utils/restaurants.utils";

export default function CheckoutOrderFooter() {
  const { t } = useTranslation();
  const { cartData, checkoutData, restaurantId, offersData, offersError } =
    useCheckout();

  const { mutateAsync: createOrder, isPending: isCreating } = useCreateOrder();
  const { mutateAsync: deleteCart, isPending: isDeleting } = useDeleteCart({
    cartId: cartData.data.id,
  });
  const { emptyCart } = useMultiCart();
  const { emptyCheckoutData } = useCheckout();

  const [openDeliveryFeeDialog, setOpenDeliveryFeeDialog] = useState(false);
  const [openServiceFeeDialog, setOpenServiceFeeDialog] = useState(false);
  const [cardPayment, setCardPayment] = useState<{
    clientSecret: string;
    orderId: string;
  } | null>(null);

  const notifications = useNotifications();
  const navigate = useNavigate();

  const bestOffer = getBestRestaurantOfferGivenSubtotal(
    offersData?.data ?? [],
    cartData.data.cart_total,
  );

  const isDeliveryFeeFree = cartData.data.restaurant.delivery_fee === 0;

  const discount =
    cartData.data.cart_total * Number(bestOffer?.discount_rate || 0);

  const total =
    cartData.data.cart_total +
    cartData.data.restaurant.delivery_fee +
    cartData.data.restaurant.service_fee -
    discount;

  if (offersError) {
    return <Alert severity="error">{offersError.message}</Alert>;
  }

  async function handleOrderCheckout() {
    const restaurantCheckoutData = checkoutData[restaurantId];

    const isPersonalInfoValid =
      restaurantCheckoutData.personal_info &&
      restaurantCheckoutData.personal_info.first_name.trim() &&
      restaurantCheckoutData.personal_info.last_name.trim() &&
      restaurantCheckoutData.personal_info.phone_number.trim();

    const isAddressValid =
      restaurantCheckoutData.address_info &&
      restaurantCheckoutData.address_info.street_address.trim() &&
      restaurantCheckoutData.address_info.building_number.trim() &&
      restaurantCheckoutData.address_info.postcode.trim() &&
      restaurantCheckoutData.address_info.city.trim() &&
      restaurantCheckoutData.address_info.state.trim();

    if (
      !isPersonalInfoValid ||
      !isAddressValid ||
      !restaurantCheckoutData.delivery_time ||
      !restaurantCheckoutData.payment_method
    ) {
      notifications.show(t("common.missingRequiredFields"), {
        key: "checkout-error",
        severity: "error",
      });

      return;
    }

    const order = {
      ...restaurantCheckoutData.personal_info,
      ...restaurantCheckoutData.address_info,
      payment_method: restaurantCheckoutData.payment_method,
      delivery_time:
        restaurantCheckoutData.delivery_time.type === "asap"
          ? restaurantCheckoutData.delivery_time.type
          : restaurantCheckoutData.delivery_time.value,
      notes: restaurantCheckoutData.notes,
      restaurant_id: cartData.data.restaurant.id,
      order_items: cartData.data.items.map((i) => ({
        menu_item_id: i.id,
        name: i.name,
        quantity: i.quantity,
        item_total: i.item_total,
      })),
      subtotal: cartData.data.cart_total,
      delivery_fee: cartData.data.restaurant.delivery_fee,
      service_fee: cartData.data.restaurant.service_fee,
      discount_rate: Number(bestOffer?.discount_rate || 0),
      discount,
      total,
    } satisfies CreateOrderRequest;

    const response = await createOrder(order);

    if (response.stripe_client_secret) {
      setCardPayment({
        clientSecret: response.stripe_client_secret,
        orderId: response.data.id,
      });
      return;
    }

    await deleteCart();
    emptyCart(restaurantId);
    emptyCheckoutData(restaurantId);

    navigate(`/checkout/${response.data.id}/success`, { replace: true });
  }

  async function handleCardPaymentSuccess() {
    if (!cardPayment) return;

    await deleteCart();
    emptyCart(restaurantId);
    emptyCheckoutData(restaurantId);
    setCardPayment(null);

    navigate(`/checkout/${cardPayment.orderId}/success`, { replace: true });
  }

  function handleCardPaymentDialogClose() {
    setCardPayment(null);
  }

  return (
    <Box>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {t("common.subtotal")}
        </Typography>

        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {formatCurrency(cartData.data.cart_total)}
        </Typography>
      </Stack>

      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Stack direction="row" sx={{ alignItems: "center" }}>
          <Typography variant="body2">{t("common.deliveryFee")}</Typography>

          <IconButton
            color="inherit"
            size="small"
            sx={{ "&:hover": { bgcolor: "transparent" } }}
            onClick={() => setOpenDeliveryFeeDialog(true)}
          >
            <InfoOutlineIcon fontSize="inherit" color="inherit" />
          </IconButton>
        </Stack>

        <Typography variant="body2">
          {!isDeliveryFeeFree
            ? formatCurrency(cartData.data.restaurant.delivery_fee)
            : t("common.free")}
        </Typography>
      </Stack>

      {cartData.data.restaurant.service_fee > 0 && (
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
              size="small"
              sx={{ "&:hover": { bgcolor: "transparent" } }}
              onClick={() => setOpenServiceFeeDialog(true)}
            >
              <InfoOutlineIcon fontSize="inherit" />
            </IconButton>
          </Stack>

          <Typography variant="body2" component="div">
            {formatCurrency(cartData.data.restaurant.service_fee)}
          </Typography>
        </Stack>
      )}

      {bestOffer && (
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Typography variant="body2" component="div">
            {t("customer.checkout.percentOff", {
              percent: Number(bestOffer.discount_rate) * 100,
            })}
          </Typography>

          <Typography variant="body2" component="div">
            -{formatCurrency(discount)}
          </Typography>
        </Stack>
      )}

      <Divider sx={{ my: 2 }} />

      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {t("common.total")}
        </Typography>

        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {formatCurrency(total)}
        </Typography>
      </Stack>

      <Box sx={{ mt: 2 }}>
        <Button
          variant="contained"
          size="large"
          fullWidth
          loading={isCreating || isDeleting}
          loadingIndicator={t("common.placingOrder")}
          onClick={handleOrderCheckout}
        >
          {t("common.orderAndPay")}
        </Button>

        {cardPayment && (
          <CheckoutStripePaymentDialog
            open
            clientSecret={cardPayment.clientSecret}
            orderId={cardPayment.orderId}
            handleCardPaymentSuccess={handleCardPaymentSuccess}
            handleCardPaymentDialogClose={handleCardPaymentDialogClose}
          />
        )}

        <Typography
          variant="body2"
          color="textSecondary"
          sx={{ mt: 2, textAlign: "justify" }}
        >
          <Trans
            i18nKey="customer.checkout.legalNotice"
            values={{
              button: t("common.orderAndPay"),
              privacy: t("common.privacyPolicy"),
              terms: t("common.termsOfUse"),
            }}
            components={{
              privacy: (
                <Typography
                  component={Link}
                  to="/privacy-policy"
                  variant="body2"
                  color="textPrimary"
                  sx={{
                    cursor: "pointer",
                    textDecoration: "underline",
                    "&:hover": { textDecoration: "none" },
                  }}
                />
              ),
              terms: (
                <Typography
                  component={Link}
                  to="/terms-and-conditions"
                  variant="body2"
                  color="textPrimary"
                  sx={{
                    cursor: "pointer",
                    textDecoration: "underline",
                    "&:hover": { textDecoration: "none" },
                  }}
                />
              ),
            }}
          />
        </Typography>
      </Box>

      <DeliveryFeeDialog
        openDeliveryFeeDialog={openDeliveryFeeDialog}
        setOpenDeliveryFeeDialog={setOpenDeliveryFeeDialog}
      />

      <ServiceFeeDialog
        openServiceFeeDialog={openServiceFeeDialog}
        setOpenServiceFeeDialog={setOpenServiceFeeDialog}
      />
    </Box>
  );
}
