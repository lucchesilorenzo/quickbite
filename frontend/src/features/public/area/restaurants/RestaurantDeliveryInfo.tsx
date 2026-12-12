import DeliveryDiningIcon from "@mui/icons-material/DeliveryDining";
import ScheduleIcon from "@mui/icons-material/Schedule";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { Stack, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import { RestaurantResource } from "@/api/backend/models";
import { formatCurrency } from "@/lib/utils/formatting.utils";

type RestaurantDeliveryInfoProps = {
  restaurant: RestaurantResource;
};

export default function RestaurantDeliveryInfo({
  restaurant,
}: RestaurantDeliveryInfoProps) {
  const { t } = useTranslation();

  const hasFreeDelivery = restaurant.delivery_fee === 0;
  const hasSameDeliveryTime =
    restaurant.min_delivery_time === restaurant.max_delivery_time;
  const deliveryTime = hasSameDeliveryTime
    ? `${restaurant.min_delivery_time} ${t("common.minutesShort")}`
    : `${restaurant.min_delivery_time}-${restaurant.max_delivery_time} ${t("common.minutesShort")}`;

  return (
    <>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <ScheduleIcon fontSize="small" color="primary" />

          <Typography variant="body2" component="span" color="textPrimary">
            {deliveryTime}
          </Typography>
        </Stack>

        <Typography variant="body2" component="span" color="textSecondary">
          &bull;
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          sx={{
            bgcolor: hasFreeDelivery ? grey[100] : "",
            p: 0.5,
            borderRadius: 1,
          }}
        >
          <DeliveryDiningIcon fontSize="small" color="primary" />

          <Typography variant="body2" component="span" color="textPrimary">
            {restaurant.delivery_fee > 0
              ? `${formatCurrency(restaurant.delivery_fee)} ${t(
                  "restaurant.delivery",
                )}`
              : t("restaurant.freeDelivery")}
          </Typography>
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          sx={{ display: { xs: "none", sm: "flex" } }}
        >
          <Typography variant="body2" component="span" color="textSecondary">
            &bull;
          </Typography>

          <ShoppingBagIcon fontSize="small" color="primary" />

          <Typography variant="body2" component="span" color="textPrimary">
            {restaurant.min_amount > 0
              ? t("restaurant.minOrder", {
                  amount: formatCurrency(restaurant.min_amount),
                })
              : t("restaurant.noMinOrder")}
          </Typography>
        </Stack>
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center", display: { xs: "flex", sm: "none" } }}
      >
        <ShoppingBagIcon fontSize="small" color="primary" />

        <Typography variant="body2" component="span" color="textPrimary">
          {restaurant.min_amount > 0
            ? t("restaurant.minOrder", {
                amount: formatCurrency(restaurant.min_amount),
              })
            : t("restaurant.noMinOrder")}
        </Typography>
      </Stack>
    </>
  );
}
