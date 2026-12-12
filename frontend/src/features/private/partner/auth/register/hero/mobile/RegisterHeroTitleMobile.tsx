import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function RegisterHeroTitleMobile() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        maxWidth: 300,
        position: "absolute",
        top: { xs: 40, sm: 60 },
        left: { xs: 16, sm: 24 },
      }}
    >
      <Typography
        component="h1"
        sx={{
          fontSize: { xs: "1.6rem", sm: "2rem", md: "2.4rem" },
          fontWeight: 400,
          lineHeight: 1.2,
        }}
      >
        {t("partner.auth.heroTitle")}{" "}
        <Box component="span" sx={{ fontWeight: 700 }}>
          {t("partner.auth.heroTitleBold")}
        </Box>
      </Typography>
    </Box>
  );
}
