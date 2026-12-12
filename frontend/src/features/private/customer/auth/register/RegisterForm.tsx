import { useEffect, useState } from "react";

import { useRegister } from "@customer/hooks/auth/useRegister";
import { useCreateOrUpdateCarts } from "@customer/hooks/carts/useCreateOrUpdateCarts";
import {
  TRegisterFormSchema,
  registerFormSchema,
} from "@customer/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import {
  Button,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
} from "@mui/material";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import PasswordStrengthIndicator from "@/components/common/PasswordStrengthIndicator";
import { useMultiCart } from "@/contexts/MultiCartProvider";
import { calculatePasswordStrength } from "@/lib/utils/validation.utils";

export default function RegisterForm() {
  const { t, i18n } = useTranslation();
  const { getCarts } = useMultiCart();

  const { mutateAsync: registerCustomer, isPending: isRegistering } =
    useRegister();
  const { mutateAsync: createOrUpdateCarts, isPending: isCreating } =
    useCreateOrUpdateCarts();

  const {
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm<TRegisterFormSchema>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      password_confirmation: "",
      locale: registerFormSchema.shape.locale.parse(i18n.resolvedLanguage),
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirmation, setShowPasswordConfirmation] =
    useState(false);

  const password = useWatch({ control, name: "password" });
  const strength = calculatePasswordStrength(password);

  useEffect(() => {
    const result = registerFormSchema.shape.locale.safeParse(
      i18n.resolvedLanguage,
    );

    if (result.success) {
      setValue("locale", result.data);
    }
  }, [i18n.resolvedLanguage, setValue]);

  async function onSubmit(data: TRegisterFormSchema) {
    const guestCarts = getCarts().filter((cart) => cart.items.length > 0);

    await registerCustomer(data);

    if (guestCarts.length > 0) {
      await createOrUpdateCarts(guestCarts);
    }

    localStorage.removeItem("carts");
  }

  return (
    <Stack
      component="form"
      autoComplete="off"
      noValidate
      spacing={4}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 4, sm: 2 }}>
        <Controller
          name="first_name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              autoComplete="off"
              label={t("auth.name")}
              error={!!errors.first_name}
              helperText={
                errors.first_name?.message && (
                  <FormHelperTextError message={errors.first_name.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
            />
          )}
        />

        <Controller
          name="last_name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              label={t("auth.lastName")}
              error={!!errors.last_name}
              helperText={
                errors.last_name?.message && (
                  <FormHelperTextError message={errors.last_name.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
            />
          )}
        />
      </Stack>

      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="email"
            autoComplete="off"
            required
            label={t("auth.email")}
            error={!!errors.email}
            helperText={
              errors.email?.message && (
                <FormHelperTextError message={errors.email.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
          />
        )}
      />

      <Stack spacing={2}>
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type={showPassword ? "text" : "password"}
              required
              label={t("auth.password")}
              error={!!errors.password}
              helperText={
                errors.password?.message && (
                  <FormHelperTextError message={errors.password.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onMouseDown={() => setShowPassword(true)}
                        onMouseUp={() => setShowPassword(false)}
                        onMouseLeave={() => setShowPassword(false)}
                        onTouchStart={() => setShowPassword(true)}
                        onTouchEnd={() => setShowPassword(false)}
                      >
                        {showPassword ? (
                          <VisibilityOffIcon />
                        ) : (
                          <VisibilityIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />
      </Stack>

      {password && <PasswordStrengthIndicator strength={strength} />}

      <Controller
        name="password_confirmation"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type={showPasswordConfirmation ? "text" : "password"}
            required
            label={t("auth.confirmPassword")}
            error={!!errors.password_confirmation}
            helperText={
              errors.password_confirmation?.message && (
                <FormHelperTextError
                  message={errors.password_confirmation.message}
                />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onMouseDown={() => setShowPasswordConfirmation(true)}
                      onMouseUp={() => setShowPasswordConfirmation(false)}
                      onMouseLeave={() => setShowPasswordConfirmation(false)}
                      onTouchStart={() => setShowPasswordConfirmation(true)}
                      onTouchEnd={() => setShowPasswordConfirmation(false)}
                    >
                      {showPasswordConfirmation ? (
                        <VisibilityOffIcon />
                      ) : (
                        <VisibilityIcon />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />

      <Button
        type="submit"
        loading={isSubmitting || isRegistering || isCreating}
        loadingIndicator={t("auth.creatingAccount")}
        variant="contained"
      >
        {t("auth.createAccount")}
      </Button>
    </Stack>
  );
}
