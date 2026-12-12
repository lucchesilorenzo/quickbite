import { Box, Button, Divider, Paper, Typography } from "@mui/material";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import SocialButtonGroup from "../components/SocialButtonGroup";
import LoginForm from "./LoginForm";

export default function LoginFormCardDesktop() {
  const { t } = useTranslation();

  return (
    <Paper elevation={3} sx={{ display: { xs: "none", lg: "block" }, p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 4 }}>
        {t("auth.login")}
      </Typography>

      <LoginForm />

      <Box sx={{ mt: 4 }}>
        <Divider sx={{ my: 2 }}>{t("customer.auth.notRegisteredYet")}</Divider>

        <Button
          component={Link}
          to="/customer/auth/register"
          variant="outlined"
          color="inherit"
          fullWidth
          sx={{ border: "1px solid #dbd9d7", fontWeight: 700 }}
        >
          {t("auth.createAccount")}
        </Button>
      </Box>

      <SocialButtonGroup />

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Typography variant="caption" component="div">
          <Trans
            i18nKey="customer.auth.legal"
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
