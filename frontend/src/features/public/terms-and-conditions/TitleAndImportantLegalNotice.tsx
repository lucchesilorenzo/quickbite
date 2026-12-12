import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function TitleAndImportantLegalNotice() {
  const { t } = useTranslation();

  return (
    <Box>
      <Typography
        component="h2"
        variant="h6"
        sx={{ fontWeight: 700, textTransform: "uppercase", mt: 6 }}
      >
        {t("termsAndConditions.title")}
      </Typography>

      <Typography
        component="h3"
        variant="body1"
        sx={{ fontWeight: 700, textTransform: "uppercase", mt: 2 }}
      >
        {t("termsAndConditions.importantLegalNotice")}
      </Typography>

      <Typography component="p" variant="body2" sx={{ mt: 2 }}>
        {t("termsAndConditions.welcome")}
      </Typography>
    </Box>
  );
}
