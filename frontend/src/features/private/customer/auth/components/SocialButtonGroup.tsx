import { Box, Button, Divider, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import env from "@/lib/env";

export default function SocialButtonGroup() {
  const { t } = useTranslation();

  return (
    <Box sx={{ mt: 4 }}>
      <Divider sx={{ my: 2 }}>
        <Typography sx={{ textTransform: "uppercase" }}>
          {t("auth.or")}
        </Typography>
      </Divider>

      <Button
        component={Link}
        to={`${env.VITE_BACKEND_URL}/api/auth/google/redirect`}
        variant="outlined"
        color="inherit"
        fullWidth
        sx={{ border: "1px solid #dbd9d7", fontWeight: 700 }}
        startIcon={
          <Box
            component="img"
            src="/google-icon.svg"
            alt={t("common.googleIcon")}
            width={20}
            height={20}
          />
        }
      >
        {t("auth.continueWithGoogle")}
      </Button>
    </Box>
  );
}
