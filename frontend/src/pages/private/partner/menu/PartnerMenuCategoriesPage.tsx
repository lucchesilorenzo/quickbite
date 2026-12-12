import { useEffect } from "react";

import { Container } from "@mui/material";
import AddMenuCategoryDialog from "@partner/restaurant/menu/menu-categories/AddMenuCategoryDialog";
import MenuCategoriesList from "@partner/restaurant/menu/menu-categories/MenuCategoriesList";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerMenuCategoriesPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.menu.menuCategories")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock title={t("partner.menu.menuCategories")} backButton />
      <AddMenuCategoryDialog />
      <MenuCategoriesList />
    </Container>
  );
}
