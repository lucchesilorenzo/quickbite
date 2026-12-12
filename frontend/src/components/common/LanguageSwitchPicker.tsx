import { useState } from "react";

import LanguageIcon from "@mui/icons-material/Language";
import { Box, IconButton, Typography, useMediaQuery } from "@mui/material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { Locale } from "@/api/backend/models";
import { useAuth } from "@/contexts/AuthProvider";
import { useUpdateLocale } from "@/features/private/shared/hooks/me/useUpdateLocale";
import { languages } from "@/lib/data/languages.data";
import { changeAppLanguage } from "@/lib/i18n";

export default function LanguageSwitchPicker() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();

  const { mutate: updateLocale } = useUpdateLocale();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const queryClient = useQueryClient();

  function handleMenuClick(e: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(e.currentTarget);
  }

  function handleLanguageChange(locale: Locale) {
    if (i18n.resolvedLanguage === locale) return;

    changeAppLanguage(locale);

    if (user) {
      updateLocale({ locale });
    }

    queryClient.resetQueries();
  }

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  return (
    <Box>
      <IconButton
        color="inherit"
        aria-label={t("common.changeLanguage")}
        onClick={handleMenuClick}
      >
        <LanguageIcon />
      </IconButton>

      <Menu
        id="language-menu"
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={() => setAnchorEl(null)}
        onClick={() => setAnchorEl(null)}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {Object.entries(languages).map(([language, value]) => (
          <MenuItem
            key={language}
            onClick={() => handleLanguageChange(language as Locale)}
            sx={{ gap: 1 }}
            selected={i18n.resolvedLanguage === language}
          >
            <Typography>{value.flag}</Typography>

            <Typography variant={isMobile ? "body2" : "body1"}>
              {value.label}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
