import { useState } from "react";

import { useCheckout } from "@customer/contexts/CheckoutProvider";
import { Box, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import OrderItemsDialog from "./OrderItemsDialog";

export default function CheckoutOrderOverview() {
  const { t } = useTranslation();
  const { cartData } = useCheckout();

  const [openOrderItemsDialog, setOpenOrderItemsDialog] = useState(false);

  return (
    <Stack
      direction="row"
      sx={{ alignItems: "center", justifyContent: "space-between" }}
    >
      <Box>
        <Typography variant="body1" sx={{ fontWeight: 500 }}>
          {cartData.data.restaurant.name}
        </Typography>

        <Typography
          role="button"
          variant="body1"
          sx={{
            cursor: "pointer",
            textDecoration: "underline",
            "&:hover": { textDecoration: "none" },
          }}
          onClick={() => setOpenOrderItemsDialog(true)}
        >
          {t("customer.checkout.showItems", {
            count: cartData.data.total_items,
          })}
        </Typography>
      </Box>

      <Box
        component="img"
        src={cartData.data.restaurant.logo_url || ""}
        alt={cartData.data.restaurant.name}
        sx={{
          objectFit: "cover",
          width: 50,
          height: 50,
          border: "2px solid #fff",
          borderRadius: 2,
        }}
      />

      <OrderItemsDialog
        openOrderItemsDialog={openOrderItemsDialog}
        setOpenOrderItemsDialog={setOpenOrderItemsDialog}
      />
    </Stack>
  );
}
