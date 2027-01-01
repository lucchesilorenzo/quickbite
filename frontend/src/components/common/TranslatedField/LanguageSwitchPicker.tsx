import { useState } from "react";

import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import { Locale } from "@/api/backend/models";
import { languages } from "@/lib/data/languages.data";

type LanguageSwitchPickerProps = {
  value: Locale;
  onChange: (locale: Locale) => void;
  disabled?: boolean;
};

export default function LanguageSwitchPicker({
  value,
  onChange,
  disabled = false,
}: LanguageSwitchPickerProps) {
  const { t } = useTranslation();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  function handleMenuClick(e: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(e.currentTarget);
  }

  return (
    <Box>
      <IconButton
        color="inherit"
        aria-label={t("common.changeLanguage")}
        onClick={handleMenuClick}
        size="small"
        disabled={disabled}
      >
        {languages[value].flag}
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
        {Object.entries(languages).map(([language, v]) => (
          <MenuItem
            key={language}
            onClick={() => onChange(language as Locale)}
            sx={{ gap: 1 }}
            selected={value === (language as Locale)}
          >
            <Typography>{v.flag}</Typography>

            <Typography variant={isMobile ? "body2" : "body1"}>
              {v.label}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
