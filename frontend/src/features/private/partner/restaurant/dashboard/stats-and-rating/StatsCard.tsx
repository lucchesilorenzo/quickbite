import { Alert, Card, Grid } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useGetDashboardStats } from "@partner/hooks/restaurants/stats/useGetDashboardStats";
import { useTranslation } from "react-i18next";

import StatsCardItem from "./StatsCardItem";

import Spinner from "@/components/common/Spinner";

export default function StatsCard() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const {
    data: dashboardStatData,
    isLoading: isLoadingDashboardStats,
    error: dashboardStatsError,
  } = useGetDashboardStats({ restaurantId: restaurantData.data.id });

  const computedStats = [
    {
      title: t("partner.dashboard.todaysEarnings"),
      value: dashboardStatData?.earnings_today ?? 0,
      currency: true,
    },
    {
      title: t("partner.dashboard.pendingOrders"),
      value: dashboardStatData?.pending_orders ?? 0,
      currency: false,
    },
    {
      title: t("partner.dashboard.acceptedOrders"),
      value: dashboardStatData?.accepted_orders ?? 0,
      currency: false,
    },
    {
      title: t("partner.dashboard.rejectedOrders"),
      value: dashboardStatData?.rejected_orders ?? 0,
      currency: false,
    },
  ];

  if (isLoadingDashboardStats) {
    return <Spinner />;
  }

  if (dashboardStatsError) {
    return <Alert severity="error">{dashboardStatsError.message}</Alert>;
  }

  return (
    <Card variant="outlined" sx={{ p: 2 }}>
      <Grid container spacing={2}>
        {computedStats.map((stat) => (
          <StatsCardItem key={stat.title} stat={stat} />
        ))}
      </Grid>
    </Card>
  );
}
