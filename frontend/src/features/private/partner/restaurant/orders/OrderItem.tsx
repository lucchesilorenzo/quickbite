import { useState } from "react";

import RestaurantIcon from "@mui/icons-material/Restaurant";
import {
  Box,
  Button,
  Card,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import UpdateOrderStatusButton from "./UpdateOrderStatusButton";
import ViewOrderDialog from "./ViewOrderDialog";

import { OrderResource } from "@/api/backend/models";
import OrderStatusBadge from "@/components/common/OrderStatusBadge";
import {
  formatCurrency,
  formatLocalizedDate,
} from "@/lib/utils/formatting.utils";

type OrderItemProps = {
  order: OrderResource;
};

export default function OrderItem({ order }: OrderItemProps) {
  const { t } = useTranslation();
  const [openViewOrderDialog, setOpenViewOrderDialog] = useState(false);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Card variant="outlined" sx={{ p: 1 }}>
      <Stack
        direction={isMobile ? "column" : "row"}
        spacing={2}
        sx={{ justifyContent: "space-between" }}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <RestaurantIcon color="primary" />

          <Box sx={{ flex: 1 }}>
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", mb: 1 }}
            >
              <Typography
                variant={isMobile ? "body1" : "h6"}
                sx={{ fontWeight: 700 }}
              >
                {t("partner.orders.orderNumber", { code: order.order_code })}
              </Typography>

              <OrderStatusBadge orderStatus={order.status} />
            </Stack>

            <Stack spacing={0.5} sx={{ mb: 1 }}>
              <Typography variant="body2">
                {order.first_name} {order.last_name}
              </Typography>

              <Typography variant="body2">
                {order.created_at &&
                  t("common.dateAt", {
                    date: formatLocalizedDate(
                      new Date(order.created_at),
                      "d MMMM yyyy",
                    ),
                    time: formatLocalizedDate(
                      new Date(order.created_at),
                      "HH:mm",
                    ),
                  })}
              </Typography>

              <Typography variant="body2" gutterBottom>
                {order.street_address} {order.building_number}, {order.postcode}{" "}
                {order.city}, {order.state}
              </Typography>
            </Stack>

            <Typography variant="body1">
              {formatCurrency(order.total)}
            </Typography>
          </Box>
        </Stack>

        <Stack
          direction={isMobile ? "row" : "column"}
          spacing={2}
          sx={{ justifyContent: isMobile ? "space-between" : "" }}
        >
          <Button
            aria-label={t("partner.orders.viewDetails", {
              code: order.order_code,
            })}
            variant="contained"
            color="success"
            onClick={() => setOpenViewOrderDialog(true)}
            fullWidth
          >
            {t("partner.orders.viewOrder")}
          </Button>

          <UpdateOrderStatusButton order={order} />
        </Stack>

        <ViewOrderDialog
          order={order}
          openViewOrderDialog={openViewOrderDialog}
          setOpenViewOrderDialog={setOpenViewOrderDialog}
        />
      </Stack>
    </Card>
  );
}
