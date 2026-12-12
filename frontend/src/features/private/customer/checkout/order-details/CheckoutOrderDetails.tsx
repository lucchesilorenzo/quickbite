import { Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import CheckoutOrderDetailsList from "./CheckoutOrderDetailsList";

export default function CheckoutOrderDetails() {
  const { t } = useTranslation();

  return (
    <Paper variant="outlined">
      <Typography variant="h6" sx={{ fontWeight: 700, p: 2 }}>
        {t("orderDetails.title")}
      </Typography>

      <CheckoutOrderDetailsList />
    </Paper>
  );
}
