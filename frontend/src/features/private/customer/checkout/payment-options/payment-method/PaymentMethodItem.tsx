import { useState } from "react";

import { useCheckout } from "@customer/contexts/CheckoutProvider";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import PaymentIcon from "@mui/icons-material/Payment";
import {
  Box,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import { yellow } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import PaymentMethodDialog from "./PaymentMethodDialog";

export default function PaymentMethodItem() {
  const { t } = useTranslation();
  const { checkoutData, restaurantId } = useCheckout();

  const [openPaymentMethodDialog, setOpenPaymentMethodDialog] = useState(false);

  return (
    <>
      <ListItem disablePadding disableGutters>
        <ListItemButton
          sx={{
            px: 3,
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 1,
          }}
          onClick={() => setOpenPaymentMethodDialog(true)}
        >
          <Stack direction="row" sx={{ width: 1, alignItems: "center" }}>
            <ListItemIcon>
              <PaymentIcon color="primary" />
            </ListItemIcon>

            <ListItemText
              primary={t("checkout.choosePaymentMethod")}
              sx={{
                "& .MuiListItemText-primary": { fontWeight: 500 },
              }}
            />

            <ListItemIcon sx={{ justifyContent: "flex-end" }}>
              <ArrowForwardIosIcon color="inherit" />
            </ListItemIcon>
          </Stack>

          {checkoutData[restaurantId].payment_method === "cash" && (
            <Box sx={{ bgcolor: yellow[100], p: 2, borderRadius: 3, my: 1 }}>
              <Typography variant="body1">
                {t("checkout.cashDescription")}
              </Typography>
            </Box>
          )}
        </ListItemButton>
      </ListItem>

      <PaymentMethodDialog
        openPaymentMethodDialog={openPaymentMethodDialog}
        setOpenPaymentMethodDialog={setOpenPaymentMethodDialog}
      />
    </>
  );
}
