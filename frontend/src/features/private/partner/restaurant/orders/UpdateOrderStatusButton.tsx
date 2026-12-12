import { useState } from "react";

import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import {
  Box,
  Button,
  IconButton,
  MenuItem,
  Popover,
  Select,
  Stack,
  Tooltip,
} from "@mui/material";
import { useUpdateOrderStatus } from "@partner/hooks/restaurants/orders/useUpdateOrderStatus";
import { useTranslation } from "react-i18next";

import { statusTransitions } from "../../lib/data/orders.data";

import { OrderResource } from "@/api/backend/models";
import { getDisabledOrderStatuses } from "@/features/private/partner/lib/utils/orders.utils";
import { orderStatuses } from "@/lib/data/orders.data";

type UpdateOrderStatusButtonProps = {
  order: OrderResource;
};

export default function UpdateOrderStatusButton({
  order,
}: UpdateOrderStatusButtonProps) {
  const { t } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [status, setStatus] = useState(order.status);

  const { mutate: updateOrderStatus, isPending: isUpdating } =
    useUpdateOrderStatus({ orderId: order.id, setAnchorEl });

  const disabledStatuses = getDisabledOrderStatuses(
    order.status,
    statusTransitions,
  );

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(e.currentTarget);
  }

  function handleConfirm() {
    updateOrderStatus({ status });
  }

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleClick}
      >
        {t("partner.orders.updateStatus")}
      </Button>

      <Popover
        open={!!anchorEl}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Box sx={{ p: 2, minWidth: 300 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Select
              fullWidth
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              MenuProps={{
                PaperProps: {
                  style: {
                    maxHeight: 200,
                  },
                },
              }}
            >
              {Object.values(orderStatuses).map(({ value, label }) => (
                <MenuItem
                  key={value}
                  value={value}
                  disabled={disabledStatuses.includes(value)}
                  selected={value === order.status}
                >
                  {t(label)}
                </MenuItem>
              ))}
            </Select>

            <Tooltip title={t("common.reset")}>
              <Box component="span">
                <IconButton onClick={() => setStatus(order.status)}>
                  <RestartAltOutlinedIcon />
                </IconButton>
              </Box>
            </Tooltip>
          </Stack>

          <Button
            variant="contained"
            onClick={handleConfirm}
            disabled={status === order.status || isUpdating}
            loading={isUpdating}
            loadingIndicator={t("common.updating")}
            sx={{ mt: 2 }}
            fullWidth
          >
            {t("common.confirm")}
          </Button>
        </Box>
      </Popover>
    </>
  );
}
