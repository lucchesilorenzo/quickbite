import { Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useGetActiveDelivery } from "../../hooks/restaurant/deliveries/useGetActiveDelivery";
import DeliveryItem from "./DeliveryItem";

import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import Spinner from "@/components/common/Spinner";

export default function ActiveDeliveryContainer() {
  const { t } = useTranslation();
  const {
    data: activeDeliveryData,
    isLoading: isLoadingActiveDelivery,
    error: activeDeliveryError,
  } = useGetActiveDelivery();

  if (isLoadingActiveDelivery) {
    return <Spinner />;
  }

  if (activeDeliveryError) {
    return <FullPageErrorMessage message={activeDeliveryError.message} />;
  }

  if (!activeDeliveryData?.data) {
    return (
      <Typography variant="body1" sx={{ textAlign: "center" }}>
        {t("rider.myRestaurant.noActiveDelivery")}
      </Typography>
    );
  }

  return <DeliveryItem delivery={activeDeliveryData.data} />;
}
