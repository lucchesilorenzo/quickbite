import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, TextField } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useCreateMenuCategory } from "@partner/hooks/restaurants/menu/categories/useCreateMenuCategory";
import {
  TAddMenuCategoryFormSchema,
  addMenuCategoryFormSchema,
} from "@partner/schemas/menu.schema";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";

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
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(addMenuCategoryFormSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  function onSubmit(data: TAddMenuCategoryFormSchema) {
    createMenuCategory(data);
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
        render={({ field }) => (
          <TextField
            {...field}
            required
            label={t("partner.menu.name")}
            placeholder={t("partner.menu.enterMenuCategoryName")}
            error={!!errors.name}
            helperText={
              errors.name?.message && (
                <FormHelperTextError message={errors.name.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
          />
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            multiline
            minRows={3}
            label={t("partner.menu.description")}
            placeholder={t("partner.menu.enterDescription")}
            error={!!errors.description}
            helperText={
              errors.description?.message && (
                <FormHelperTextError message={errors.description.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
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
