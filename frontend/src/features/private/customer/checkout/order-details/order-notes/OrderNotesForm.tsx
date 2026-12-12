import { useCheckout } from "@customer/contexts/CheckoutProvider";
import {
  TOrderNotesFormSchema,
  orderNotesFormSchema,
} from "@customer/schemas/checkout.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, TextField } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";

type OrderNotesFormProps = {
  setOpenOrderNotesDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function OrderNotesForm({
  setOpenOrderNotesDialog,
}: OrderNotesFormProps) {
  const { t } = useTranslation();

  const { checkoutData, restaurantId, setCheckoutData } = useCheckout();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(orderNotesFormSchema),
    defaultValues: {
      notes: checkoutData[restaurantId].notes || "",
    },
  });

  function onSubmit(data: TOrderNotesFormSchema) {
    setCheckoutData((prev) => ({
      ...prev,
      [restaurantId]: {
        ...prev[restaurantId],
        ...data,
      },
    }));
    setOpenOrderNotesDialog(false);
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
        name="notes"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            multiline
            autoComplete="off"
            label={t("customer.checkout.addNote")}
            placeholder={t("customer.checkout.notePlaceholder")}
            maxRows={4}
            error={!!errors.notes}
            helperText={
              errors.notes?.message && (
                <FormHelperTextError message={errors.notes.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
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
