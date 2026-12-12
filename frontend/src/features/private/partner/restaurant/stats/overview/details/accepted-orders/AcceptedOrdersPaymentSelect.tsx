import {
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from "@mui/material";
import { useStats } from "@partner/contexts/StatsProvider";
import { PaymentMethodFilter } from "@partner/types/stats/stats.types";
import { useTranslation } from "react-i18next";

export const paymentMethodOptions: {
  value: PaymentMethodFilter;
  label: string;
}[] = [
  { value: "all", label: "partner.stats.paymentMethods.all" },
  { value: "cash", label: "partner.stats.paymentMethods.cash" },
  { value: "online", label: "partner.stats.paymentMethods.online" },
];

export default function AcceptedOrdersPaymentSelect() {
  const { t } = useTranslation();
  const { paymentMethod, setPaymentMethod } = useStats();

  function handlePaymentChange(e: SelectChangeEvent<PaymentMethodFilter>) {
    setPaymentMethod(e.target.value);
  }

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <Typography variant="body1" sx={{ fontWeight: 500 }}>
        {t("partner.stats.paymentMethods.show")}
      </Typography>

      <Select
        size="small"
        value={paymentMethod}
        onChange={handlePaymentChange}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 200,
            },
          },
        }}
      >
        {paymentMethodOptions.map(({ value, label }) => (
          <MenuItem key={value} value={value}>
            {t(label)}
          </MenuItem>
        ))}
      </Select>
    </Stack>
  );
}
