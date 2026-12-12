import { InputAdornment, Stack, TextField, Typography } from "@mui/material";
import { useFees } from "@partner/restaurant/settings/contexts/FeesProvider";
import { TRestaurantSettingsFeesFormSchema } from "@partner/schemas/restaurant-settings.schema";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";

export default function FeesFormDeliverySection() {
  const { t } = useTranslation();
  const { editMode } = useFees();

  const {
    control,
    formState: { errors },
  } = useFormContext<TRestaurantSettingsFeesFormSchema>();

  return (
    <Stack spacing={2}>
      <Typography variant="h6">{t("partner.settings.delivery")}</Typography>

      <Controller
        name="delivery_fee"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            variant="filled"
            autoComplete="off"
            label={t("partner.settings.deliveryFee")}
            error={!!errors.delivery_fee}
            helperText={
              errors.delivery_fee?.message && (
                <FormHelperTextError message={errors.delivery_fee.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
            slotProps={{
              input: {
                readOnly: !editMode,
                startAdornment: (
                  <InputAdornment position="start">€</InputAdornment>
                ),
              },
            }}
          />
        )}
      />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: "center" }}
      >
        <Controller
          name="min_delivery_time"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              variant="filled"
              autoComplete="off"
              label={t("partner.settings.minDeliveryTime")}
              error={!!errors.min_delivery_time}
              helperText={
                errors.min_delivery_time?.message && (
                  <FormHelperTextError
                    message={errors.min_delivery_time.message}
                  />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
              slotProps={{
                input: {
                  readOnly: !editMode,
                  endAdornment: (
                    <InputAdornment position="end">
                      {t("partner.settings.mins")}
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />

        <Typography
          variant="body1"
          sx={{ display: { xs: "none", sm: "block" } }}
        >
          -
        </Typography>

        <Controller
          name="max_delivery_time"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              variant="filled"
              autoComplete="off"
              label={t("partner.settings.maxDeliveryTime")}
              error={!!errors.max_delivery_time}
              helperText={
                errors.max_delivery_time?.message && (
                  <FormHelperTextError
                    message={errors.max_delivery_time.message}
                  />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
              slotProps={{
                input: {
                  readOnly: !editMode,
                  endAdornment: (
                    <InputAdornment position="end">
                      {t("partner.settings.mins")}
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />
      </Stack>
    </Stack>
  );
}
