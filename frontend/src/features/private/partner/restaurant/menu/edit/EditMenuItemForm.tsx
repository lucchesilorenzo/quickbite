import { zodResolver } from "@hookform/resolvers/zod";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import {
  Box,
  Button,
  FormControl,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useUpdateMenuItem } from "@partner/hooks/restaurants/menu/items/useUpdateMenuItem";
import {
  TEditMenuItemFormSchema,
  editMenuItemFormSchema,
} from "@partner/schemas/menu.schema";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { MenuItemResource } from "@/api/backend/models";
import AntSwitch from "@/components/common/AntSwitch";
import FormHelperTextError from "@/components/common/FormHelperTextError";
import VisuallyHiddenInput from "@/components/common/VisuallyHiddenInput";

type EditMenuItemFormProps = {
  menuItem: MenuItemResource;
  setOpenEditMenuItemDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditMenuItemForm({
  menuItem,
  setOpenEditMenuItemDialog,
}: EditMenuItemFormProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: updateMenuItem, isPending: isUpdating } = useUpdateMenuItem({
    restaurantId: restaurantData.data.id,
    menuItemId: menuItem.id,
    setOpenEditMenuItemDialog,
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(editMenuItemFormSchema),
    defaultValues: {
      name: menuItem.name,
      description: menuItem.description || "",
      price: menuItem.price,
      image: null,
      is_available: menuItem.is_available,
    },
  });

  function onSubmit(data: TEditMenuItemFormSchema) {
    updateMenuItem({
      name: data.name,
      description: data.description,
      price: Number(data.price),
      image: data.image ? data.image[0] : undefined,
      is_available: (data.is_available ? "1" : "0") as unknown as boolean,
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
        render={({ field }) => (
          <TextField
            {...field}
            required
            label={t("partner.menu.name")}
            placeholder={t("partner.menu.enterMenuItemName")}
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
            rows={4}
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

      <Controller
        name="is_available"
        control={control}
        render={({ field }) => (
          <FormControl error={!!errors.is_available}>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
              {t("partner.menu.isAvailable", { name: menuItem.name })}
            </Typography>

            <Stack direction="row" spacing={1}>
              <Typography variant="body2">{t("partner.menu.yesNo")}</Typography>

              <AntSwitch
                {...field}
                checked={field.value}
                onChange={field.onChange}
              />
            </Stack>

            {errors.is_available?.message && (
              <FormHelperTextError message={errors.is_available.message} />
            )}
          </FormControl>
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
        loading={isSubmitting || isUpdating}
        loadingIndicator={t("partner.menu.editing")}
        variant="contained"
      >
        {t("partner.menu.editMenuItem")}
      </Button>
    </Stack>
  );
}
