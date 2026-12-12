import { Box, Button, Container, Divider, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import LoginForm from "./LoginForm";

export default function LoginFormContainer() {
  const { t } = useTranslation();

  return (
    <Container
      component="main"
      maxWidth="xs"
      disableGutters
      sx={{
        justifyContent: "center",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        p: 2,
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        {t("auth.login")}
      </Typography>

      <LoginForm />

      <Divider sx={{ my: 4 }} />

      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        {t("partner.auth.dontHaveAccount")}
      </Typography>

      <Box sx={{ mt: 4 }}>
        <Button
          component={Link}
          to="/partner/auth/register"
          variant="outlined"
          color="inherit"
          fullWidth
          sx={{ border: "1px solid #dbd9d7", fontWeight: 700 }}
        >
          {t("partner.auth.createAccount")}
        </Button>
      </Box>
    </Container>
  );
}
