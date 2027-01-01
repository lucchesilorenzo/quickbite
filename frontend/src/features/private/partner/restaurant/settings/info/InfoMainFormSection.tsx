import { useState } from "react";

import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import PreviewIcon from "@mui/icons-material/Preview";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Divider,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useInfo } from "@partner/restaurant/settings/contexts/InfoProvider";
import { TRestaurantSettingsInfoFormSchema } from "@partner/schemas/restaurant-settings.schema";
import { MuiTelInput } from "mui-tel-input";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import PreviewImageDialog from "./PreviewImageDialog";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import TranslatedTextField from "@/components/common/TranslatedField/TranslatedTextField";
import VisuallyHiddenInput from "@/components/common/VisuallyHiddenInput";
import { useCategoryFilters } from "@/contexts/CategoryFiltersProvider";

export default function InfoMainFormSection() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();
  const { allCategories } = useCategoryFilters();
  const { editMode } = useInfo();

  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext<TRestaurantSettingsInfoFormSchema>();

  const [openPreviewImageDialog, setOpenPreviewImageDialog] = useState(false);
  const [previewImageFile, setPreviewImageFile] = useState<
    File | string | null
  >(null);

  const logo = watch("logo");
  const cover = watch("cover");

  function handlePreviewImage(
    type: "logo" | "cover",
    fileOrPath?: FileList | string | null,
  ) {
    if (fileOrPath && fileOrPath instanceof FileList && fileOrPath.length > 0) {
      setPreviewImageFile(fileOrPath[0]);
    } else if (typeof fileOrPath === "string") {
      setPreviewImageFile(
        type === "logo"
          ? restaurantData.data.logo_url
          : restaurantData.data.cover_url,
      );
    }

    setOpenPreviewImageDialog(true);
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
    <Stack spacing={2}>
      <Typography variant="h6">{t("partner.settings.mainInfo")}</Typography>

      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            required
            variant="filled"
            autoComplete="off"
            label={t("partner.settings.businessName")}
            error={!!errors.name}
            helperText={
              errors.name?.message && (
                <FormHelperTextError message={errors.name.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
            slotProps={{
              input: {
                readOnly: !editMode,
              },
            }}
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
            label={t("partner.settings.description")}
            placeholder={t("partner.menu.enterDescription")}
            multiline
            minRows={3}
            maxRows={5}
            readOnly={!editMode}
            variant="filled"
          />
        )}
      />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: "center" }}
      >
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              variant="filled"
              autoComplete="off"
              label={t("partner.settings.emailAddress")}
              error={!!errors.email}
              helperText={
                errors.email?.message && (
                  <FormHelperTextError message={errors.email.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
              slotProps={{
                input: {
                  readOnly: !editMode,
                },
              }}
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
              variant="filled"
              label={t("partner.settings.phoneNumber")}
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
              fullWidth
              sx={{ minWidth: 150 }}
              slotProps={{
                input: {
                  readOnly: !editMode,
                },
              }}
            />
          )}
        />
      </Stack>

      <Controller
        name="categories"
        control={control}
        render={({ field }) => (
          <Autocomplete
            multiple
            value={(allCategories ?? []).filter((c) =>
              field.value.includes(c.id),
            )}
            onChange={(_, value) => field.onChange(value.map((c) => c.id))}
            readOnly={!editMode}
            options={allCategories ?? []}
            getOptionLabel={(option) => option.name}
            slotProps={{
              popupIndicator: {
                sx: { display: editMode ? "block" : "none" },
              },
              listbox: {
                sx: {
                  maxHeight: 250,
                },
              },
            }}
            renderOption={(props, option, { selected }) => (
              <li {...props} key={option.id}>
                <Checkbox
                  icon={<CheckBoxOutlineBlankIcon fontSize="small" />}
                  checkedIcon={<CheckBoxIcon fontSize="small" />}
                  style={{ marginRight: 8 }}
                  checked={selected}
                />
                {option.name}
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                required
                label={t("partner.settings.categories")}
                placeholder={t("partner.settings.selectCategories")}
                variant="filled"
                error={!!errors.categories}
                helperText={
                  errors.categories?.message && (
                    <FormHelperTextError message={errors.categories.message} />
                  )
                }
              />
            )}
          />
        )}
      />

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <Stack direction="row" spacing={1}>
          <Controller
            name="logo"
            control={control}
            render={({ field }) => (
              <Button
                component="label"
                variant="contained"
                tabIndex={-1}
                startIcon={<CloudUploadIcon />}
                disabled={!editMode}
                sx={{ flex: 1 }}
              >
                {t("partner.settings.uploadLogo")}
                <VisuallyHiddenInput
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, field.onChange)}
                />
              </Button>
            )}
          />

          <Tooltip title={t("common.preview")}>
            <Box component="span">
              <IconButton
                disabled={!editMode || !logo || !logo.length}
                onClick={() => handlePreviewImage("logo", logo)}
              >
                <PreviewIcon />
              </IconButton>
            </Box>
          </Tooltip>
        </Stack>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: "none", sm: "block" } }}
        />

        <Stack direction="row" spacing={1}>
          <Controller
            name="cover"
            control={control}
            render={({ field }) => (
              <Button
                component="label"
                variant="contained"
                tabIndex={-1}
                startIcon={<CloudUploadIcon />}
                disabled={!editMode}
                sx={{ flex: 1 }}
              >
                {t("partner.settings.uploadCover")}
                <VisuallyHiddenInput
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, field.onChange)}
                />
              </Button>
            )}
          />

          <Tooltip title={t("common.preview")}>
            <Box component="span">
              <IconButton
                disabled={!editMode || !cover || !cover.length}
                onClick={() => handlePreviewImage("cover", cover)}
              >
                <PreviewIcon />
              </IconButton>
            </Box>
          </Tooltip>
        </Stack>
      </Stack>

      <PreviewImageDialog
        openPreviewImageDialog={openPreviewImageDialog}
        image={previewImageFile}
        setOpenPreviewImageDialog={setOpenPreviewImageDialog}
      />
    </Stack>
  );
}
