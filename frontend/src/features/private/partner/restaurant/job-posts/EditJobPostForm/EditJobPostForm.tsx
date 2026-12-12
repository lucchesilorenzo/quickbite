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
import { useUpdateJobPost } from "@partner/hooks/restaurants/job-posts/useUpdateJobPost";
import {
  TEditJobPostFormSchema,
  TEditJobPostFormValues,
  editJobPostFormSchema,
} from "@partner/schemas/job-posts.schema";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import JobPostEditor from "../job-description-editor/JobPostEditor";

import {
  EmploymentType,
  JobPostResource,
  JobPostStatus,
  VehicleType,
} from "@/api/backend/models";
import FormHelperTextError from "@/components/common/FormHelperTextError";
import {
  employmentTypes,
  jobPostStatuses,
} from "@/features/private/shared/lib/data/job-posts.data";
import { vehicles } from "@/features/private/shared/lib/data/vehicles.data";

type EditJobPostFormProps = {
  jobPost?: JobPostResource;
  setOpenEditJobPostDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditJobPostForm({
  jobPost,
  setOpenEditJobPostDialog,
}: EditJobPostFormProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: updateJobPost, isPending: isUpdating } = useUpdateJobPost({
    restaurantId: restaurantData.data.id,
    jobPostId: jobPost?.id,
    setOpenEditJobPostDialog,
  });

  const {
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm<
    TEditJobPostFormValues,
    Record<string, never>,
    TEditJobPostFormSchema
  >({
    resolver: zodResolver(editJobPostFormSchema),
    defaultValues: {
      title: jobPost?.title || "",
      description_html: jobPost?.description_html || "",
      description_text: jobPost?.description_text || "",
      status: jobPost?.status || "",
      employment_type: jobPost?.employment_type || "",
      vehicle_type: jobPost?.vehicle_type || "",
      salary: jobPost?.salary?.toString() || "",
    },
  });

  function onSubmit(data: TEditJobPostFormSchema) {
    updateJobPost({
      ...data,
      employment_type: data.employment_type as EmploymentType,
      vehicle_type: data.vehicle_type as VehicleType,
      status: data.status as JobPostStatus,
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
          name="status"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.status} required>
              <InputLabel id="status-label">
                {t("partner.jobPosts.status")}
              </InputLabel>

              <Select
                {...field}
                labelId="status-label"
                id="status"
                label={t("partner.jobPosts.status")}
              >
                {jobPostStatuses.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {t(option.label)}
                  </MenuItem>
                ))}
              </Select>

              <Box sx={{ mt: 1 }}>
                {errors.status?.message && (
                  <FormHelperTextError message={errors.status.message} />
                )}
              </Box>
            </FormControl>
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
        loading={isSubmitting || isUpdating}
        loadingIndicator={t("common.editing")}
        variant="contained"
      >
        {t("partner.jobPosts.editJobPost")}
      </Button>
    </Stack>
  );
}
