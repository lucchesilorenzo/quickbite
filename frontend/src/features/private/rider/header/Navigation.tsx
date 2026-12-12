import { Skeleton, Stack, Tab, Tabs } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

import { useRestaurant } from "../contexts/RestaurantProvider";
import { riderRoutes } from "../lib/data/navigation.data";

export default function Navigation() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { restaurantData, isLoadingRestaurant } = useRestaurant();

  if (isLoadingRestaurant) {
    return (
      <Stack
        direction="row"
        aria-busy="true"
        aria-label={t("common.loadingTabs")}
        spacing={2}
      >
        {Array.from({ length: 2 }).map((_, index) => (
          <Skeleton
            key={index}
            variant="rectangular"
            animation="wave"
            width={100}
          />
        ))}
      </Stack>
    );
  }

  const visibleRoutes = riderRoutes.filter(
    ({ href }) =>
      href !== "/rider/my-restaurant" || restaurantData?.data?.pivot?.is_active,
  );

  const activeTabValue = visibleRoutes.find((route) =>
    pathname.startsWith(route.href),
  )?.href;

  return (
    <Tabs value={activeTabValue || false} role="navigation">
      {visibleRoutes.map(({ href, label }) => (
        <Tab
          key={href}
          label={t(label)}
          value={href}
          component={Link}
          to={href}
        />
      ))}
    </Tabs>
  );
}
