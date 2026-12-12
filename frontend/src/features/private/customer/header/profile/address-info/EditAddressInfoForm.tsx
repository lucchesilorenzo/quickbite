import { useUpdateAddressInfo } from "@customer/hooks/profile/useUpdateAddressInfo";
import {
  TEditAddressFormSchema,
  editAddressFormSchema,
} from "@customer/schemas/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, TextField } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import { useAuth } from "@/contexts/AuthProvider";

export default function EditAddressInfoForm() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const { mutate: updateAddressInfo, isPending: isUpdating } =
    useUpdateAddressInfo();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(editAddressFormSchema),
    defaultValues: {
      street_address: user?.street_address || "",
      building_number: user?.building_number || "",
      postcode: user?.postcode || "",
      city: user?.city || "",
      state: user?.state || "",
    },
  });

  function onSubmit(data: TEditAddressFormSchema) {
    updateAddressInfo(data);
  }

  return (
    <Stack
      component="form"
      autoComplete="off"
      noValidate
      spacing={4}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Controller
        name="street_address"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            autoComplete="off"
            required
            label={t("customer.profile.streetAddress")}
            error={!!errors.street_address}
            helperText={
              errors.street_address?.message && (
                <FormHelperTextError message={errors.street_address.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
          />
        )}
      />

      <Controller
        name="building_number"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            autoComplete="off"
            required
            label={t("customer.profile.buildingNumber")}
            error={!!errors.building_number}
            helperText={
              errors.building_number?.message && (
                <FormHelperTextError message={errors.building_number.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
          />
        )}
      />

      <Controller
        name="postcode"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            autoComplete="off"
            required
            label={t("customer.profile.postcode")}
            error={!!errors.postcode}
            helperText={
              errors.postcode?.message && (
                <FormHelperTextError message={errors.postcode.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
          />
        )}
      />

      <Controller
        name="city"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            autoComplete="off"
            required
            label={t("customer.profile.city")}
            error={!!errors.city}
            helperText={
              errors.city?.message && (
                <FormHelperTextError message={errors.city.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
          />
        )}
      />

      <Controller
        name="state"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            autoComplete="off"
            required
            label={t("customer.profile.state")}
            error={!!errors.state}
            helperText={
              errors.state?.message && (
                <FormHelperTextError message={errors.state.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
          />
        )}
      />

      <Button
        type="submit"
        loading={isSubmitting || isUpdating}
        loadingIndicator={t("common.editing")}
        variant="contained"
      >
        {t("customer.profile.editAddress")}
      </Button>
    </Stack>
  );
}
