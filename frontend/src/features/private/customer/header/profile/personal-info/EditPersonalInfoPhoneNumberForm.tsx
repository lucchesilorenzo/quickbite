import { useUpdatePersonalInfo } from "@customer/hooks/profile/useUpdatePersonalInfo";
import {
  TEditPhoneNumberFormSchema,
  editPhoneNumberFormSchema,
} from "@customer/schemas/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import { MuiTelInput } from "mui-tel-input";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import { useAuth } from "@/contexts/AuthProvider";

export default function EditPersonalInfoPhoneNumberForm() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const { mutate: updatePhoneNumber, isPending: isUpdating } =
    useUpdatePersonalInfo();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors, isDirty },
  } = useForm({
    resolver: zodResolver(editPhoneNumberFormSchema),
    defaultValues: {
      phone_number: user?.phone_number || "",
    },
  });

  function onSubmit(data: TEditPhoneNumberFormSchema) {
    updatePhoneNumber(data);
  }

  return (
    <Stack
      component="form"
      autoComplete="off"
      noValidate
      spacing={2}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Controller
        name="phone_number"
        control={control}
        render={({ field }) => (
          <MuiTelInput
            {...field}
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

      {isDirty && (
        <Button
          type="submit"
          loading={isSubmitting || isUpdating}
          loadingIndicator={t("common.editing")}
          variant="contained"
        >
          {t("customer.profile.editPhoneNumber")}
        </Button>
      )}
    </Stack>
  );
}
