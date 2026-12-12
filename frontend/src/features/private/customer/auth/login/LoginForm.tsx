import { useState } from "react";

import { useLogin } from "@customer/hooks/auth/useLogin";
import { useCreateOrUpdateCarts } from "@customer/hooks/carts/useCreateOrUpdateCarts";
import {
  TLoginFormSchema,
  loginFormSchema,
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
import ForgotPasswordDialog from "@public/auth/components/ForgotPasswordDialog";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import { useMultiCart } from "@/contexts/MultiCartProvider";

export default function LoginForm() {
  const { t } = useTranslation();
  const { getCarts } = useMultiCart();

  const { mutateAsync: loginCustomer, isPending: isLoggingIn } = useLogin();
  const { mutateAsync: createOrUpdateCarts, isPending: isCreating } =
    useCreateOrUpdateCarts();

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

  async function onSubmit(data: TLoginFormSchema) {
    const guestCarts = getCarts().filter((cart) => cart.items.length > 0);

    await loginCustomer(data);

    if (guestCarts.length > 0) {
      await createOrUpdateCarts(guestCarts);
    }

    localStorage.removeItem("carts");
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
            loading={isSubmitting || isLoggingIn || isCreating}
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
