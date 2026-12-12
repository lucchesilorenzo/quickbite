import { Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import RestaurantsList from "../restaurants/RestaurantsList";
import RestaurantMap from "../search-bar/restaurant-map/RestaurantMap";

import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import Spinner from "@/components/common/Spinner";
import { useRestaurants } from "@/contexts/RestaurantsProvider";

type AreaLayoutMobileProps = {
  isLoading: boolean;
  hasNoResults: boolean | Error | null;
};

export default function AreaLayoutMobile({
  isLoading,
  hasNoResults,
}: AreaLayoutMobileProps) {
  const { t } = useTranslation();
  const { viewMap } = useRestaurants();

  // Render the correct content
  function renderRestaurantContent() {
    if (isLoading) {
      return <Spinner />;
    }

    if (hasNoResults) {
      return (
        <FullPageErrorMessage
          message={t("area.noRestaurantsFound")}
          secondaryMessage={t("area.adjustFilters")}
        />
      );
    }

    return viewMap ? <RestaurantMap /> : <RestaurantsList />;
  }

  return (
    <Stack sx={{ display: { xs: "flex", lg: "none" } }}>
      {renderRestaurantContent()}
    </Stack>
  );
}
