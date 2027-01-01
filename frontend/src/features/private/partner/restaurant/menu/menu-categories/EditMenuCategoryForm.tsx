import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useUpdateMenuCategory } from "@partner/hooks/restaurants/menu/categories/useUpdateMenuCategory";
import {
  TEditMenuCategoryFormSchema,
  editMenuCategoryFormSchema,
} from "@partner/schemas/menu.schema";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { PartnerMenuCategoryResource } from "@/api/backend/models";
import TranslatedTextField from "@/components/common/TranslatedField/TranslatedTextField";

type EditMenuCategoryFormProps = {
  menuCategory: PartnerMenuCategoryResource;
  setOpenEditMenuCategoryDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditMenuCategoryForm({
  menuCategory,
  setOpenEditMenuCategoryDialog,
}: EditMenuCategoryFormProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: updateMenuCategory, isPending: isUpdating } =
    useUpdateMenuCategory({
      restaurantId: restaurantData.data.id,
      menuCategoryId: menuCategory.id,
      setOpenEditMenuCategoryDialog,
    });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<TEditMenuCategoryFormSchema>({
    resolver: zodResolver(editMenuCategoryFormSchema),
    defaultValues: {
      name: menuCategory.name_translations,
      description: menuCategory.description_translations,
    },
  });

  function onSubmit(data: TEditMenuCategoryFormSchema) {
    updateMenuCategory({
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
        loading={isSubmitting || isUpdating}
        loadingIndicator={t("common.saving")}
        variant="contained"
      >
        {t("common.save")}
      </Button>
    </Stack>
  );
}
