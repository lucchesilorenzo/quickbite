import { useEffect } from "react";

import { Container } from "@mui/material";
import Breadcrumb from "@public/privacy-policy/Breadcrumb";
import Paragraphs from "@public/privacy-policy/Paragraphs";
import SaveToPDFButton from "@public/privacy-policy/SaveToPDFButton";
import TitleAndEffectiveDate from "@public/privacy-policy/TitleAndEffectiveDate";
import { useTranslation } from "react-i18next";

export default function PrivacyPolicyPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("nav.privacyPolicy")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="lg" disableGutters sx={{ p: 2 }}>
      <Breadcrumb />
      <TitleAndEffectiveDate />
      <Paragraphs />
      <SaveToPDFButton />
    </Container>
  );
}
