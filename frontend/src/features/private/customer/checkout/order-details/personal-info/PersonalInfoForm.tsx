import { useCheckout } from "@customer/contexts/CheckoutProvider";
import {
  TPersonalInfoFormSchema,
  personalInfoFormSchema,
} from "@customer/schemas/checkout.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, TextField } from "@mui/material";
import { MuiTelInput } from "mui-tel-input";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import { useAuth } from "@/contexts/AuthProvider";

type PersonalInfoFormProps = {
  setOpenPersonalInfoDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function PersonalInfoForm({
  setOpenPersonalInfoDialog,
}: PersonalInfoFormProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { checkoutData, restaurantId, setCheckoutData } = useCheckout();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(personalInfoFormSchema),
    defaultValues: {
      first_name:
        checkoutData[restaurantId].personal_info?.first_name ||
        user?.first_name ||
        "",
      last_name:
        checkoutData[restaurantId].personal_info?.last_name ||
        user?.last_name ||
        "",
      phone_number:
        checkoutData[restaurantId].personal_info?.phone_number ||
        user?.phone_number ||
        "",
    },
  });

  function onSubmit(data: TPersonalInfoFormSchema) {
    setCheckoutData((prev) => ({
      ...prev,
      [restaurantId]: {
        ...prev[restaurantId],
        personal_info: data,
      },
    }));
    setOpenPersonalInfoDialog(false);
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
        name="first_name"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            required
            autoComplete="off"
            label={t("auth.name")}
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

      <Controller
        name="phone_number"
        control={control}
        render={({ field }) => (
          <MuiTelInput
            {...field}
            required
            label={t("customer.profile.phoneNumber")}
            defaultCountry="IT"
            onlyCountries={["IT"]}
            forceCallingCode
            disableDropdown
            error={!!errors.phone_number}
            helperText={
              errors.phone_number?.message && (
                <FormHelperTextError message={errors.phone_number.message} />
              )
            }
          />
        )}
      />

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
