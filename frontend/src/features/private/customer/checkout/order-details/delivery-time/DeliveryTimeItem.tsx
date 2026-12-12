import { useState } from "react";

import { useCheckout } from "@customer/contexts/CheckoutProvider";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import WatchLaterOutlinedIcon from "@mui/icons-material/WatchLaterOutlined";
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { useTranslation } from "react-i18next";

import DeliveryTimeDialog from "./DeliveryTimeDialog";

export default function DeliveryTimeItem() {
  const { t } = useTranslation();
  const { checkoutData, restaurantId } = useCheckout();

  const [openDeliveryTimeDialog, setOpenDeliveryTimeDialog] = useState(false);

  const queryClient = useQueryClient();
  const deliveryTime = checkoutData[restaurantId].delivery_time;

  const secondaryText =
    deliveryTime.type === "asap"
      ? t("customer.checkout.asap")
      : deliveryTime.type === "schedule"
        ? t("customer.checkout.todayDelivery", {
            time:
              deliveryTime.value &&
              format(new Date(deliveryTime.value), "HH:mm"),
          })
        : t("customer.checkout.selectDeliveryTime");

  async function handleOpenDeliveryTimeDialog() {
    setOpenDeliveryTimeDialog(true);

    queryClient.invalidateQueries({ queryKey: ["delivery-slots"] });
  }

  return (
    <>
      <ListItem disablePadding disableGutters>
        <ListItemButton sx={{ px: 3 }} onClick={handleOpenDeliveryTimeDialog}>
          <ListItemIcon>
            <WatchLaterOutlinedIcon color="primary" />
          </ListItemIcon>

          <ListItemText
            primary={t("customer.checkout.deliveryTime")}
            secondary={secondaryText}
          />

          <ListItemIcon sx={{ justifyContent: "flex-end" }}>
            <ArrowForwardIosIcon color="inherit" />
          </ListItemIcon>
        </ListItemButton>
      </ListItem>

      <DeliveryTimeDialog
        openDeliveryTimeDialog={openDeliveryTimeDialog}
        setOpenDeliveryTimeDialog={setOpenDeliveryTimeDialog}
      />
    </>
  );
}
