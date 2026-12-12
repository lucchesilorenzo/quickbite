import { Button, Paper, Stack, Typography } from "@mui/material";
import { Trans, useTranslation } from "react-i18next";

import { useAuth } from "@/contexts/AuthProvider";
import { useEmailVerification } from "@/hooks/auth/useEmailVerification";

export default function VerifyEmailCard() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { mutate: sendVerification, isPending: isVerifying } =
    useEmailVerification();

  function handleSendEmailVerification() {
    sendVerification();
  }

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: "auto" }}>
      <Stack spacing={2}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {t("verifyEmail.title")}
        </Typography>

        <Typography>
          <Trans
            i18nKey="verifyEmail.sentTo"
            values={{ email: user?.email }}
            components={{
              bold: <Typography component="span" sx={{ fontWeight: 600 }} />,
            }}
          />
        </Typography>

        <Typography>{t("verifyEmail.didntReceive")}</Typography>

        <Typography>{t("verifyEmail.canResend")}</Typography>

        <Button
          loading={isVerifying}
          loadingIndicator={t("common.sending")}
          variant="contained"
          color="primary"
          onClick={handleSendEmailVerification}
        >
          {t("verifyEmail.resend")}
        </Button>
      </Stack>
    </Paper>
  );
}
