import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function LoginImage() {
  const { t } = useTranslation();
  return (
    <Box
      component="img"
      src="/partner-login-image.jpg"
      alt={t("partner.auth.loginImage")}
      sx={{ width: 1, display: "block" }}
    />
  );
}
