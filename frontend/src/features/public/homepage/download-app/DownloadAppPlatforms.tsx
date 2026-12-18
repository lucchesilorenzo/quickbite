import { Box, Stack, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import DownloadAppImage from "./DownloadAppImage";

export default function DownloadAppPlatforms() {
  const { t, i18n } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

  return (
    <Stack direction="row" spacing={4}>
      <Stack
        direction={isMobile ? "column" : "row"}
        spacing={isMobile ? 0 : 2}
        sx={{ alignItems: "center" }}
      >
        <Box component={Link} to="https://quickbite.com/ios" target="_blank">
          <Box
            component="img"
            src={`/${i18n.resolvedLanguage}/app-store.svg`}
            alt={t("homepage.appStore")}
            sx={{
              width: { xs: 120, md: 150 },
              objectFit: "contain",
            }}
          />
        </Box>

        <Box
          component={Link}
          to="https://quickbite.com/android"
          target="_blank"
        >
          <Box
            component="img"
            src={`/${i18n.resolvedLanguage}/play-store.svg`}
            alt={t("homepage.googlePlay")}
            sx={{
              width: { xs: 120, md: 160 },
              objectFit: "contain",
            }}
          />
        </Box>
      </Stack>

      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <DownloadAppImage />
      </Box>
    </Stack>
  );
}
