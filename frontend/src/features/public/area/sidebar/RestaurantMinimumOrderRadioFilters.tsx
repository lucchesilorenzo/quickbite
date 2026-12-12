import {
  Box,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import { GetRestaurantsMov } from "@/api/backend/models";
import HeadingWithTooltip from "@/components/common/HeadingWithTooltip";
import { useRestaurants } from "@/contexts/RestaurantsProvider";
import { formatCurrency } from "@/lib/utils/formatting.utils";

export default function RestaurantMinimumOrderRadioFilters() {
  const { t } = useTranslation();
  const { movCounts } = useRestaurants();

  const [searchParams, setSearchParams] = useSearchParams();

  const value = (searchParams.get("mov") as GetRestaurantsMov | null) || "all";

  const minOrderOptions = [
    {
      label: t("area.showAll"),
      value: "all",
      count: movCounts?.all,
    },
    {
      label: t("area.priceOrLess", { amount: formatCurrency(10) }),
      value: "1000",
      count: movCounts?.[1000],
    },
    {
      label: t("area.priceOrLess", { amount: formatCurrency(15) }),
      value: "1500",
      count: movCounts?.[1500],
    },
  ];

  function handleRadioChange(e: React.ChangeEvent<HTMLInputElement>) {
    // Update query params
    const updatedMOV = e.target.value !== "all" ? e.target.value : [];

    setSearchParams({
      lat: searchParams.getAll("lat"),
      lon: searchParams.getAll("lon"),
      filter: searchParams.getAll("filter"),
      mov: updatedMOV,
      sort_by: searchParams.getAll("sort_by"),
      view_type: searchParams.getAll("view_type"),
      q: searchParams.getAll("q"),
    });
  }

  return (
    <Box>
      <HeadingWithTooltip
        headingText={t("area.minimumOrderAmount")}
        tooltipMessage={t("area.minimumOrderTooltip")}
      />

      <FormControl>
        <RadioGroup
          aria-labelledby="min-order-label"
          name="min-order-value"
          value={value}
          onChange={handleRadioChange}
        >
          {minOrderOptions.map((option) => (
            <FormControlLabel
              control={<Radio />}
              key={option.value}
              value={option.value}
              label={`${option.label} (${option.count})`}
              disabled={option.value !== "all" && !option.count}
            />
          ))}
        </RadioGroup>
      </FormControl>
    </Box>
  );
}
