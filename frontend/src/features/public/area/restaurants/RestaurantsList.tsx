import { useEffect } from "react";

import { Box, CircularProgress, Stack, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useInView } from "react-intersection-observer";

import RestaurantCard from "./RestaurantCard";
import RestaurantCardMobile from "./mobile/RestaurantCardMobile";

import SimpleHeadingWithDialog from "@/components/common/SimpleHeadingWithDialog";
import { useRestaurants } from "@/contexts/RestaurantsProvider";

export default function RestaurantsList() {
  const { t } = useTranslation();
  const {
    restaurantsData,
    totalRestaurants,
    isFetchingNextPage,
    fetchNextPage,
  } = useRestaurants();

  const { ref, inView } = useInView();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage]);

  return (
    <Stack>
      <SimpleHeadingWithDialog
        headingText={t("area.orderFrom", { count: totalRestaurants })}
        content={t("area.searchResultsDescription")}
        title={t("area.ourSearchResults")}
        actionText={t("area.findOutMore")}
      />

      <Stack spacing={2} component="ul" sx={{ listStyle: "none", pl: 0 }}>
        {restaurantsData?.map((restaurant) =>
          !isMobile ? (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              type="list"
            />
          ) : (
            <RestaurantCardMobile
              key={restaurant.id}
              restaurant={restaurant}
              type="list"
            />
          ),
        )}
      </Stack>

      <Box ref={ref} sx={{ textAlign: "center", mt: 2 }}>
        {isFetchingNextPage && <CircularProgress size={30} />}
      </Box>
    </Stack>
  );
}
