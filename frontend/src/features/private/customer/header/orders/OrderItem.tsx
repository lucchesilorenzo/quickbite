import { useState } from "react";

import {
  Box,
  Button,
  Card,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import AddReviewDialog from "./AddReviewDialog";
import ViewOrderDialog from "./ViewOrderDialog";

import { OrderResource } from "@/api/backend/models";
import OrderStatusBadge from "@/components/common/OrderStatusBadge";
import { useAuth } from "@/contexts/AuthProvider";
import {
  formatCurrency,
  formatLocalizedDate,
} from "@/lib/utils/formatting.utils";

type OrderItemProps = {
  order: OrderResource;
};

export default function OrderItem({ order }: OrderItemProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { pathname } = useLocation();

  const [searchParams, setSearchParams] = useSearchParams();
  const [openViewOrderDialog, setOpenViewOrderDialog] = useState(false);
  const [openAddReviewDialog, setOpenAddReviewDialog] = useState(false);

  const navigate = useNavigate();
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const hasCustomerReviewed = order.restaurant?.reviews?.some(
    (review) => review.user_id === user?.id && review.order_id === order.id,
  );

  const isOnRestaurantPage =
    pathname === `/restaurants/${order.restaurant?.slug}`;

  function handleOrderAgain() {
    if (isOnRestaurantPage) {
      setSearchParams({ ...Object.fromEntries(searchParams), dialog: [] });
      return;
    }

    navigate(`/restaurants/${order.restaurant?.slug}`);
  }

  return (
    <Card variant="outlined" sx={{ p: 1 }}>
      <Stack
        direction={isMobile ? "column" : "row"}
        spacing={2}
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Stack direction="row" spacing={2}>
          <Box
            component="img"
            src={order.restaurant?.logo_url || ""}
            alt={order.restaurant?.name}
            sx={{
              objectFit: "cover",
              width: 50,
              height: 50,
              border: "2px solid #fff",
              borderRadius: 2,
            }}
          />

          <Box sx={{ maxWidth: 500 }}>
            <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
              <Typography
                variant={isMobile ? "body1" : "h6"}
                sx={{ fontWeight: 700 }}
              >
                {order.restaurant?.name}
              </Typography>

              <OrderStatusBadge orderStatus={order.status} />
            </Stack>

            <Stack spacing={0.5} sx={{ mb: 1 }}>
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

        <Stack spacing={1} direction={isMobile ? "row" : "column"}>
          <Button
            variant="contained"
            color="success"
            onClick={() => setOpenViewOrderDialog(true)}
          >
            {t("customer.orders.viewOrder")}
          </Button>

          <Button
            variant="contained"
            color="info"
            onClick={() => setOpenAddReviewDialog(true)}
            disabled={hasCustomerReviewed}
          >
            {t("customer.orders.addReview")}
          </Button>

          <Button
            onClick={handleOrderAgain}
            variant="contained"
            color="primary"
          >
            {t("customer.orders.orderAgain")}
          </Button>
        </Stack>
      </Stack>

      <ViewOrderDialog
        openViewOrderDialog={openViewOrderDialog}
        order={order}
        setOpenViewOrderDialog={setOpenViewOrderDialog}
      />

      <AddReviewDialog
        order={order}
        openAddReviewDialog={openAddReviewDialog}
        setOpenAddReviewDialog={setOpenAddReviewDialog}
      />
    </Card>
  );
}
