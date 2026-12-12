import { Divider, Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import CheckoutOrderFooter from "./CheckoutOrderFooter";
import CheckoutOrderOverview from "./CheckoutOrderOverview";

export default function CheckoutOrderSummary() {
  const { t } = useTranslation();

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        {t("common.orderSummary")}
      </Typography>

      <CheckoutOrderOverview />
      <Divider sx={{ my: 2 }} />
      <CheckoutOrderFooter />
    </Paper>
  );
}
