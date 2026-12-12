import { useState } from "react";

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
import { useLogin } from "@partner/hooks/auth/useLogin";
import {
  TLoginFormSchema,
  loginFormSchema,
} from "@partner/schemas/auth.schema";
import ForgotPasswordDialog from "@public/auth/components/ForgotPasswordDialog";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";

export default function LoginForm() {
  const { t } = useTranslation();
  const { mutate: loginPartner, isPending: isLoggingIn } = useLogin();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [openForgotPasswordDialog, setOpenForgotPasswordDialog] =
    useState(false);

  function onSubmit(data: TLoginFormSchema) {
    loginPartner(data);
  }

  return (
    <>
      <Stack
        component="form"
        autoComplete="off"
        noValidate
        spacing={4}
        onSubmit={handleSubmit(onSubmit)}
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

        <Stack spacing={2}>
          <Button
            type="submit"
            loading={isSubmitting || isLoggingIn}
            loadingIndicator={t("auth.loggingIn")}
            variant="contained"
          >
            {t("auth.login")}
          </Button>

          <Button
            color="inherit"
            sx={{ alignSelf: "flex-end", textTransform: "none" }}
            onClick={() => setOpenForgotPasswordDialog(true)}
          >
            {t("auth.forgotPasswordQuestion")}
          </Button>
        </Stack>
      </Stack>

      <ForgotPasswordDialog
        openForgotPasswordDialog={openForgotPasswordDialog}
        setOpenForgotPasswordDialog={setOpenForgotPasswordDialog}
      />
    </>
  );
}
