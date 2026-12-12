import { useEffect } from "react";

import { Container } from "@mui/material";
import Breadcrumb from "@public/terms-and-conditions/Breadcrumb";
import SaveToPDFButton from "@public/terms-and-conditions/SaveToPDFButton";
import Terms from "@public/terms-and-conditions/Terms";
import TitleAndImportantLegalNotice from "@public/terms-and-conditions/TitleAndImportantLegalNotice";
import { useTranslation } from "react-i18next";

export default function TermsAndConditionsPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("nav.termsAndConditions")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="lg" disableGutters sx={{ p: 2 }}>
      <Breadcrumb />
      <TitleAndImportantLegalNotice />
      <Terms />
      <SaveToPDFButton />
    </Container>
  );
}
