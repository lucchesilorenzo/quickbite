import { Button } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useUpdateRestaurantApprovedStatus } from "@partner/hooks/restaurants/restaurant/useUpdateRestaurantApprovedStatus";
import { useTranslation } from "react-i18next";

export default function RestaurantApprovalButton() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: updateRestaurantApprovedStatus, isPending: isUpdating } =
    useUpdateRestaurantApprovedStatus({
      restaurantId: restaurantData.data.id,
    });

  function handleRestaurantApproval() {
    updateRestaurantApprovedStatus();
  }

  return (
    <Button
      variant="outlined"
      disabled={isUpdating}
      loading={isUpdating}
      loadingIndicator={t("partner.dashboard.checking")}
      onClick={handleRestaurantApproval}
    >
      {t("partner.dashboard.approveRestaurant")}
    </Button>
  );
}
