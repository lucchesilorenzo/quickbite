import { Box } from "@mui/material";
import { useStats } from "@partner/contexts/StatsProvider";
import { useTranslation } from "react-i18next";

import StatsRangeSelect from "./StatsRangeSelect";

import HeadingBlock from "@/components/common/HeadingBlock";
import { getComputedRangeLabel } from "@/features/private/partner/lib/utils/stats.utils";

export default function StatsHeaderLeft() {
  const { t } = useTranslation();
  const { range } = useStats();

  const computedRange = getComputedRangeLabel(range, t);

  return (
    <Box>
      <HeadingBlock
        title={t("partner.nav.stats")}
        description={t("partner.stats.displayDataRealtime", {
          range: computedRange,
        })}
      />

      <StatsRangeSelect />
    </Box>
  );
}
