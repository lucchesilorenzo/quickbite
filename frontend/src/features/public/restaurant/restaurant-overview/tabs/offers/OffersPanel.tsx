import { Stack, Typography } from "@mui/material";
import RestaurantOffersList from "@public/restaurant/components/RestaurantOffersList";
import { useTranslation } from "react-i18next";

export default function OffersPanel() {
  const { t } = useTranslation();

  return (
    <Stack spacing={2} sx={{ p: 2 }}>
      <Typography variant="body2" sx={{ fontWeight: 700 }}>
        {t("common.all")}
      </Typography>

      <RestaurantOffersList showPagination />
    </Stack>
  );
}
