import StorefrontIcon from "@mui/icons-material/Storefront";
import { Box, Card, Stack, Typography, useMediaQuery } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import { useRestaurant } from "@/contexts/RestaurantProvider";

export default function RestaurantDescription() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Box sx={{ mb: 2 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
        <StorefrontIcon />

        <Typography
          variant={isMobile ? "body1" : "h6"}
          component="div"
          sx={{ fontWeight: 700 }}
        >
          {t("restaurant.aboutUs")}
        </Typography>
      </Stack>

      <Card variant="outlined" sx={{ bgcolor: grey[100] }}>
        <Typography variant={isMobile ? "body2" : "body1"} sx={{ p: 2 }}>
          {restaurantData.data.description}
        </Typography>
      </Card>
    </Box>
  );
}
