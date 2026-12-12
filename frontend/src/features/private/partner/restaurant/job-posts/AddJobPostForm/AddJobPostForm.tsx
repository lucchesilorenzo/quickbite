import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useCreateJobPost } from "@partner/hooks/restaurants/job-posts/useCreateJobPost";
import {
  TAddJobPostFormSchema,
  TAddJobPostFormValues,
  addJobPostFormSchema,
} from "@partner/schemas/job-posts.schema";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import JobPostEditor from "../job-description-editor/JobPostEditor";

import { EmploymentType, VehicleType } from "@/api/backend/models";
import FormHelperTextError from "@/components/common/FormHelperTextError";
import { employmentTypes } from "@/features/private/shared/lib/data/job-posts.data";
import { vehicles } from "@/features/private/shared/lib/data/vehicles.data";

type AddJobPostFormProps = {
  setOpenAddJobPostDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AddJobPostForm({
  setOpenAddJobPostDialog,
}: AddJobPostFormProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: createJobPost, isPending: isCreating } = useCreateJobPost({
    restaurantId: restaurantData.data.id,
    setOpenAddJobPostDialog,
  });

  const {
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm<
    TAddJobPostFormValues,
    Record<string, never>,
    TAddJobPostFormSchema
  >({
    resolver: zodResolver(addJobPostFormSchema),
    defaultValues: {
      title: "",
      description_html: "",
      description_text: "",
      employment_type: "",
      vehicle_type: "",
      salary: "",
    },
  });

  function onSubmit(data: TAddJobPostFormSchema) {
    createJobPost({
      ...data,
      employment_type: data.employment_type as EmploymentType,
      vehicle_type: data.vehicle_type as VehicleType,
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
      <Stack spacing={2}>
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              label={t("partner.jobPosts.title")}
              placeholder={t("common.enterTitle")}
              error={!!errors.title}
              helperText={
                errors.title?.message && (
                  <FormHelperTextError message={errors.title.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
            />
          )}
        />

        <Controller
          name="description_html"
          control={control}
          render={({ field }) => (
            <JobPostEditor
              value={field.value}
              onChange={field.onChange}
              descriptionError={errors.description_text?.message}
              setValue={setValue}
            />
          )}
        />

        <Controller
          name="employment_type"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.employment_type} required>
              <InputLabel id="employment-type-label">
                {t("partner.jobPosts.employmentType")}
              </InputLabel>

              <Select
                {...field}
                labelId="employment-type-label"
                id="employment-type"
                label={t("partner.jobPosts.employmentType")}
              >
                {employmentTypes.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {t(option.label)}
                  </MenuItem>
                ))}
              </Select>

              <Box sx={{ mt: 1 }}>
                {errors.employment_type?.message && (
                  <FormHelperTextError
                    message={errors.employment_type.message}
                  />
                )}
              </Box>
            </FormControl>
          )}
        />

        <Controller
          name="vehicle_type"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.vehicle_type} required>
              <InputLabel id="vehicle-type-label">
                {t("partner.jobPosts.vehicleType")}
              </InputLabel>

              <Select
                {...field}
                labelId="vehicle-type-label"
                id="vehicle-type"
                label={t("partner.jobPosts.vehicleType")}
              >
                {vehicles.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {t(option.label)}
                  </MenuItem>
                ))}
              </Select>

              <Box sx={{ mt: 1 }}>
                {errors.vehicle_type?.message && (
                  <FormHelperTextError message={errors.vehicle_type.message} />
                )}
              </Box>
            </FormControl>
          )}
        />

        <Controller
          name="salary"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label={t("partner.jobPosts.salary")}
              placeholder={t("common.enterSalary")}
              error={!!errors.salary}
              helperText={
                errors.salary?.message && (
                  <FormHelperTextError message={errors.salary.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">€</InputAdornment>
                  ),
                },
              }}
            />
          )}
        />
      </Stack>

      <Button
        type="submit"
        loading={isSubmitting || isCreating}
        loadingIndicator={t("common.adding")}
        variant="contained"
      >
        {t("partner.jobPosts.addJobPost")}
      </Button>
    </Stack>
  );
}
