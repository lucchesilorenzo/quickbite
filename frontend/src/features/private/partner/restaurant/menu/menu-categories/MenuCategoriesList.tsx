import { useMemo, useState } from "react";

import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, arrayMove } from "@dnd-kit/sortable";
import { Box, Grid, Typography, debounce } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useUpdateMenuCategoriesOrder } from "@partner/hooks/restaurants/menu/categories/useUpdateMenuCategoriesOrder";
import { useGetMenu } from "@partner/hooks/restaurants/menu/useGetMenu";
import { useTranslation } from "react-i18next";

import MenuCategoryItem from "./MenuCategoryItem";

import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import Spinner from "@/components/common/Spinner";

export default function MenuCategoriesList() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const {
    data: menuData,
    isLoading: isLoadingMenu,
    error: menuError,
  } = useGetMenu({ restaurantId: restaurantData.data.id });

  const menuCategories = menuData?.data;

  const { mutate: updateMenuCategoriesOrder, isPending: isUpdating } =
    useUpdateMenuCategoriesOrder({
      restaurantId: restaurantData.data.id,
    });

  const debounceUpdateRestaurantMenuCategoriesOrder = useMemo(
    () => debounce(updateMenuCategoriesOrder, 500),
    [updateMenuCategoriesOrder],
  );

  const [items, setItems] = useState(menuCategories ?? []);
  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor),
  );

  const [previousMenuCategories, setPreviousMenuCategories] =
    useState(menuCategories);

  if (menuCategories !== previousMenuCategories) {
    setPreviousMenuCategories(menuCategories);
    setItems(menuCategories ?? []);
  }

  async function handleMenuCategorySort({ active, over }: DragEndEvent) {
    if (active.id === over?.id) return;

    setItems((prev) => {
      const from = prev.findIndex((i) => i.id === active.id);
      const to = prev.findIndex((i) => i.id === over?.id);

      const newItems = arrayMove(prev, from, to);
      const updatedItems = newItems.map((item, index) => ({
        ...item,
        order: index,
      }));

      debounceUpdateRestaurantMenuCategoriesOrder(updatedItems);

      return updatedItems;
    });
  }

  if (isLoadingMenu) {
    return <Spinner />;
  }

  if (menuError) {
    return <FullPageErrorMessage message={menuError.message} />;
  }

  if (!menuCategories?.length) {
    return (
      <Typography variant="body1" sx={{ textAlign: "center", mt: 3 }}>
        {t("partner.menu.startAddingMenuCategories")}
      </Typography>
    );
  }

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="body2" sx={{ mb: 3 }}>
        {t("partner.menu.dragAndDropMenuCategories")}
      </Typography>

      <DndContext sensors={sensors} onDragEnd={handleMenuCategorySort}>
        <SortableContext items={items} disabled={isUpdating}>
          <Grid container spacing={1}>
            {items.map((menuCategory) => (
              <Grid key={menuCategory.id} size={{ xs: 6, sm: 4 }}>
                <MenuCategoryItem
                  key={menuCategory.id}
                  menuCategory={menuCategory}
                />
              </Grid>
            ))}
          </Grid>
        </SortableContext>
      </DndContext>
    </Box>
  );
}
