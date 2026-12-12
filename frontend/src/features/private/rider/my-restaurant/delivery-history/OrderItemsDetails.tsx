import { useState } from "react";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import { IconButton, Popover, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import OrderItemsList from "./OrderItemsList";

import { DeliveryResource } from "@/api/backend/models";

type OrderItemDetailsProps = {
  delivery: DeliveryResource;
};

export default function OrderItemDetails({ delivery }: OrderItemDetailsProps) {
  const { t } = useTranslation();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const orderItems = delivery.order?.order_items ?? [];

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(e.currentTarget);
  }

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <FastfoodIcon color="primary" fontSize="small" />

      <Typography component="div" variant="body2">
        {t("common.itemCount", { count: orderItems.length })}
      </Typography>

      <IconButton
        color="inherit"
        aria-label={t("common.expand")}
        size="small"
        onClick={handleClick}
        sx={{ p: 0 }}
      >
        <ExpandMoreIcon fontSize="small" />
      </IconButton>

      <Popover
        open={!!anchorEl}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <OrderItemsList delivery={delivery} />
      </Popover>
    </Stack>
  );
}
