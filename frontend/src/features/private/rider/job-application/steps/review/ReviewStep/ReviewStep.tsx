import {
  Box,
  Checkbox,
  Divider,
  FormControlLabel,
  Stack,
  Typography,
} from "@mui/material";
import { TJobApplicationFormSchema } from "@rider/schemas/job-applications.schema";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import ContactInfoSection from "../sections/ContactInfoSection";
import ResumeSection from "../sections/ResumeSection";

import FormHelperTextError from "@/components/common/FormHelperTextError";

type ReviewStepProps = {
  onBack: (step: number) => void;
};

export default function ReviewStep({ onBack }: ReviewStepProps) {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors },
  } = useFormContext<TJobApplicationFormSchema>();

  return (
    <Box>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
          {t("rider.jobApplication.reviewYourApplication")}
        </Typography>

        <Typography variant="body1" sx={{ mb: 3 }}>
          {t("rider.jobApplication.cantEditAfterSubmit")}
        </Typography>
      </Box>

      <Stack spacing={2}>
        <ContactInfoSection onBack={onBack} />
        <ResumeSection onBack={onBack} />
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={2}>
        <Controller
          name="declaration_accepted_at"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Checkbox
                  checked={field.value}
                  onChange={field.onChange}
                  sx={{ pl: 0, py: 0 }}
                />
              }
              label={t("rider.jobApplication.declaration")}
              slotProps={{
                typography: { variant: "body2" },
              }}
            />
          )}
        />

        {errors.declaration_accepted_at?.message && (
          <FormHelperTextError
            message={errors.declaration_accepted_at.message}
          />
        )}
      </Stack>
    </Box>
  );
}
