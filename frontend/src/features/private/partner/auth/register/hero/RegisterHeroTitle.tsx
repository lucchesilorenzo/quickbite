import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function RegisterHeroTitle() {
  const { t } = useTranslation();

  return (
    <Box sx={{ width: 500 }}>
      <Typography variant="h3">
        {t("partner.auth.heroTitle")}{" "}
        <Typography component="span" variant="h3" sx={{ fontWeight: 600 }}>
          {t("partner.auth.heroTitleBold")}
        </Typography>
      </Typography>
    </Box>
  );
}
