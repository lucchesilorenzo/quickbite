import { enUS as muiEnUS, itIT as muiItIT } from "@mui/material/locale";
import {
  enUS as dataGridEnUS,
  itIT as dataGridItIT,
} from "@mui/x-data-grid/locales";
import {
  enUS as datePickersEnUS,
  itIT as datePickersItIT,
} from "@mui/x-date-pickers/locales";
import { Locale as DateFnsLocale, enUS, it } from "date-fns/locale";

import { Locale } from "@/api/backend/models";

export const languages: Record<
  Locale,
  {
    flag: string;
    label: string;
    muiLocale: typeof muiItIT;
    dataGridLocale: typeof dataGridItIT;
    datePickersLocale: typeof datePickersItIT;
    dateFnsLocale: DateFnsLocale;
  }
> = {
  it: {
    flag: "🇮🇹",
    label: "Italiano",
    muiLocale: muiItIT,
    dataGridLocale: dataGridItIT,
    datePickersLocale: datePickersItIT,
    dateFnsLocale: it,
  },
  en: {
    flag: "🇺🇸",
    label: "English",
    muiLocale: muiEnUS,
    dataGridLocale: dataGridEnUS,
    datePickersLocale: datePickersEnUS,
    dateFnsLocale: enUS,
  },
};
