import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import {
  Box,
  MobileStepper,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import Button from "@mui/material/Button";
import { TJobApplicationFormSchema } from "@rider/schemas/job-applications.schema";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import RestaurantInfoPanel from "../RestaurantInfoPanel";
import ContactInfoStep from "../steps/contact-info/ContactInfoStep";
import ResumeStep from "../steps/resume/ResumeStep";
import ReviewStep from "../steps/review/ReviewStep";

import { steps } from "@/features/private/rider/lib/data/job-application-wizard/steps.data";

type StepperProps = {
  activeStep: number;
  isApplying: boolean;
  onNext: () => void;
  onBack: (step: number) => void;
  onSubmit: (data: TJobApplicationFormSchema) => void;
};

export default function Stepper({
  activeStep,
  isApplying,
  onNext,
  onBack,
  onSubmit,
}: StepperProps) {
  const { t } = useTranslation();
  const {
    handleSubmit,
    formState: { isSubmitting },
  } = useFormContext<TJobApplicationFormSchema>();

  const isPending = isApplying || isSubmitting;
  const isLastStep = activeStep === steps.length - 1;
  const progress = Math.round(((activeStep + 1) / steps.length) * 100);
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

  return (
    <Stack spacing={2}>
      <RestaurantInfoPanel />

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Box sx={{ mb: 1 }}>
          <Typography
            variant="caption"
            component="div"
            sx={{ textAlign: "center" }}
          >
            {progress}%
          </Typography>

          <MobileStepper
            variant="progress"
            steps={steps.length}
            position="static"
            activeStep={activeStep}
            nextButton={
              <Button
                endIcon={<KeyboardArrowRight />}
                size={isMobile ? "small" : "medium"}
                onClick={onNext}
                disabled={isLastStep}
              >
                {t("common.next")}
              </Button>
            }
            backButton={
              <Button
                startIcon={<KeyboardArrowLeft />}
                size={isMobile ? "small" : "medium"}
                onClick={() => onBack(1)}
                disabled={activeStep === 0}
              >
                {t("common.back")}
              </Button>
            }
          />
        </Box>

        <Stack
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          autoComplete="off"
          noValidate
        >
          {activeStep === 0 && <ContactInfoStep />}
          {activeStep === 1 && <ResumeStep />}
          {activeStep === 2 && <ReviewStep onBack={onBack} />}

          {isLastStep && (
            <Box sx={{ mt: 2, textAlign: "center" }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{ px: 5, fontWeight: 700 }}
                loading={isPending}
                loadingIndicator={t("rider.jobApplication.submitting")}
              >
                {t("rider.jobApplication.submitYourApplication")}
              </Button>
            </Box>
          )}
        </Stack>
      </Paper>
    </Stack>
  );
}
