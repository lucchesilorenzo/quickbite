import { Chip } from "@mui/material";
import { useTranslation } from "react-i18next";

import { OrderStatus } from "@/api/backend/models";
import { orderStatuses } from "@/lib/data/orders.data";

type OrderStatusBadgeProps = {
  orderStatus: OrderStatus;
};

export default function OrderStatusBadge({
  orderStatus,
}: OrderStatusBadgeProps) {
  const { t } = useTranslation();

  return (
    <Chip
      label={t(orderStatuses[orderStatus].label)}
      color={orderStatuses[orderStatus].color}
      size="small"
    />
  );
}
