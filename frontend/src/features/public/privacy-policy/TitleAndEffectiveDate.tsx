import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function TitleAndEffectiveDate() {
  const { t } = useTranslation();

  return (
    <Box>
      <Typography component="p" variant="body2" sx={{ fontWeight: 700, mt: 6 }}>
        {t("nav.privacyPolicy")}
      </Typography>

      <Typography component="p" variant="body2" sx={{ mt: 2 }}>
        {t("privacyPolicy.effectiveDate")}
      </Typography>
    </Box>
  );
}
