import { Stack, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import { RestaurantResource } from "@/api/backend/models";
import { getRestaurantOpeningTime } from "@/lib/utils/restaurants.utils";

type RestaurantAvailabilityProps = {
  restaurant: RestaurantResource;
};

export default function RestaurantAvailability({
  restaurant,
}: RestaurantAvailabilityProps) {
  const { t } = useTranslation();

  const openingTime = getRestaurantOpeningTime(restaurant);

  const availabilityInfo = restaurant.force_close
    ? t("common.temporarilyClosed")
    : openingTime
      ? t("restaurant.deliveryFrom", { time: openingTime })
      : t("restaurant.closedForDelivery");

  return (
    <Stack
      direction="row"
      sx={{
        justifyContent: "center",
        bgcolor: grey[200],
        p: 1,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
      }}
    >
      <Typography variant="body2" component="span">
        {availabilityInfo}
      </Typography>
    </Stack>
  );
}
