import { Box, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import OrderItem from "./OrderItem";

import { OrderResource } from "@/api/backend/models";
import CustomPagination from "@/components/common/CustomPagination";

type OrdersListProps = {
  orders: OrderResource[];
  totalPages: number;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

export default function OrdersList({
  orders,
  totalPages,
  page,
  setPage,
}: OrdersListProps) {
  const { t } = useTranslation();

  return (
    <Box sx={{ maxHeight: 650, overflowY: "auto", p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        {t("customer.orders.orderHistory")}
      </Typography>

      <Stack spacing={4}>
        {orders.map((order) => (
          <OrderItem key={order.id} order={order} />
        ))}

        <Box sx={{ alignSelf: "center" }}>
          <CustomPagination
            context="orders_page"
            page={page}
            totalPages={totalPages}
            setPage={setPage}
          />
        </Box>
      </Stack>
    </Box>
  );
}
