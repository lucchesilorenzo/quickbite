import FastfoodOutlinedIcon from "@mui/icons-material/FastfoodOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { Stack } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useTranslation } from "react-i18next";

import MainCard from "../components/MainCard";

export default function MenuMainCards() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const cards = [
    {
      title: t("partner.menu.menuCategories"),
      description: t("partner.menu.menuCategoriesDescription"),
      icon: MenuBookOutlinedIcon,
      href: `/partner/restaurants/${restaurantData.data.id}/menu/categories`,
    },
    {
      title: t("partner.menu.menuItems"),
      description: t("partner.menu.menuItemsDescription"),
      icon: FastfoodOutlinedIcon,
      href: `/partner/restaurants/${restaurantData.data.id}/menu/edit`,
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
