import { Button } from "@mui/material";
import { yellow } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import { OfferResource } from "@/api/backend/models";
import { useRestaurant } from "@/contexts/RestaurantProvider";
import { formatCurrency } from "@/lib/utils/formatting.utils";

type RestaurantOfferButtonProps = {
  offer: OfferResource;
};

export default function RestaurantOfferButton({
  offer,
}: RestaurantOfferButtonProps) {
  const { t } = useTranslation();
  const { setOpenRestaurantAboutDialog, setTabToOpen } = useRestaurant();

  function handleOpenAboutDialogAndOffersTab() {
    setOpenRestaurantAboutDialog(true);
    setTabToOpen("offers");
  }

  return (
    <Button
      variant="contained"
      color="inherit"
      size="large"
      sx={{
        bgcolor: yellow[700],
        borderRadius: 3,
        fontWeight: 700,
        textTransform: "none",
      }}
      disableElevation
      onClick={handleOpenAboutDialogAndOffersTab}
      fullWidth
    >
      {t("restaurant.offerButton", {
        rate: Number(offer.discount_rate) * 100,
        amount: formatCurrency(offer.min_discount_amount),
      })}
    </Button>
  );
}
