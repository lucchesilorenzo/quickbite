import { Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import ResetPasswordForm from "./ResetPasswordForm";

export default function ResetPasswordCard() {
  const { t } = useTranslation();

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 4 }}>
        {t("forgotPassword.title")}
      </Typography>

      <ResetPasswordForm />
    </Paper>
  );
}
