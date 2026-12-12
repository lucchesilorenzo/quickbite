import DeliveryDiningIcon from "@mui/icons-material/DeliveryDining";
import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useRestaurant } from "@/contexts/RestaurantProvider";
import { getRestaurantOpeningTime } from "@/lib/utils/restaurants.utils";

export default function RestaurantCartShippingInfo() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const isSameDeliveryTime =
    restaurantData.data.min_delivery_time ===
    restaurantData.data.max_delivery_time;

  const openingTime = getRestaurantOpeningTime(restaurantData.data);

  const deliveryTime = isSameDeliveryTime
    ? `${restaurantData.data.min_delivery_time} ${t("common.minutesShort")}`
    : `${restaurantData.data.min_delivery_time}-${restaurantData.data.max_delivery_time} ${t("common.minutesShort")}`;

  const openingInfo = restaurantData.data.force_close
    ? t("restaurant.temporarilyUnavailable")
    : restaurantData.data.is_open
      ? deliveryTime
      : openingTime
        ? t("common.fromTime", { time: openingTime })
        : t("common.closed");

  return (
    <Container maxWidth="md" sx={{ p: 2 }}>
      <Paper variant="outlined">
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center", p: 1 }}
        >
          <DeliveryDiningIcon color="primary" />

          <Box>
            <Typography
              component="div"
              variant="body2"
              sx={{ fontWeight: 500 }}
            >
              {t("restaurant.delivery")}
            </Typography>

            <Typography component="div" variant="caption">
              {openingInfo}
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Container>
  );
}
