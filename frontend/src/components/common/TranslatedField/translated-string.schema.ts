import z from "zod";

import { Locale } from "@/api/backend/models";

type TranslatedStringSchemaOptions = {
  maxLength: number;
  maxLengthKey: string;
  required?: boolean;
  requiredKey?: string;
};

/**
 * Schema for a translated text value: an object keyed by locale
 * (e.g. `{ en: "Pizza", it: "Pizza IT" }`).
 *
 * The default locale (`en`) key is always required (it can be an empty
 * string when the field is not `required`); other locales are optional.
 */
export function translatedStringSchema({
  maxLength,
  maxLengthKey,
  required = false,
  requiredKey,
}: TranslatedStringSchemaOptions) {
  const defaultValueSchema = required
    ? z
        .string()
        .trim()
        .min(1, requiredKey ?? "validation.required")
        .max(maxLength, maxLengthKey)
        .nullable()
        .refine((value) => value !== null, requiredKey ?? "validation.required")
    : z.string().trim().max(maxLength, maxLengthKey).nullable();

  const translationValueSchema = z
    .string()
    .trim()
    .max(maxLength, maxLengthKey)
    .nullish();

  const shape = Object.fromEntries(
    Object.values(Locale).map((locale) => [
      locale,
      locale === Locale.EN ? defaultValueSchema : translationValueSchema,
    ]),
  ) as {
    [K in Locale]: K extends typeof Locale.EN
      ? typeof defaultValueSchema
      : typeof translationValueSchema;
  };

  return z.object(shape);
}
