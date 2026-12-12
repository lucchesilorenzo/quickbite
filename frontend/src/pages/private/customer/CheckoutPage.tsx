import { useEffect } from "react";

import CheckoutLayoutDesktop from "@customer/checkout/layouts/CheckoutLayoutDesktop";
import CheckoutLayoutMobile from "@customer/checkout/layouts/CheckoutLayoutMobile";
import CustomerCheckoutProvider from "@customer/contexts/CheckoutProvider";
import { useTranslation } from "react-i18next";

export default function CheckoutPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("common.checkout")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <CustomerCheckoutProvider>
      <CheckoutLayoutDesktop />
      <CheckoutLayoutMobile />
    </CustomerCheckoutProvider>
  );
}
