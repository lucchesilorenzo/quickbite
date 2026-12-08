import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Container } from "@mui/material";
import { useRegister } from "@rider/hooks/auth/useRegister";
import { steps } from "@rider/lib/data/register-wizard/steps.data";
import {
  TRegisterFormSchema,
  registerFormSchema,
} from "@rider/schemas/auth.schema";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import Stepper from "../Stepper";
import MobileStepper from "../mobile/MobileStepper";

export default function RegisterWizard() {
  const { i18n } = useTranslation();

  const { mutate: registerRider, isPending: isRegistering } = useRegister();

  const [defaultValues] = useState<
    Omit<TRegisterFormSchema, "password" | "password_confirmation">
  >(() => {
    const stored = localStorage.getItem("rider_registration_data");

    return stored
      ? JSON.parse(stored)
      : {
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
          street_address: "",
          building_number: "",
          postcode: "",
          city: "",
          state: "",
          vehicle_type: undefined,
          password: "",
          password_confirmation: "",
          locale: registerFormSchema.shape.locale.parse(i18n.resolvedLanguage),
        };
  });
  const [activeStep, setActiveStep] = useState(0);

  const methods = useForm<TRegisterFormSchema>({
    resolver: zodResolver(registerFormSchema),
    mode: "onChange",
    defaultValues: {
      ...defaultValues,
      password: "",
      password_confirmation: "",
    },
  });

  useEffect(() => {
    const result = registerFormSchema.shape.locale.safeParse(
      i18n.resolvedLanguage,
    );

    if (result.success) {
      methods.setValue("locale", result.data);
    }
  }, [i18n.resolvedLanguage, methods]);

  function onSubmit(data: TRegisterFormSchema) {
    registerRider(data);
  }

  async function handleNext() {
    const isValid = await methods.trigger(steps[activeStep].fields);
    if (!isValid) return;

    const { password, password_confirmation, ...rest } = methods.getValues();
    void password;
    void password_confirmation;

    localStorage.setItem("rider_registration_data", JSON.stringify(rest));

    setActiveStep((prev) => prev + 1);
  }

  function handleBack() {
    setActiveStep((prev) => prev - 1);
  }

  return (
    <FormProvider {...methods}>
      <Container maxWidth="lg" sx={{ my: 4 }}>
        <Stepper
          activeStep={activeStep}
          isRegistering={isRegistering}
          onNext={handleNext}
          onBack={handleBack}
          onSubmit={onSubmit}
        />

        <MobileStepper
          activeStep={activeStep}
          isRegistering={isRegistering}
          onNext={handleNext}
          onBack={handleBack}
          onSubmit={onSubmit}
        />
      </Container>
    </FormProvider>
  );
}
