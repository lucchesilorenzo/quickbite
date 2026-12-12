import { Box, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { useOrders } from "@partner/contexts/OrdersProvider";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import { orderStatuses } from "@/lib/data/orders.data";
import { OrderStatusWithAll } from "@/types/order.types";

type OrdersFiltersProps = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

export default function OrdersFilters({ setPage }: OrdersFiltersProps) {
  const { t } = useTranslation();
  const { status, setStatus } = useOrders();

  const [, setSearchParams] = useSearchParams();

  function handleStatusChange(e: SelectChangeEvent<OrderStatusWithAll>) {
    setStatus(e.target.value);

    setSearchParams({
      status: e.target.value !== "all" ? e.target.value : [],
      page: [],
    });

    setPage(1);
  }

  return (
    <Box>
      <Select
        size="small"
        sx={{ width: 200 }}
        value={status}
        onChange={handleStatusChange}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 200,
            },
          },
        }}
      >
        <MenuItem value="all" selected={status === "all"}>
          {t("common.all")}
        </MenuItem>

        {Object.values(orderStatuses).map(({ value, label }) => (
          <MenuItem key={value} value={value} selected={status === value}>
            {t(label)}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
}
