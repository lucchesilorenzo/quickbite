import { format } from "date-fns";
import { type Locale as DateFnsLocale, enGB, it } from "date-fns/locale";

import { UserResource } from "@/api/backend/models";
import i18n from "@/lib/i18n";

export function generateSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}

export function capitalize(text: string) {
  return text[0].toUpperCase() + text.slice(1).toLowerCase();
}

export function truncateWords(text: string, wordCount: number) {
  const words = text.split(" ");

  return words.length > wordCount
    ? words.slice(0, wordCount).join(" ") + "..."
    : text;
}

export function getDateLocale(): DateFnsLocale {
  return i18n.resolvedLanguage === "it" ? it : enGB;
}

export function formatCurrency(price: number) {
  return new Intl.NumberFormat(i18n.resolvedLanguage, {
    style: "currency",
    currency: "EUR",
  }).format(price);
}

export function formatNumber(
  value: number,
  options?: Intl.NumberFormatOptions,
) {
  return new Intl.NumberFormat(i18n.resolvedLanguage, options).format(value);
}

export function formatLocalizedDate(
  date: Date | number | string,
  formatString: string,
) {
  return format(date, formatString, { locale: getDateLocale() });
}

export function formatAddress(address?: Partial<UserResource | null>) {
  if (
    !address?.street_address ||
    !address?.building_number ||
    !address?.postcode ||
    !address?.city ||
    !address?.state
  ) {
    return null;
  }

  return `${address.street_address} ${address.building_number}, ${address.postcode} ${address.city}, ${address.state}`;
}
