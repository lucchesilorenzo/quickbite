import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import { Box, Button, Stack, Typography } from "@mui/material";
import { TJobApplicationFormSchema } from "@rider/schemas/job-applications.schema";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import ResumePreview from "../ResumePreview";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import VisuallyHiddenInput from "@/components/common/VisuallyHiddenInput";

export default function ResumeStep() {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors },
  } = useFormContext<TJobApplicationFormSchema>();

  function handleFileUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    fieldOnChange: (value: FileList) => void,
  ) {
    if (e.target.files && e.target.files.length > 0) {
      fieldOnChange(e.target.files);
    }
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        {t("rider.jobApplication.addYourResume")}
      </Typography>

      <ResumePreview />

      <Stack spacing={2}>
        <Controller
          name="resume"
          control={control}
          render={({ field }) => (
            <Button
              component="label"
              variant="outlined"
              tabIndex={-1}
              fullWidth
              startIcon={<UploadFileOutlinedIcon />}
            >
              {field.value.length > 0
                ? t("common.uploadNewFile")
                : t("common.uploadFile")}
              <VisuallyHiddenInput
                type="file"
                aria-label={t("rider.jobApplication.uploadResume")}
                accept="application/pdf"
                onChange={(e) => handleFileUpload(e, field.onChange)}
              />
            </Button>
          )}
        />

        {errors.resume?.message && (
          <FormHelperTextError message={errors.resume.message} />
        )}
      </Stack>
    </Box>
  );
}
