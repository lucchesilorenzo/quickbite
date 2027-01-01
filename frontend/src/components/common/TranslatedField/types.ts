import { Locale } from "@/api/backend/models";

export type TranslatedValue = Partial<Record<Locale, string | null>>;
