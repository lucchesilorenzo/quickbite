import { useEffect } from "react";

import { Container } from "@mui/material";
import { useRestaurant } from "@rider/contexts/RestaurantProvider";
import DeliveriesList from "@rider/my-restaurant/delivery-history/DeliveriesList";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function RiderDeliveriesHistoryPage() {
  const { t, i18n } = useTranslation();
  const { restaurantData } = useRestaurant();

  useEffect(() => {
    document.title = `${t("rider.myRestaurant.deliveriesHistory")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ my: 3 }}>
      <HeadingBlock
        title={
          restaurantData?.data?.name ||
          t("rider.myRestaurant.myRestaurantTitle")
        }
        description={t("rider.myRestaurant.deliveriesHistoryDescription")}
        backButton
      />

      <DeliveriesList />
    </Container>
  );
}
