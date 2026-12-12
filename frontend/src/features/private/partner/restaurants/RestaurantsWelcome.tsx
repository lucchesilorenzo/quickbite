import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useAuth } from "@/contexts/AuthProvider";

export default function RestaurantsWelcome() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        {t("partner.restaurants.welcomeBack")}
      </Typography>

      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        {user?.first_name} {user?.last_name}
      </Typography>
    </Box>
  );
}
