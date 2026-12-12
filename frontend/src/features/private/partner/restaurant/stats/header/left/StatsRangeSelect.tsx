import { Box, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { useStats } from "@partner/contexts/StatsProvider";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import { statRanges } from "@/features/private/partner/lib/data/stats.data";
import { StatRangeWithAll } from "@/features/private/partner/types/stats/stats.types";

export default function StatsRangeSelect() {
  const { t } = useTranslation();
  const { range } = useStats();

  const [searchParams, setSearchParams] = useSearchParams();

  function handleRangeChange(e: SelectChangeEvent<StatRangeWithAll>) {
    setSearchParams({
      ...Object.fromEntries(searchParams),
      range: e.target.value !== "all" ? e.target.value : [],
    });
  }

  return (
    <Box>
      <Select
        size="small"
        sx={{ width: { xs: 1, sm: 200 } }}
        value={range}
        onChange={handleRangeChange}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 200,
            },
          },
        }}
      >
        {statRanges.map(({ value, label }) => (
          <MenuItem key={value} value={value}>
            {t(label)}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
}
