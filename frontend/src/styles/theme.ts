import { createTheme } from "@mui/material";
import type { i18n } from "i18next";

import { Locale } from "@/api/backend/models";
import { languages } from "@/lib/data/languages.data";

export function createMuiTheme(i18n: i18n) {
  const theme = createTheme(
    {
      typography: {
        fontFamily: "Roboto, sans-serif",
      },
      components: {
        MuiButtonBase: {
          defaultProps: {
            disableRipple: true,
          },
        },
        MuiPickersTextField: {
          styleOverrides: {
            root: {
              backgroundColor: "white",
            },
          },
        },
        MuiSelect: {
          styleOverrides: {
            root: {
              backgroundColor: "white",
            },
          },
        },
        MuiTextField: {
          styleOverrides: {
            root: {
              backgroundColor: "white",
            },
          },
        },
        MuiFormLabel: {
          styleOverrides: {
            asterisk: {
              color: "red",
            },
          },
        },
        MuiFormHelperText: {
          styleOverrides: {
            root: {
              marginTop: 4,
              marginLeft: 0,
              marginRight: 0,
              marginBottom: 0,
            },
          },
        },
      },
      palette: {
        primary: {
          main: "#ed6c02",
        },
      },
    },
    languages[i18n.resolvedLanguage as Locale].dataGridLocale,
    languages[i18n.resolvedLanguage as Locale].datePickersLocale,
    languages[i18n.resolvedLanguage as Locale].muiLocale,
  );

  return theme;
}
