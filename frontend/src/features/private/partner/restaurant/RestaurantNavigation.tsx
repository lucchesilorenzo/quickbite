import { Tab, Tabs } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useParams } from "react-router-dom";

import { partnerRestaurantRoutes } from "../lib/data/navigation.data";

export default function RestaurantNavigation() {
  const { t } = useTranslation();
  const { restaurantId } = useParams();
  const { pathname } = useLocation();

  const routes = partnerRestaurantRoutes(restaurantId);

  const activeTabValue = routes.find((route) =>
    pathname.startsWith(route.href),
  )?.href;

  return (
    <Tabs value={activeTabValue || false} role="navigation">
      {routes.map(({ href, label }) => (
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
