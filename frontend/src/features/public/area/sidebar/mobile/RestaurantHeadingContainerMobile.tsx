import { Box, Button, Paper, Stack } from "@mui/material";
import ClearFiltersButton from "@public/area/components/ClearFiltersButton";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import { useRestaurants } from "@/contexts/RestaurantsProvider";

type RestaurantHeadingContainerMobileProps = {
  isThereAnyFilter: boolean;
  onCloseDialog: () => void;
};

export default function RestaurantHeadingContainerMobile({
  isThereAnyFilter,
  onCloseDialog,
}: RestaurantHeadingContainerMobileProps) {
  const { t } = useTranslation();
  const { totalRestaurants } = useRestaurants();

  const [searchParams, setSearchParams] = useSearchParams();

  const currentViewType = searchParams.getAll("view_type");

  function handleClearAllFilters() {
    setSearchParams({
      lat: searchParams.getAll("lat"),
      lon: searchParams.getAll("lon"),
      filter: [],
      mov: [],
      sort_by: [],
      view_type: currentViewType,
      q: [],
    });
  }

  return (
    <Stack spacing={2} sx={{ alignItems: "center", pb: 12 }}>
      <Box>
        {isThereAnyFilter && (
          <ClearFiltersButton
            type="sidebar"
            onHandleClick={handleClearAllFilters}
          >
            {t("common.clear")}
          </ClearFiltersButton>
        )}
      </Box>

      <Paper
        sx={{
          width: 1,
          position: "fixed",
          bottom: 0,
          borderRadius: 0,
          p: 2,
        }}
        elevation={4}
      >
        <Button
          onClick={onCloseDialog}
          variant="outlined"
          color="inherit"
          fullWidth
          sx={{
            borderRadius: 2,
            borderColor: "grey.300",
            textTransform: "none",
            textWrap: "nowrap",
            fontWeight: 700,
            p: 2,
            fontSize: 16,
          }}
        >
          {t("area.places", { count: totalRestaurants })}
        </Button>
      </Paper>
    </Stack>
  );
}
