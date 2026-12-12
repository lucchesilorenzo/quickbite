import { useState } from "react";

import { Box, Grid, Stack, Typography } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useGetOffers } from "@partner/hooks/restaurants/offers/useGetOffers";
import { useTranslation } from "react-i18next";

import OffersItem from "./OffersItem";

import CustomPagination from "@/components/common/CustomPagination";
import FullPageErrorMessage from "@/components/common/FullPageErrorMessage";
import Spinner from "@/components/common/Spinner";

export default function OffersList() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const [page, setPage] = useState(1);

  const {
    data: offersData,
    isLoading: isLoadingOffers,
    error: offersError,
  } = useGetOffers({ restaurantId: restaurantData.data.id, page });

  if (isLoadingOffers) {
    return <Spinner />;
  }

  if (offersError) {
    return <FullPageErrorMessage message={offersError.message} />;
  }

  if (!offersData?.data.length) {
    return (
      <Typography variant="body1" sx={{ textAlign: "center" }}>
        {t("partner.offers.startAddingOffers")}
      </Typography>
    );
  }

  return (
    <Stack spacing={4}>
      <Grid container spacing={2} sx={{ mb: 2 }}>
        {(offersData?.data ?? []).map((offer, i) => (
          <Grid key={offer.id} size={{ xs: 12, sm: 6 }}>
            <OffersItem
              offer={offer}
              hasSibling={i % 2 === 0 && !!offersData.data[i + 1]}
            />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ alignSelf: "center" }}>
        <CustomPagination
          page={page}
          totalPages={offersData.meta.last_page}
          setPage={setPage}
        />
      </Box>
    </Stack>
  );
}
