import { useEffect } from "react";

import { Container, Typography, useMediaQuery } from "@mui/material";
import RankingSections from "@public/how-we-rank/RankingSections";
import { useTranslation } from "react-i18next";

export default function HowWeRankPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("howWeRank.title")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Container component="main" maxWidth="lg" disableGutters sx={{ p: 2 }}>
      <Typography
        component="h1"
        variant={isMobile ? "h5" : "h4"}
        sx={{ fontWeight: 700, mb: 5 }}
      >
        {t("howWeRank.title")}
      </Typography>

      <RankingSections />
    </Container>
  );
}
