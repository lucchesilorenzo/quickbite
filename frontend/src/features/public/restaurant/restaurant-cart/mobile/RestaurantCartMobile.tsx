import { useState } from "react";

import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import { Badge, Button, Paper } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import RestaurantCartDialogMobile from "./RestaurantCartDialogMobile";

import { useMultiCart } from "@/contexts/MultiCartProvider";
import { useOffers } from "@/contexts/OffersProvider";
import { useRestaurant } from "@/contexts/RestaurantProvider";
import { formatCurrency } from "@/lib/utils/formatting.utils";
import { getBestRestaurantOfferGivenSubtotal } from "@/lib/utils/restaurants.utils";

export default function RestaurantCartMobile() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();
  const { offersData } = useOffers();
  const { cartTotal, totalItems } = useMultiCart();

  const [openRestaurantCartDialogMobile, setOpenRestaurantCartDialogMobile] =
    useState(false);

  const subtotal = cartTotal(restaurantData.data.id);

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

  return (
    <>
      <Paper
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          p: 2,
          zIndex: 1300,
        }}
      >
        <Button
          variant="contained"
          size="large"
          fullWidth
          sx={{ fontWeight: 700, fontSize: 16, p: 1.5 }}
          onClick={() => setOpenRestaurantCartDialogMobile(true)}
        >
          <Badge
            badgeContent={totalItems(restaurantData.data.id)}
            anchorOrigin={{ vertical: "top", horizontal: "left" }}
            max={20}
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor: grey[900],
                color: "#fff",
              },
            }}
          >
            <ShoppingBasketOutlinedIcon sx={{ mr: 1 }} />
          </Badge>
          {t("restaurant.cartWithTotal", { total: formatCurrency(total) })}
        </Button>
      </Paper>

      <RestaurantCartDialogMobile
        openRestaurantCartDialogMobile={openRestaurantCartDialogMobile}
        setOpenRestaurantCartDialogMobile={setOpenRestaurantCartDialogMobile}
      />
    </>
  );
}
