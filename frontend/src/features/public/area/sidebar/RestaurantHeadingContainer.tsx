import { Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import ClearFiltersButton from "../components/ClearFiltersButton";

import { useCategoryFilters } from "@/contexts/CategoryFiltersProvider";
import { useRestaurants } from "@/contexts/RestaurantsProvider";

export default function RestaurantHeadingContainer() {
  const { t } = useTranslation();
  const { allCategories } = useCategoryFilters();
  const { totalRestaurants } = useRestaurants();

  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilters = searchParams.getAll("filter");
  const nonCategoryFilters = currentFilters.filter(
    (f) => !allCategories?.some((c) => c.slug === f),
  );

  function handleClearSidebarFilters() {
    // Take all the filters that are category filters
    const categoryFilters = currentFilters.filter((f) =>
      allCategories?.some((c) => c.slug === f),
    );

    setSearchParams({
      lat: searchParams.getAll("lat"),
      lon: searchParams.getAll("lon"),
      filter: categoryFilters,
      mov: [],
      sort_by: searchParams.getAll("sort_by"),
      view_type: searchParams.getAll("view_type"),
      q: searchParams.getAll("q"),
    });
  }

  return (
    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
      <Typography component="span" variant="h6" sx={{ fontWeight: 700 }}>
        {t("area.places", { count: totalRestaurants })}
      </Typography>

      {nonCategoryFilters.length > 0 && (
        <ClearFiltersButton
          type="sidebar"
          onHandleClick={handleClearSidebarFilters}
        >
          {t("common.clear")}
        </ClearFiltersButton>
      )}
    </Stack>
  );
}
