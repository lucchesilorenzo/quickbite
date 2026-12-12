import { Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import RestaurantSearchContainer from "../search-bar/RestaurantSearchContainer";
import RestaurantMap from "../search-bar/restaurant-map/RestaurantMap";
import RestaurantsList from "./RestaurantsList";

import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import Spinner from "@/components/common/Spinner";
import { useRestaurants } from "@/contexts/RestaurantsProvider";

type RestaurantMainProps = {
  isLoading: boolean;
  hasNoResults: boolean | Error | null;
};

export default function RestaurantMain({
  isLoading,
  hasNoResults,
}: RestaurantMainProps) {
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
    <Stack spacing={4}>
      <RestaurantSearchContainer />

      {renderRestaurantContent()}
    </Stack>
  );
}
