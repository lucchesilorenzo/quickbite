import { useEffect } from "react";

import { Container, Typography } from "@mui/material";
import { useGetRestaurants } from "@partner/hooks/restaurants/restaurant/useGetRestaurants";
import RestaurantsSelection from "@partner/restaurants/RestaurantsSelection";
import RestaurantsWelcome from "@partner/restaurants/RestaurantsWelcome";
import { useTranslation } from "react-i18next";

import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import HeadingBlock from "@/components/common/HeadingBlock";
import Spinner from "@/components/common/Spinner";

export default function PartnerRestaurantsPage() {
  const { t, i18n } = useTranslation();
  const {
    data: restaurantsData,
    isLoading: isRestaurantsLoading,
    error: restaurantsError,
  } = useGetRestaurants();

  useEffect(() => {
    document.title = `${t("partner.restaurants.chooseRestaurant")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <RestaurantsWelcome />
      <HeadingBlock title={`🍔 ${t("partner.restaurants.chooseRestaurant")}`} />

      {isRestaurantsLoading && <Spinner />}

      {!isRestaurantsLoading && restaurantsError && (
        <FullPageErrorMessage message={restaurantsError.message} />
      )}

      {!isRestaurantsLoading &&
        !restaurantsError &&
        restaurantsData?.data.length === 0 && (
          <Typography variant="body1" sx={{ my: 3 }}>
            {t("partner.restaurants.noRestaurants")}
          </Typography>
        )}

      {!isRestaurantsLoading &&
        !restaurantsError &&
        restaurantsData?.data &&
        restaurantsData.data.length > 0 && (
          <RestaurantsSelection restaurants={restaurantsData.data} />
        )}
    </Container>
  );
}
