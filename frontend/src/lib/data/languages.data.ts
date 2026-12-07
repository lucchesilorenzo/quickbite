import { Localization, enUS, itIT } from "@mui/material/locale";

import { Locale } from "@/api/backend/models";

export const languages: Record<
  Locale,
  {
    flag: string;
    label: string;
    muiLocale: Localization;
  }
> = {
  it: {
    flag: "🇮🇹",
    label: "Italiano",
    muiLocale: itIT,
  },
  en: {
    flag: "🇺🇸",
    label: "English",
    muiLocale: enUS,
  },
};
