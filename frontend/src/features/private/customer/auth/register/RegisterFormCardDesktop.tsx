import { Box, Paper, Typography } from "@mui/material";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import SocialButtonGroup from "../components/SocialButtonGroup";
import RegisterForm from "./RegisterForm";

export default function RegisterFormCardDesktop() {
  const { t } = useTranslation();

  return (
    <Paper elevation={3} sx={{ display: { xs: "none", lg: "block" }, p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 4 }}>
        {t("auth.createAccount")}
      </Typography>

      <RegisterForm />

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Typography variant="body2" component="div">
          {t("customer.auth.alreadyHaveAccount")}{" "}
          <Typography
            component={Link}
            to="/customer/auth/login"
            variant="body2"
            color="inherit"
            sx={{ "&:hover": { textDecoration: "none" } }}
          >
            {t("auth.login")}
          </Typography>
        </Typography>
      </Box>

      <SocialButtonGroup />

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Typography variant="caption" component="div">
          <Trans
            i18nKey="customer.auth.registerLegal"
            components={{
              terms: (
                <Typography
                  component={Link}
                  to="/terms-and-conditions"
                  variant="caption"
                  color="inherit"
                  sx={{
                    fontWeight: 500,
                    "&:hover": { textDecoration: "none" },
                  }}
                />
              ),
              privacy: (
                <Typography
                  component={Link}
                  to="/privacy-policy"
                  variant="caption"
                  color="inherit"
                  sx={{
                    fontWeight: 500,
                    "&:hover": { textDecoration: "none" },
                  }}
                />
              ),
            }}
          />
        </Typography>
      </Box>
    </Paper>
  );
}
