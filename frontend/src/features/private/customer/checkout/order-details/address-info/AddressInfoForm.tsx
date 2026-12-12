import { useCheckout } from "@customer/contexts/CheckoutProvider";
import {
  TAddressInfoFormSchema,
  addressInfoFormSchema,
} from "@customer/schemas/checkout.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, TextField } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import { useAuth } from "@/contexts/AuthProvider";

type AddressInfoFormProps = {
  setOpenAddressInfoDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AddressInfoForm({
  setOpenAddressInfoDialog,
}: AddressInfoFormProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { checkoutData, restaurantId, setCheckoutData } = useCheckout();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(addressInfoFormSchema),
    defaultValues: {
      street_address:
        checkoutData[restaurantId].address_info.street_address ||
        user?.street_address ||
        "",
      building_number:
        checkoutData[restaurantId].address_info.building_number ||
        user?.building_number ||
        "",
      postcode:
        checkoutData[restaurantId].address_info.postcode ||
        user?.postcode ||
        "",
      city: checkoutData[restaurantId].address_info.city || user?.city || "",
      state: checkoutData[restaurantId].address_info.state || user?.state || "",
    },
  });

  function onSubmit(data: TAddressInfoFormSchema) {
    setCheckoutData((prev) => ({
      ...prev,
      [restaurantId]: {
        ...prev[restaurantId],
        address_info: data,
      },
    }));
    setOpenAddressInfoDialog(false);
  }

  return (
    <Stack
      component="form"
      autoComplete="off"
      noValidate
      spacing={4}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 4, sm: 2 }}>
        <Controller
          name="street_address"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              autoComplete="off"
              label={t("customer.profile.streetAddress")}
              error={!!errors.street_address}
              helperText={
                errors.street_address?.message && (
                  <FormHelperTextError
                    message={errors.street_address.message}
                  />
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
              required
              label={t("customer.profile.buildingNumber")}
              error={!!errors.building_number}
              helperText={
                errors.building_number?.message && (
                  <FormHelperTextError
                    message={errors.building_number.message}
                  />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
            />
          )}
        />
      </Stack>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 4, sm: 2 }}>
        <Controller
          name="postcode"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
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
      </Stack>

      <Button
        type="submit"
        loading={isSubmitting}
        loadingIndicator={t("common.saving")}
        variant="contained"
      >
        {t("common.save")}
      </Button>
    </Stack>
  );
}
