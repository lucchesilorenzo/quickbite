import { Box, Paper, Typography, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import RegisterForm from "./RegisterForm";

export default function RegisterFormCard() {
  const { t } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Paper elevation={3} sx={{ p: 3, width: { lg: 600 } }}>
      <Typography variant={isMobile ? "h6" : "h5"} sx={{ fontWeight: 700 }}>
        {t("partner.auth.growOrders")}
      </Typography>

      <Box sx={{ my: 2 }}>
        <Typography variant="body2" component="div">
          {t("partner.auth.alreadyHaveAccount")}{" "}
          <Typography
            component={Link}
            to="/partner/auth/login"
            variant="body2"
            color="info"
            sx={{ fontWeight: 500, "&:hover": { textDecoration: "none" } }}
          >
            {t("auth.login")}
          </Typography>
        </Typography>
      </Box>

      <RegisterForm />
    </Paper>
  );
}
