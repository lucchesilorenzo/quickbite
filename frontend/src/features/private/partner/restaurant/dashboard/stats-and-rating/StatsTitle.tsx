import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { Link as MuiLink, Stack, Typography } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { formatLocalizedDate } from "@/lib/utils/formatting.utils";

export default function StatsTitle() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  return (
    <Stack
      direction="row"
      sx={{ alignItems: "center", justifyContent: "space-between", mb: 2 }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {t("partner.dashboard.today")}
        </Typography>

        <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
          <CalendarTodayOutlinedIcon fontSize="inherit" color="inherit" />
          <Typography variant="body2">
            {formatLocalizedDate(new Date(), "EEEE MMMM d")}
          </Typography>
        </Stack>
      </Stack>

      <MuiLink
        component={Link}
        variant="body2"
        to={`/partner/restaurants/${restaurantData.data.id}/stats`}
        underline="always"
        color="inherit"
        sx={{
          fontWeight: 400,
          "&:hover": { textDecoration: "none" },
        }}
      >
        {t("partner.dashboard.moreStats")}
      </MuiLink>
    </Stack>
  );
}
