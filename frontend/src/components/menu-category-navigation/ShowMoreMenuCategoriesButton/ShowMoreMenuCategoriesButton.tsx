import { useState } from "react";

import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import { IconButton } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import MenuCategoryNavigationDialog from "@/components/menu-category-navigation/MenuCategoryNavigationDialog";
import { MenuNavigationCategory } from "@/types/menu.types";

type ShowMoreMenuCategoriesButtonProps = {
  menuCategories: MenuNavigationCategory[];
  onSlideClick: (menuCategoryId: string) => void;
};

export default function ShowMoreMenuCategoriesButton({
  menuCategories,
  onSlideClick,
}: ShowMoreMenuCategoriesButtonProps) {
  const { t } = useTranslation();

  const [
    openMenuCategoryNavigationDialog,
    setOpenMenuCategoryNavigationDialog,
  ] = useState(false);

  return (
    <>
      <IconButton
        onClick={() => setOpenMenuCategoryNavigationDialog(true)}
        aria-label={t("restaurant.menuCategories")}
        color="inherit"
        sx={{
          bgcolor: grey[200],
          "&:hover": {
            bgcolor: grey[300],
          },
        }}
        size="small"
      >
        <FormatListBulletedIcon fontSize="small" />
      </IconButton>

      <MenuCategoryNavigationDialog
        menuCategories={menuCategories}
        openMenuCategoryNavigationDialog={openMenuCategoryNavigationDialog}
        title={t("restaurant.menuCategories")}
        setOpenMenuCategoryNavigationDialog={
          setOpenMenuCategoryNavigationDialog
        }
        onSlideClick={onSlideClick}
      />
    </>
  );
}
