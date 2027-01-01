import { MenuCategoryResource, MenuItemResource } from "@/api/backend/models";
import type { MenuNavigationCategory } from "@/types/menu.types";

export const menuItem: MenuItemResource = {
  id: "0199e1dc-796d-7323-9cc3-abdece74db4e",
  menu_category_id: "0199e1dc-7962-7165-96dd-4d3122f979a0",
  name: "Chianti Red Wine",
  name_translations: { en: "Chianti Red Wine", it: null },
  description: "A glass of classic Tuscan Chianti red wine",
  description_translations: {
    en: "A glass of classic Tuscan Chianti red wine",
    it: null,
  },
  price: 4.5,
  image: "restaurants/menu-items/default/chianti.jpg",
  image_url: "/storage/restaurants/menu-items/default/chianti.jpg",
  is_available: true,
  order: 1,
  created_at: "2025-10-14T08:35:46.000000Z",
  updated_at: "2025-10-14T08:35:46.000000Z",
};

export const menuCategories: MenuCategoryResource[] = [
  {
    id: "0199e1dc-7962-7165-96dd-4d3122f979a0",
    restaurant_id: "a01c3a1f-5f95-45e7-8cc8-4c7bcda56d46",
    name: "Drinks",
    name_translations: { en: "Drinks", it: null },
    description: "Refreshing beverages to pair with your food.",
    description_translations: {
      en: "Refreshing beverages to pair with your food.",
      it: null,
    },
    order: 0,
    created_at: "2025-10-14T08:35:46.000000Z",
    updated_at: "2025-10-15T22:41:21.000000Z",
    menu_items: [menuItem],
  },
];

export const navigationMenuCategories: MenuNavigationCategory[] =
  menuCategories.map(({ id, name, menu_items }) => ({
    id,
    name,
    menuItems: menu_items,
  }));
