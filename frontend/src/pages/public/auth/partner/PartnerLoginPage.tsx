import { useEffect } from "react";

import LoginLayoutDesktop from "@partner/auth/login/layouts/LoginLayoutDesktop";
import LoginLayoutMobile from "@partner/auth/login/layouts/LoginLayoutMobile";
import { useTranslation } from "react-i18next";

export default function PartnerLoginPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("auth.partnerLogin")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <>
      <LoginLayoutDesktop />
      <LoginLayoutMobile />
    </>
  );
}
