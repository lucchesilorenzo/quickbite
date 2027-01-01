import { zodResolver } from "@hookform/resolvers/zod";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Box, Button, InputAdornment, Stack, TextField } from "@mui/material";
import { useMenu } from "@partner/contexts/MenuProvider";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useCreateMenuItem } from "@partner/hooks/restaurants/menu/items/useCreateMenuItem";
import {
  TAddMenuItemFormSchema,
  addMenuItemFormSchema,
} from "@partner/schemas/menu.schema";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Locale } from "@/api/backend/models";
import FormHelperTextError from "@/components/common/FormHelperTextError";
import TranslatedTextField from "@/components/common/TranslatedField/TranslatedTextField";
import VisuallyHiddenInput from "@/components/common/VisuallyHiddenInput";

type AddMenuItemFormProps = {
  setOpenAddMenuItemDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AddMenuItemForm({
  setOpenAddMenuItemDialog,
}: AddMenuItemFormProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();
  const { selectedMenuCategoryId } = useMenu();

  const { mutate: createMenuItem, isPending: isCreating } = useCreateMenuItem({
    restaurantId: restaurantData.data.id,
    menuCategoryId: selectedMenuCategoryId,
    setOpenAddMenuItemDialog,
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(addMenuItemFormSchema),
    defaultValues: {
      name: {
        [Locale.EN]: "",
      },
      description: {
        [Locale.EN]: "",
      },
      price: "",
      image: null,
    },
  });

  function onSubmit(data: TAddMenuItemFormSchema) {
    createMenuItem({
      name: { ...data.name, en: data.name.en ?? "" },
      description: data.description,
      price: Number(data.price),
      image: data.image ? data.image[0] : undefined,
    });
  }

  function handleFileUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    fieldOnChange: (value: FileList) => void,
  ) {
    if (e.target.files && e.target.files.length > 0) {
      fieldOnChange(e.target.files);
    }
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
            placeholder={t("partner.menu.enterMenuItemName")}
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
            minRows={4}
          />
        )}
      />

      <Controller
        name="price"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            required
            label={t("partner.menu.price")}
            placeholder={t("partner.menu.enterPrice")}
            error={!!errors.price}
            helperText={
              errors.price?.message && (
                <FormHelperTextError message={errors.price.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
            slotProps={{
              input: {
                endAdornment: <InputAdornment position="end">€</InputAdornment>,
              },
            }}
          />
        )}
      />

      <Box>
        <Controller
          name="image"
          control={control}
          render={({ field }) => (
            <Button
              component="label"
              variant="text"
              tabIndex={-1}
              startIcon={<CloudUploadIcon />}
            >
              {t("partner.menu.uploadImage")}

              <VisuallyHiddenInput
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, field.onChange)}
              />
            </Button>
          )}
        />
      </Box>

      <Button
        type="submit"
        loading={isSubmitting || isCreating}
        loadingIndicator={t("partner.menu.adding")}
        variant="contained"
      >
        {t("partner.menu.addMenuItem")}
      </Button>
    </Stack>
  );
}
