import { Box, Stack, TextField, Typography } from "@mui/material";
import { TRegisterFormSchema } from "@rider/schemas/auth.schema";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";

export default function PersonalInfoNameSection() {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors },
  } = useFormContext<TRegisterFormSchema>();

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        {t("rider.register.whatsYourName")}
      </Typography>

      <Stack spacing={4}>
        <Controller
          name="first_name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              autoComplete="off"
              label={t("auth.name")}
              placeholder={t("common.exampleFirstName")}
              error={!!errors.first_name}
              helperText={
                errors.first_name?.message && (
                  <FormHelperTextError message={errors.first_name.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
            />
          )}
        />

        <Controller
          name="last_name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              label={t("auth.lastName")}
              placeholder={t("common.exampleLastName")}
              error={!!errors.last_name}
              helperText={
                errors.last_name?.message && (
                  <FormHelperTextError message={errors.last_name.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
            />
          )}
        />
      </Stack>
    </Box>
  );
}
