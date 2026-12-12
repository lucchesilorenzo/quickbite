import { Box, Stack, Typography, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";

import MenuItemRow from "./MenuItemRow";

import { MenuCategoryResource } from "@/api/backend/models";
import { useMenu } from "@/contexts/MenuProvider";

type MenuCategoryItemProps = {
  menuCategory: MenuCategoryResource;
};

export default function MenuCategoryItem({
  menuCategory,
}: MenuCategoryItemProps) {
  const { t } = useTranslation();
  const { registerMenuCategoryRef } = useMenu();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Stack
      id={`category-${menuCategory.id}`}
      ref={(el) => registerMenuCategoryRef(menuCategory.id, el)}
      spacing={2}
      sx={{ mb: 4 }}
    >
      <Box sx={{ px: { xs: 2, lg: 0 } }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography
            component="h2"
            variant={isMobile ? "h6" : "h5"}
            sx={{ fontWeight: 700 }}
          >
            {menuCategory.name}
          </Typography>

          <Typography component="p" variant="body2">
            {t("restaurant.itemsCount", {
              count: (menuCategory.menu_items ?? []).length,
            })}
          </Typography>
        </Stack>

        {menuCategory.description && (
          <Typography component="div" variant="body2" color="textSecondary">
            {menuCategory.description}
          </Typography>
        )}
      </Box>

      <Stack spacing={isMobile ? -1 : 2}>
        {(menuCategory.menu_items ?? []).map((menuItem, index) => (
          <MenuItemRow
            key={menuItem.id}
            menuItem={menuItem}
            isLast={index === (menuCategory.menu_items ?? []).length - 1}
          />
        ))}
      </Stack>
    </Stack>
  );
}
