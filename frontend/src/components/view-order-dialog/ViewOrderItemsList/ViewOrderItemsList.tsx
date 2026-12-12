import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import ViewOrderItem from "../ViewOrderItem";

import { OrderResource } from "@/api/backend/models";

type ViewOrderItemsListProps = {
  order: OrderResource;
};

export default function ViewOrderItemsList({ order }: ViewOrderItemsListProps) {
  const { t } = useTranslation();

  const orderItems = order.order_items ?? [];

  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        {t("checkout.yourItems")}
      </Typography>

      {orderItems.map((item, index) => (
        <ViewOrderItem
          key={item.id}
          item={item}
          isLast={index === orderItems.length - 1}
        />
      ))}
    </Box>
  );
}
