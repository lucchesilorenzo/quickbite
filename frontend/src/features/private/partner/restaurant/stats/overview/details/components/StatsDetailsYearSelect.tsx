import {
  Alert,
  MenuItem,
  Select,
  SelectChangeEvent,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { useStats } from "@partner/contexts/StatsProvider";
import { useTranslation } from "react-i18next";

export default function StatsDetailsYearSelect() {
  const { t } = useTranslation();
  const {
    statsData,
    isLoadingStats,
    statsError,
    activeKpi,
    range,
    year,
    setYear,
  } = useStats();

  const currentYear = new Date().getFullYear();

  const years = statsData?.filters.years ?? [];
  const availableYears = years.length > 0 ? years : [currentYear];

  function handleYearChange(e: SelectChangeEvent<number>) {
    setYear((prev) => ({ ...prev, [activeKpi]: e.target.value }));
  }

  if (statsError) {
    return <Alert severity="error">{statsError.message}</Alert>;
  }

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <Typography variant="body1" sx={{ fontWeight: 500 }}>
        {t("common.year")}
      </Typography>

      {isLoadingStats ? (
        <Skeleton variant="rounded" width={200} height={40} animation="wave" />
      ) : (
        <Select
          size="small"
          value={year[activeKpi]}
          onChange={handleYearChange}
          disabled={range !== "all"}
          MenuProps={{
            PaperProps: {
              style: { maxHeight: 200 },
            },
          }}
        >
          {availableYears.map((year) => (
            <MenuItem key={year} value={year}>
              {year}
            </MenuItem>
          ))}
        </Select>
      )}
    </Stack>
  );
}
