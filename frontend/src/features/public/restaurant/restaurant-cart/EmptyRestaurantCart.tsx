import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import { Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function EmptyRestaurantCart() {
  const { t } = useTranslation();

  return (
    <Stack spacing={1} sx={{ alignItems: "center", py: 15, px: 2 }}>
      <ShoppingBasketOutlinedIcon fontSize="large" />

      <Typography component="h2" variant="h5" sx={{ fontWeight: 700 }}>
        {t("cart.fillYourCart")}
      </Typography>

      <Typography component="div" variant="body1" color="textSecondary">
        {t("cart.emptyCartMessage")}
      </Typography>
    </Stack>
  );
}
