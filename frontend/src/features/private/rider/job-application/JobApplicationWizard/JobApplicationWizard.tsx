import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Container } from "@mui/material";
import { steps } from "@rider/lib/data/job-application-wizard/steps.data";
import { useNotifications } from "@toolpad/core/useNotifications";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { useJobApplication } from "../../contexts/JobApplicationProvider";
import { useCreateJobApplication } from "../../hooks/job-posts/job-applications/useCreateJobApplication";
import {
  TJobApplicationFormSchema,
  jobApplicationFormSchema,
} from "../../schemas/job-applications.schema";
import Stepper from "../Stepper";

export default function JobApplicationWizard() {
  const { t } = useTranslation();
  const { jobPostData } = useJobApplication();

  const { mutate: createJobApplication, isPending: isApplying } =
    useCreateJobApplication({ jobPostId: jobPostData?.data.id });

  const [activeStep, setActiveStep] = useState(0);

  const navigate = useNavigate();
  const notifications = useNotifications();

  const methods = useForm({
    resolver: zodResolver(jobApplicationFormSchema),
    mode: "onChange",
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone_number: "",
      resume: "",
      declaration_accepted_at: false,
    },
  });

  function onSubmit(data: TJobApplicationFormSchema) {
    const files =
      data.resume instanceof FileList
        ? Array.from(data.resume)
        : Array.isArray(data.resume)
          ? data.resume
          : [];

    if (!files[0]) return;

    createJobApplication({
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      phone_number: data.phone_number,
      resume: files[0],
      declaration_accepted_at: data.declaration_accepted_at,
    });
  }

  async function handleNext() {
    const isValid = await methods.trigger(steps[activeStep].fields);
    if (!isValid) return;

    setActiveStep((prev) => prev + 1);
  }

  function handleBack(step: number) {
    setActiveStep((prev) => prev - step);
  }

  if (jobPostData?.data.already_applied) {
    navigate("/rider/job-posts", { replace: true });

    notifications.show(t("rider.jobApplication.alreadyApplied"), {
      key: "rider-job-application-already-applied",
      severity: "error",
    });
  }

  return (
    <FormProvider {...methods}>
      <Container maxWidth="sm" sx={{ my: 4 }}>
        <Stepper
          activeStep={activeStep}
          isApplying={isApplying}
          onNext={handleNext}
          onBack={handleBack}
          onSubmit={onSubmit}
        />
      </Container>
    </FormProvider>
  );
}
