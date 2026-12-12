import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function HeroBackground() {
  const { t } = useTranslation();
  return (
    <Box
      component="img"
      src="/rider-register-hero.jpg"
      alt={t("rider.auth.heroBackground")}
      sx={{
        width: 1,
        height: 200,
        objectFit: "cover",
        display: { xs: "none", md: "block" },
      }}
    />
  );
}
