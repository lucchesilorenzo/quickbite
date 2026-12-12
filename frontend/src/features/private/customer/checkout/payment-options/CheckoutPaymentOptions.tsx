import { Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import CheckoutPaymentOptionsList from "./CheckoutPaymentOptionsList";

export default function CheckoutPaymentOptions() {
  const { t } = useTranslation();

  return (
    <Paper variant="outlined">
      <Typography variant="h6" sx={{ fontWeight: 700, p: 2 }}>
        {t("customer.checkout.paymentOptions")}
      </Typography>

      <CheckoutPaymentOptionsList />
    </Paper>
  );
}
