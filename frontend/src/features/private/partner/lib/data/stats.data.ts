import { StatRangeWithAll } from "@partner/types/stats/stats.types";

export const statRanges: { value: StatRangeWithAll; label: string }[] = [
  { value: "all", label: "partner.stats.allTime" },
  { value: "7d", label: "partner.stats.last7Days" },
  { value: "14d", label: "partner.stats.last14Days" },
  { value: "30d", label: "partner.stats.last30Days" },
];
