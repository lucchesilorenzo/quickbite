import { LineChart } from "@mui/x-charts";
import { useStats } from "@partner/contexts/StatsProvider";
import { useTranslation } from "react-i18next";

import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import { formatCurrency } from "@/lib/utils/formatting.utils";

type StatsDetailsLineChartProps = {
  linePrimaryColor: string;
  lineId: "revenue" | "lost_revenue";
  lineLabel: string;
};

export default function StatsDetailsLineChart({
  linePrimaryColor,
  lineId,
  lineLabel,
}: StatsDetailsLineChartProps) {
  const { t } = useTranslation();
  const { statsData, range, isLoadingStats, statsError } = useStats();

  const label =
    range === "all" ? t("partner.stats.month") : t("partner.stats.dayOfMonth");

  if (statsError) {
    return <FullPageErrorMessage message={statsError.message} />;
  }

  return (
    <LineChart
      loading={isLoadingStats}
      sx={{
        "& .MuiChartsAxis-line": {
          stroke: "#efefef !important",
        },
      }}
      colors={[linePrimaryColor]}
      height={300}
      xAxis={[
        {
          scaleType: "band",
          disableTicks: true,
          data: statsData?.stats.map((d) => d.period) ?? [],
          label: label,
          offset: 15,
          tickLabelStyle: { fontSize: 11, textTransform: "uppercase" },
          labelStyle: { fontSize: 12, textTransform: "uppercase" },
        },
      ]}
      yAxis={[
        {
          disableLine: true,
          disableTicks: true,
          tickMinStep: 1,
          width: 100,
          label: lineLabel,
          data: statsData?.stats.map((d) => d.value) ?? [],
          valueFormatter: (value: number) => formatCurrency(value),
          labelStyle: { fontSize: 12, textTransform: "uppercase" },
        },
      ]}
      series={[
        {
          id: lineId,
          label: lineLabel,
          data: statsData?.stats.map((d) => d.value) ?? [],
          valueFormatter: (value, { dataIndex }) => {
            const orderCount = statsData?.stats[dataIndex]?.total ?? 0;
            const ordersKey =
              lineId === "revenue"
                ? "partner.stats.deliveredOrders"
                : "partner.stats.rejectedOrders";

            return t(ordersKey, {
              amount: formatCurrency(value || 0),
              count: orderCount,
            });
          },
        },
      ]}
    />
  );
}
