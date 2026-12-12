import ScheduleIcon from "@mui/icons-material/Schedule";
import { Box, Card, Stack, Typography, useMediaQuery } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import { useRestaurant } from "@/contexts/RestaurantProvider";

export default function RestaurantDeliveryTimes() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Box sx={{ mb: 2 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
        <ScheduleIcon />

        <Typography
          variant={isMobile ? "body1" : "h6"}
          component="div"
          sx={{ fontWeight: 700 }}
        >
          {t("partner.settings.deliveryTimes")}
        </Typography>
      </Stack>

      <Card variant="outlined" sx={{ bgcolor: grey[100], p: 2 }}>
        {restaurantData.data.delivery_days?.map((d) => (
          <Stack
            key={d.id}
            direction="row"
            sx={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <Typography variant={isMobile ? "body2" : "body1"} component="div">
              {t(`common.days.${d.day}`)}
            </Typography>

            <Typography
              variant={isMobile ? "body2" : "body1"}
              color="text"
              component="div"
            >
              {d.start_time && d.end_time
                ? `${d.start_time.slice(0, 5)} - ${d.end_time.slice(0, 5)}`
                : t("common.closed")}
            </Typography>
          </Stack>
        ))}
      </Card>
    </Box>
  );
}
