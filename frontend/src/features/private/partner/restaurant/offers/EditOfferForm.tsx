import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useUpdateOffer } from "@partner/hooks/restaurants/offers/useUpdateOffer";
import {
  TRestaurantSettingsOffersFormSchema,
  restaurantSettingsOffersFormSchema,
} from "@partner/schemas/restaurant-settings.schema";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { OfferResource } from "@/api/backend/models";
import FormHelperTextError from "@/components/common/FormHelperTextError";
import { discountRates } from "@/features/private/partner/lib/data/offers.data";

type EditOfferFormProps = {
  offer: OfferResource;
  setOpenEditOfferDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditOfferForm({
  offer,
  setOpenEditOfferDialog,
}: EditOfferFormProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: updateOffer, isPending: isUpdating } = useUpdateOffer({
    restaurantId: restaurantData.data.id,
    offerId: offer.id,
    setOpenEditOfferDialog,
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(
      restaurantSettingsOffersFormSchema(restaurantData.data.min_amount),
    ),
    defaultValues: {
      discount_rate: offer.discount_rate,
      min_discount_amount: offer.min_discount_amount,
    },
  });

  function onSubmit(data: TRestaurantSettingsOffersFormSchema) {
    if (data.discount_rate === "") return;

    updateOffer({
      discount_rate: data.discount_rate,
      min_discount_amount: data.min_discount_amount,
    });
  }

  return (
    <Stack
      component="form"
      autoComplete="off"
      noValidate
      spacing={4}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Stack direction="row" spacing={2}>
        <Controller
          name="discount_rate"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.discount_rate} required>
              <InputLabel>{t("partner.offers.discountRate")}</InputLabel>

              <Select {...field} label={t("partner.offers.discountRate")}>
                {discountRates.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>

              <Box sx={{ mt: 1 }}>
                {errors.discount_rate?.message && (
                  <FormHelperTextError message={errors.discount_rate.message} />
                )}
              </Box>
            </FormControl>
          )}
        />

        <Controller
          name="min_discount_amount"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              label={t("partner.offers.minimumDiscountAmount")}
              placeholder={t("partner.offers.enterMinimumDiscountAmount")}
              error={!!errors.min_discount_amount}
              helperText={
                errors.min_discount_amount?.message && (
                  <FormHelperTextError
                    message={errors.min_discount_amount.message}
                  />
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
        loading={isSubmitting || isUpdating}
        loadingIndicator={t("partner.offers.editing")}
        variant="contained"
      >
        {t("partner.offers.editOffer")}
      </Button>
    </Stack>
  );
}
