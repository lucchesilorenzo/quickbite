import { Alert, Container, Typography } from "@mui/material";
import { Trans } from "react-i18next";

import { formatCurrency } from "@/lib/utils/formatting.utils";

type RestaurantCartMOVNotReachedAlertProps = {
  amountToReachMOV: number;
};

export default function RestaurantCartMOVNotReachedAlert({
  amountToReachMOV,
}: RestaurantCartMOVNotReachedAlertProps) {
  return (
    <Container maxWidth="md">
      <Alert severity="warning" sx={{ fontSize: 16 }}>
        <Trans
          i18nKey="cart.addToOrderToRequestDelivery"
          values={{ amount: formatCurrency(amountToReachMOV) }}
          components={{
            bold: (
              <Typography
                variant="body2"
                component="span"
                sx={{ fontWeight: 700 }}
              />
            ),
          }}
        />
      </Alert>
    </Container>
  );
}
