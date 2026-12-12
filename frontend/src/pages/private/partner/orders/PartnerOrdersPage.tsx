import { useEffect } from "react";

import { Container } from "@mui/material";
import OrdersProvider from "@partner/contexts/OrdersProvider";
import OrdersList from "@partner/restaurant/orders/OrdersList";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerOrdersPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.nav.orders")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <OrdersProvider>
      <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
        <HeadingBlock title={t("partner.nav.orders")} />
        <OrdersList />
      </Container>
    </OrdersProvider>
  );
}
