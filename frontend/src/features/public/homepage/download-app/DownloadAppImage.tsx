import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function DownloadAppImage() {
  const { t } = useTranslation();

  return (
    <Box
      component="img"
      src="/download-app-content.jpg"
      alt={t("homepage.downloadAppImage")}
      sx={{
        width: { xs: 180, md: 350 },
        objectFit: "contain",
        borderRadius: 2,
      }}
    />
  );
}
