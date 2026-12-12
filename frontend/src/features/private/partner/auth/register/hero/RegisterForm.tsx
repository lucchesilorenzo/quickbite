import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import PersonIcon from "@mui/icons-material/Person";
import StoreIcon from "@mui/icons-material/Store";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import {
  Button,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useRegister } from "@partner/hooks/auth/useRegister";
import {
  TRegisterFormSchema,
  registerFormSchema,
} from "@partner/schemas/auth.schema";
import { format, parseISO } from "date-fns";
import { MuiTelInput } from "mui-tel-input";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import PasswordStrengthIndicator from "@/components/common/PasswordStrengthIndicator";
import { calculatePasswordStrength } from "@/lib/utils/validation.utils";

export default function RegisterForm() {
  const { t, i18n } = useTranslation();

  const { mutate: registerPartner, isPending: isRegistering } = useRegister();

  const {
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm<TRegisterFormSchema>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      business_name: "",
      street_address: "",
      building_number: "",
      postcode: "",
      city: "",
      state: "",
      first_name: "",
      last_name: "",
      email: "",
      phone_number: "",
      date_of_birth: "",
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

  function onSubmit(data: TRegisterFormSchema) {
    registerPartner(data);
  }

  return (
    <Stack
      component="form"
      autoComplete="off"
      noValidate
      spacing={2}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <StoreIcon />

        <Typography variant="body2" sx={{ fontWeight: 700 }}>
          {t("partner.auth.businessInfo")}
        </Typography>
      </Stack>

      <Stack spacing={4}>
        <Controller
          name="business_name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              required
              autoComplete="off"
              label={t("partner.settings.businessName")}
              placeholder={t("common.exampleRestaurantName")}
              error={!!errors.business_name}
              helperText={
                errors.business_name?.message && (
                  <FormHelperTextError message={errors.business_name.message} />
                )
              }
              fullWidth
              sx={{ minWidth: 150 }}
            />
          )}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 4, sm: 2 }}
        >
          <Controller
            name="street_address"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                required
                autoComplete="off"
                label={t("partner.settings.streetAddress")}
                placeholder={t("common.exampleStreetAddress")}
                error={!!errors.street_address}
                helperText={
                  errors.street_address?.message && (
                    <FormHelperTextError
                      message={errors.street_address.message}
                    />
                  )
                }
                fullWidth
                sx={{ minWidth: 150 }}
              />
            )}
          />

          <Controller
            name="building_number"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                required
                autoComplete="off"
                label={t("partner.settings.buildingNumber")}
                placeholder={t("common.exampleBuildingNumber")}
                error={!!errors.building_number}
                helperText={
                  errors.building_number?.message && (
                    <FormHelperTextError
                      message={errors.building_number.message}
                    />
                  )
                }
                fullWidth
                sx={{ minWidth: 150 }}
              />
            )}
          />
        </Stack>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 4, sm: 2 }}
        >
          <Controller
            name="postcode"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                required
                autoComplete="off"
                label={t("partner.settings.postcode")}
                placeholder={t("common.examplePostcode")}
                error={!!errors.postcode}
                helperText={
                  errors.postcode?.message && (
                    <FormHelperTextError message={errors.postcode.message} />
                  )
                }
                fullWidth
                sx={{ minWidth: 150 }}
              />
            )}
          />

          <Controller
            name="city"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                required
                autoComplete="off"
                label={t("partner.settings.city")}
                placeholder={t("common.exampleCity")}
                error={!!errors.city}
                helperText={
                  errors.city?.message && (
                    <FormHelperTextError message={errors.city.message} />
                  )
                }
                fullWidth
                sx={{ minWidth: 150 }}
              />
            )}
          />

          <Controller
            name="state"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                required
                autoComplete="off"
                label={t("partner.settings.state")}
                placeholder={t("common.exampleState")}
                error={!!errors.state}
                helperText={
                  errors.state?.message && (
                    <FormHelperTextError message={errors.state.message} />
                  )
                }
                fullWidth
                sx={{ minWidth: 150 }}
              />
            )}
          />
        </Stack>
      </Stack>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1}
        sx={{ alignItems: { sm: "center" }, py: 1 }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <PersonIcon />

          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            {t("partner.auth.ownerInfo")}
          </Typography>
        </Stack>

        <Typography variant="body2">
          {t("partner.auth.ownerInfoDescription")}
        </Typography>
      </Stack>

      <Stack spacing={4}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 4, sm: 2 }}
        >
          <Controller
            name="first_name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                required
                autoComplete="off"
                label={t("auth.name")}
                placeholder={t("common.exampleFirstName")}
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
                placeholder={t("common.exampleLastName")}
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

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 4, sm: 2 }}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                type="email"
                autoComplete="off"
                required
                label={t("partner.settings.emailAddress")}
                placeholder={t("common.exampleEmail")}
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

          <Controller
            name="phone_number"
            control={control}
            render={({ field }) => (
              <MuiTelInput
                {...field}
                required
                label={t("partner.settings.phoneNumber")}
                defaultCountry="IT"
                onlyCountries={["IT"]}
                placeholder={t("common.examplePhoneNumber")}
                forceCallingCode
                disableDropdown
                error={!!errors.phone_number}
                fullWidth
                sx={{ minWidth: 150 }}
                helperText={
                  errors.phone_number?.message && (
                    <FormHelperTextError
                      message={errors.phone_number.message}
                    />
                  )
                }
              />
            )}
          />
        </Stack>

        <Controller
          name="date_of_birth"
          control={control}
          render={({ field }) => (
            <DatePicker
              minDate={new Date("1900-01-01")}
              maxDate={new Date()}
              format="dd/MM/yyyy"
              label={t("partner.profile.dateOfBirth")}
              value={field.value ? parseISO(field.value) : null}
              onChange={(date: Date | null) =>
                field.onChange(date ? format(date, "yyyy-MM-dd") : "")
              }
              slotProps={{
                textField: {
                  required: true,
                  error: !!errors.date_of_birth,
                  helperText: errors.date_of_birth?.message && (
                    <FormHelperTextError
                      message={errors.date_of_birth.message}
                    />
                  ),
                  fullWidth: true,
                  sx: { minWidth: 150 },
                },
                field: { clearable: true },
              }}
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

          {password && <PasswordStrengthIndicator strength={strength} />}
        </Stack>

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
          disabled={isSubmitting || isRegistering}
          loading={isSubmitting || isRegistering}
          loadingIndicator={t("common.submitting")}
          variant="contained"
          sx={{
            bgcolor: "#212121",
            color: "white",
            "&:hover": { bgcolor: "#333333" },
          }}
        >
          {t("partner.auth.startApplication")}
        </Button>
      </Stack>
    </Stack>
  );
}
