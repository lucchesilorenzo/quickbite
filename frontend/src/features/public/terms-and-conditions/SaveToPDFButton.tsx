import { Button, Stack } from "@mui/material";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { useTranslation } from "react-i18next";

import TermsAndConditionsToPDF from "./TermsAndConditionsToPDF";

export default function SaveToPDFButton() {
  const { t } = useTranslation();

  return (
    <Stack direction="row" sx={{ justifyContent: "center", mt: 2 }}>
      <PDFDownloadLink
        document={<TermsAndConditionsToPDF />}
        fileName="terms-and-conditions.pdf"
      >
        {({ loading, error }) => (
          <Button
            variant="contained"
            color={error ? "error" : "primary"}
            loading={loading}
            loadingIndicator={t("common.saving")}
            size="large"
            sx={{ fontWeight: 700 }}
          >
            {error ? t("common.errorSavingPdf") : t("common.saveToPdf")}
          </Button>
        )}
      </PDFDownloadLink>
    </Stack>
  );
}
