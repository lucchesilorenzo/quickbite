import { Grid, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { formatCurrency, formatNumber } from "@/lib/utils/formatting.utils";

type StatsCardItemProps = {
  stat: {
    title: string;
    value: number;
    currency: boolean;
  };
};

export default function StatsCardItem({ stat }: StatsCardItemProps) {
  useTranslation();

  const computedValue = stat.currency
    ? formatCurrency(stat.value)
    : formatNumber(stat.value);

  return (
    <Grid size={6}>
      <Stack spacing={1}>
        <Typography variant="body2">{stat.title}</Typography>

        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {computedValue}
        </Typography>
      </Stack>
    </Grid>
  );
}
