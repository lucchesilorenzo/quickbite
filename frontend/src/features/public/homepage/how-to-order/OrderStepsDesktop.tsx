import { Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { getOrderSteps } from "@/lib/data/marketing.data";

export default function OrderStepsDesktop() {
  const { t } = useTranslation();

  const orderSteps = getOrderSteps(t);

  return (
    <Stack
      direction="row"
      spacing={4}
      sx={{ display: { xs: "none", lg: "flex" } }}
    >
      {orderSteps.map((step) => (
        <Stack
          key={step.title}
          spacing={1}
          sx={{
            alignItems: "center",
            textAlign: "center",
            maxWidth: 300,
          }}
        >
          <step.icon color="primary" fontSize="large" />

          <Typography variant="h6" component="h5" sx={{ fontWeight: "700" }}>
            {step.title}
          </Typography>

          <Typography variant="body2" component="p">
            {step.subtitle}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
