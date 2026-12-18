import { StrictMode, useEffect } from "react";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { NotificationsProvider } from "@toolpad/core/useNotifications";
import { Buffer } from "buffer";
import "leaflet-gesture-handling/dist/leaflet-gesture-handling.css";
import "leaflet/dist/leaflet.css";
import { createRoot } from "react-dom/client";
import { useTranslation } from "react-i18next";
// @ts-ignore
import "react-leaflet-markercluster/styles";
// @ts-ignore
import "swiper/css/bundle";
import * as z from "zod";

import { Locale } from "./api/backend/models";
import { languages } from "./lib/data/languages.data";
import "./lib/i18n";
import { ignoreFocusVisibleWarning } from "./lib/utils/warnings.utils";
import AppRoutes from "./pages/AppRoutes";
import { createMuiTheme } from "./styles/theme";

import "@/lib/echo";
import "@/styles/globals.css";

window.Buffer = Buffer;

const queryClient = new QueryClient();

// Ignore ':focus-visible' warnings (caused by MUI TipTap)
ignoreFocusVisibleWarning();

function App() {
  const { t, i18n } = useTranslation();

  const theme = createMuiTheme(i18n);

  useEffect(() => {
    document.title = t("meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"));
  }, [t, i18n.resolvedLanguage]);

  useEffect(() => {
    async function loadLocale() {
      const language = i18n.resolvedLanguage ?? "en";
      const locale = languages[language as Locale] ?? languages.en;

      const { default: zodLocale } = await locale.zodLocale();

      z.config(zodLocale());
    }

    loadLocale();
  }, [i18n.resolvedLanguage]);

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
      <NotificationsProvider
        slotProps={{
          snackbar: {
            anchorOrigin: { vertical: "top", horizontal: "right" },
            autoHideDuration: 8000,
          },
        }}
      >
        <LocalizationProvider
          dateAdapter={AdapterDateFns}
          adapterLocale={
            languages[i18n.resolvedLanguage as Locale].dateFnsLocale
          }
        >
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppRoutes />
          </ThemeProvider>
        </LocalizationProvider>
      </NotificationsProvider>
    </QueryClientProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
