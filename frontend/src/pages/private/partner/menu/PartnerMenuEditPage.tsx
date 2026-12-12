import { useEffect } from "react";

import { Container } from "@mui/material";
import RestaurantMenuProvider from "@partner/contexts/MenuProvider";
import MenuEditNavigation from "@partner/restaurant/menu/edit/MenuEditNavigation";
import MenuItemsList from "@partner/restaurant/menu/edit/MenuItemsList";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerMenuEditPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.menu.editMenu")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <RestaurantMenuProvider>
      <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
        <HeadingBlock
          title={t("partner.menu.menuItems")}
          description={t("partner.menu.menuItemsPageDescription")}
        />
        <MenuEditNavigation />
        <MenuItemsList />
      </Container>
    </RestaurantMenuProvider>
  );
}
