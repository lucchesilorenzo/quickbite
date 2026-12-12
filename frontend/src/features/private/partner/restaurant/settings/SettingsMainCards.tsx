import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import StoreOutlinedIcon from "@mui/icons-material/StoreOutlined";
import WatchLaterOutlinedIcon from "@mui/icons-material/WatchLaterOutlined";
import { Stack } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useTranslation } from "react-i18next";

import MainCard from "../components/MainCard";

export default function SettingsMainCards() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const cards = [
    {
      title: t("partner.settings.fees"),
      description: t("partner.settings.feesDescription"),
      icon: ShoppingBagOutlinedIcon,
      href: `/partner/restaurants/${restaurantData.data.id}/settings/fees`,
    },
    {
      title: t("partner.settings.deliveryTimes"),
      description: t("partner.settings.deliveryTimesDescription"),
      icon: WatchLaterOutlinedIcon,
      href: `/partner/restaurants/${restaurantData.data.id}/settings/delivery-times`,
    },
    {
      title: t("partner.settings.restaurantInfo"),
      description: t("partner.settings.restaurantInfoDescription"),
      icon: StoreOutlinedIcon,
      href: `/partner/restaurants/${restaurantData.data.id}/settings/info`,
    },
  ];

  return (
    <Stack spacing={2} sx={{ my: 3 }}>
      {cards.map((card) => (
        <MainCard key={card.title} card={card} />
      ))}
    </Stack>
  );
}
