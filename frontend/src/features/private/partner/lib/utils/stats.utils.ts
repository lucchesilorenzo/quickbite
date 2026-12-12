import { StatRangeWithAll } from "@partner/types/stats/stats.types";
import { subDays } from "date-fns";
import type { TFunction } from "i18next";

import { formatLocalizedDate } from "@/lib/utils/formatting.utils";

export function getComputedRangeLabel(range: StatRangeWithAll, t: TFunction) {
  const today = new Date();

  if (range === "all") {
    return t("partner.stats.forAllTime");
  }

  const ranges: Record<string, number> = {
    "7d": 7,
    "14d": 14,
    "30d": 30,
  };

  const days = ranges[range];
  if (!days) return "";

  const from = subDays(today, days);

  return t("partner.stats.fromTo", {
    from: formatLocalizedDate(from, "d MMM"),
    to: formatLocalizedDate(today, "d MMM"),
  });
}
