import { Typography, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function DownloadAppSectionHeader() {
  const { t } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

  return (
    <>
      <Typography
        variant={isMobile ? "h4" : "h3"}
        component="h3"
        sx={{ fontWeight: "700" }}
      >
        {t("homepage.downloadAppTitle")}
      </Typography>

      <Typography variant={isMobile ? "h6" : "h5"} component="p">
        {t("homepage.downloadAppSubtitle")}
      </Typography>
    </>
  );
}
