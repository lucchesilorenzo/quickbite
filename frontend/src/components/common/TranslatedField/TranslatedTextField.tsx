import { useMemo, useState } from "react";

import { Box, Stack, TextField, TextFieldProps } from "@mui/material";
import { FieldError } from "react-hook-form";
import { useTranslation } from "react-i18next";

import LanguageSwitchPicker from "./LanguageSwitchPicker";
import { TranslatedValue } from "./types";

import { Locale } from "@/api/backend/models";
import FormHelperTextError from "@/components/common/FormHelperTextError";
import { languages } from "@/lib/data/languages.data";

type TranslatedTextFieldProps = {
  value?: TranslatedValue;
  onChange: (value: TranslatedValue) => void;
  onBlur?: () => void;
  error?: FieldError | Record<string, FieldError | undefined>;
  label: string;
  required?: boolean;
  placeholder?: string;
  multiline?: boolean;
  minRows?: number;
  maxRows?: number;
  rows?: number;
  readOnly?: boolean;
  fullWidth?: boolean;
  variant?: TextFieldProps["variant"];
  sx?: TextFieldProps["sx"];
};

export default function TranslatedTextField({
  value,
  onChange,
  onBlur,
  error,
  label,
  required = false,
  placeholder,
  multiline = false,
  minRows,
  maxRows,
  rows,
  readOnly = false,
  fullWidth = true,
  variant,
  sx,
}: TranslatedTextFieldProps) {
  const { t } = useTranslation();

  const [activeLocale, setActiveLocale] = useState<Locale>(Locale.EN);

  const currentValue = value?.[activeLocale] ?? "";

  const localeError = useMemo(() => {
    if (!error) return undefined;

    // Flat FieldError applies to the default locale only;
    // nested errors are keyed by locale (e.g. `description.it`).
    if ("type" in error) {
      return error as FieldError;
    }

    const nestedErrors = error as Record<string, FieldError | undefined>;
    const activeError = nestedErrors[activeLocale];

    if (activeError) return activeError;

    // Fall back to the default locale (`en`) error so that an invalid
    // default value is still reported while editing other locales.
    if (nestedErrors[Locale.EN]) {
      return {
        type: "custom",
        message: t("validation.defaultLanguageRequired", {
          language: languages[Locale.EN].label,
        }),
      };
    }

    return undefined;
  }, [error, activeLocale, t]);

  function handleChange(newValue: string) {
    onChange({ ...(value ?? {}), [activeLocale]: newValue });
  }

  return (
    <Box>
      <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
        <LanguageSwitchPicker
          value={activeLocale}
          onChange={setActiveLocale}
          disabled={readOnly}
        />
      </Stack>

      <TextField
        value={currentValue}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={onBlur}
        required={required}
        variant={variant}
        autoComplete="off"
        label={label}
        placeholder={placeholder}
        error={!!localeError}
        helperText={
          localeError?.message && (
            <FormHelperTextError message={localeError.message} />
          )
        }
        fullWidth={fullWidth}
        sx={sx ?? { minWidth: 150 }}
        multiline={multiline}
        minRows={minRows}
        maxRows={maxRows}
        rows={rows}
        slotProps={{
          input: {
            readOnly,
          },
        }}
      />
    </Box>
  );
}
