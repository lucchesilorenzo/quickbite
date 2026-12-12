import { useUpdatePersonalInfo } from "@customer/hooks/profile/useUpdatePersonalInfo";
import {
  TEditEmailFormSchema,
  editEmailFormSchema,
} from "@customer/schemas/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, TextField } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import { useAuth } from "@/contexts/AuthProvider";

export default function EditPersonalInfoEmailForm() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { mutate: updateEmail, isPending: isUpdating } =
    useUpdatePersonalInfo();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors, isDirty },
  } = useForm({
    resolver: zodResolver(editEmailFormSchema),
    defaultValues: {
      email: user?.email || "",
    },
  });

  function onSubmit(data: TEditEmailFormSchema) {
    updateEmail(data);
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
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="email"
            autoComplete="off"
            required
            label={t("auth.email")}
            error={!!errors.email}
            helperText={
              errors.email?.message && (
                <FormHelperTextError message={errors.email.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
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
          {t("customer.profile.editEmail")}
        </Button>
      )}
    </Stack>
  );
}
