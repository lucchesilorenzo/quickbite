import { useEffect } from "react";

import { Box } from "@mui/material";
import { grey } from "@mui/material/colors";
import LoginFormContainer from "@rider/auth/login/LoginFormContainer";
import { useTranslation } from "react-i18next";

export default function RiderLoginPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("auth.riderLogin")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Box component="main" sx={{ bgcolor: grey[100] }}>
      <LoginFormContainer />
    </Box>
  );
}
