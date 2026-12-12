import { Box, Divider, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { OrderResource } from "@/api/backend/models";
import { formatCurrency } from "@/lib/utils/formatting.utils";

type ViewOrderFeesAndDiscountsProps = {
  order: OrderResource;
};

export default function ViewOrderFeesAndDiscounts({
  order,
}: ViewOrderFeesAndDiscountsProps) {
  const { t } = useTranslation();

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        {t("viewOrder.feesAndDiscounts")}
      </Typography>

      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography variant="body1" sx={{ fontWeight: 500 }}>
          {t("common.subtotal")}
        </Typography>

        <Typography variant="body1" sx={{ fontWeight: 500 }}>
          {formatCurrency(order.subtotal)}
        </Typography>
      </Stack>

      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography variant="body1">{t("common.deliveryFee")}</Typography>

        <Typography variant="body1">
          {order.delivery_fee > 0
            ? formatCurrency(order.delivery_fee)
            : t("common.free")}
        </Typography>
      </Stack>

      {order.service_fee > 0 && (
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between" }}
          data-testid="service-fee-section"
        >
          <Typography variant="body1" component="div">
            {t("common.serviceFee")}
          </Typography>

          <Typography variant="body1" component="div">
            {formatCurrency(order.service_fee)}
          </Typography>
        </Stack>
      )}

      {order.discount > 0 && (
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between" }}
          data-testid="discount-section"
        >
          <Typography variant="body1" component="div">
            {t("viewOrder.discountPercent", {
              percent: order.discount_rate * 100,
            })}
          </Typography>

          <Typography variant="body1" component="div">
            -{formatCurrency(order.discount)}
          </Typography>
        </Stack>
      )}

      <Divider sx={{ my: 2 }} />

      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {t("common.total")}
        </Typography>

        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {formatCurrency(order.total)}
        </Typography>
      </Stack>
    </Box>
  );
}
