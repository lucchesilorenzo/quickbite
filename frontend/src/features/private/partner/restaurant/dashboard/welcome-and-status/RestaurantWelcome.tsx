import { Box, Typography } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useTranslation } from "react-i18next";

export default function RestaurantWelcome() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        {t("partner.dashboard.welcomeBack")}
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 500 }}>
        {restaurantData.data.name}
      </Typography>
    </Box>
  );
}
