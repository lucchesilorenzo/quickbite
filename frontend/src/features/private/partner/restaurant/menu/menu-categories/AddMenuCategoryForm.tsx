import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useCreateMenuCategory } from "@partner/hooks/restaurants/menu/categories/useCreateMenuCategory";
import {
  TAddMenuCategoryFormSchema,
  addMenuCategoryFormSchema,
} from "@partner/schemas/menu.schema";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Locale } from "@/api/backend/models";
import TranslatedTextField from "@/components/common/TranslatedField/TranslatedTextField";

type AddMenuCategoryFormProps = {
  setOpenAddMenuCategoryDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AddMenuCategoryForm({
  setOpenAddMenuCategoryDialog,
}: AddMenuCategoryFormProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: createMenuCategory, isPending: isCreating } =
    useCreateMenuCategory({
      restaurantId: restaurantData.data.id,
      setOpenAddMenuCategoryDialog,
    });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(addMenuCategoryFormSchema),
    defaultValues: {
      name: {
        [Locale.EN]: "",
      },
      description: {
        [Locale.EN]: "",
      },
    },
  });

  function onSubmit(data: TAddMenuCategoryFormSchema) {
    createMenuCategory({
      ...data,
      name: { ...data.name, en: data.name.en ?? "" },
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
      <Controller
        name="name"
        control={control}
        render={({ field, fieldState }) => (
          <TranslatedTextField
            required
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error}
            label={t("partner.menu.name")}
            placeholder={t("partner.menu.enterMenuCategoryName")}
          />
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <TranslatedTextField
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error}
            label={t("partner.menu.description")}
            placeholder={t("partner.menu.enterDescription")}
            multiline
            minRows={3}
          />
        )}
      />

      <Button
        type="submit"
        loading={isSubmitting || isCreating}
        loadingIndicator={t("common.saving")}
        variant="contained"
      >
        {t("common.save")}
      </Button>
    </Stack>
  );
}
