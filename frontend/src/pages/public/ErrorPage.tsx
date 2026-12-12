import { useEffect } from "react";

import { Button, Stack, Typography, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

type ErrorPageProps = {
  error?: Error | null;
  secondaryMessage?: string;
  showExploreButton?: boolean;
};

export default function ErrorPage({
  error,
  secondaryMessage,
  showExploreButton = true,
}: ErrorPageProps) {
  const { t, i18n } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

  useEffect(() => {
    document.title = `${error?.message || t("common.pageNotFound")} | QuickBite`;
  }, [error?.message, t, i18n.resolvedLanguage]);

  return (
    <Stack
      spacing={4}
      sx={{
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <Stack spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant={isMobile ? "h4" : "h3"}
          component="h2"
          sx={{ fontWeight: 700 }}
        >
          {error?.message || t("errorPage.cantFindPage")}
        </Typography>

        <Typography variant={isMobile ? "h6" : "h5"} component="p">
          {secondaryMessage ?? t("errorPage.moreToSee")}
        </Typography>
      </Stack>

      {showExploreButton && (
        <Button variant="contained" component={Link} to="/">
          {t("errorPage.explore")}
        </Button>
      )}
    </Stack>
  );
}
