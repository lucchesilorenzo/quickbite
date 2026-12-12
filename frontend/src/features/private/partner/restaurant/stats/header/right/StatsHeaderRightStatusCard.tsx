import { Cancel, CheckCircle } from "@mui/icons-material";
import { Card, Chip, Stack, Typography } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useTranslation } from "react-i18next";

export default function StatsHeaderRightStatusCard() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const status = restaurantData.data.is_open
    ? {
        label: t("partner.dashboard.open"),
        color: "success" as const,
        icon: <CheckCircle fontSize="small" />,
      }
    : {
        label: t("partner.dashboard.closed"),
        color: "error" as const,
        icon: <Cancel fontSize="small" />,
      };

  return (
    <Card variant="outlined" sx={{ width: { xs: 1, sm: 220 }, p: 2 }}>
      <Stack spacing={2} sx={{ alignItems: "center" }}>
        <Typography variant="body1">
          {t("partner.settings.openClosed")}
        </Typography>

        <Stack direction="row" spacing={0.5}>
          <Typography variant="body2">
            {t("partner.stats.youAreCurrently")}
          </Typography>

          <Typography
            variant="body2"
            color={restaurantData.data.is_open ? "success" : "error"}
          >
            {status.label}
          </Typography>
        </Stack>

        <Chip
          icon={status.icon}
          label={t("partner.stats.statusForToday", { status: status.label })}
          color={status.color}
          sx={{ fontWeight: 500, width: 1 }}
        />
      </Stack>
    </Card>
  );
}
