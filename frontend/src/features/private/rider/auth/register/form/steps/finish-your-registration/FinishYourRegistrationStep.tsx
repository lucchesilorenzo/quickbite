import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function FinishYourRegistrationStep() {
  const { t } = useTranslation();

  return (
    <Box>
      <Typography
        variant="h5"
        sx={{ textAlign: "center", fontWeight: 600, mb: 3 }}
      >
        {t("rider.register.almostDone")}
      </Typography>

      <Typography variant="body1" sx={{ textAlign: "center", mb: 2 }}>
        {t("rider.register.reviewInfo")}
      </Typography>
    </Box>
  );
}
