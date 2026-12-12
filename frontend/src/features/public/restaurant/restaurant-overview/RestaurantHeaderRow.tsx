import { useState } from "react";

import DeliveryDiningOutlinedIcon from "@mui/icons-material/DeliveryDiningOutlined";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import StarIcon from "@mui/icons-material/Star";
import { IconButton, Link, Skeleton, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import ServiceFeeDialog from "@/components/common/ServiceFeeDialog";
import { useRestaurant } from "@/contexts/RestaurantProvider";
import { useReviews } from "@/contexts/ReviewsProvider";
import { formatCurrency, formatNumber } from "@/lib/utils/formatting.utils";

export default function RestaurantHeaderRow() {
  const { t } = useTranslation();
  const {
    restaurantData,
    setOpenRestaurantAboutDialog,
    setTabToOpen,
    setScrollToDeliveryFee,
  } = useRestaurant();
  const { reviewsData, isLoadingReviews, reviewsError } = useReviews();

  const [openServiceFeeDialog, setOpenServiceFeeDialog] = useState(false);

  const isDeliveryFeeFree = restaurantData.data.delivery_fee === 0;

  function handleOpenDialogAndScroll() {
    setTabToOpen("info");
    setScrollToDeliveryFee(true);
    setOpenRestaurantAboutDialog(true);
  }

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ alignItems: "center", mb: 2, flexWrap: "wrap" }}
    >
      {isLoadingReviews && <Skeleton width={70} height={35} />}

      {!isLoadingReviews && reviewsError && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <StarIcon fontSize="small" color="disabled" />

          <Typography variant="body2" color="textSecondary">
            {t("common.notAvailable")}
          </Typography>
        </Stack>
      )}

      {!isLoadingReviews && !reviewsError && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <StarIcon fontSize="small" color="primary" />

          <Link
            color="inherit"
            underline="always"
            sx={{ "&:hover": { textDecoration: "none" } }}
          >
            <Typography
              component="span"
              variant="body2"
              color="textPrimary"
              sx={{ fontWeight: 500, mr: 0.5 }}
            >
              {reviewsData?.avg_rating
                ? formatNumber(reviewsData.avg_rating, {
                    maximumFractionDigits: 1,
                  })
                : t("common.notAvailable")}
            </Typography>

            {reviewsData && reviewsData.count > 0 && (
              <Typography component="span" variant="body2" color="textPrimary">
                ({reviewsData.count})
              </Typography>
            )}
          </Link>
        </Stack>
      )}

      {restaurantData.data.min_amount > 0 && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography component="span">&bull;</Typography>

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <ShoppingBagOutlinedIcon fontSize="small" />

            <Typography component="span" variant="body2" color="textPrimary">
              {t("restaurant.minOrder", {
                amount: formatCurrency(restaurantData.data.min_amount),
              })}
            </Typography>
          </Stack>
        </Stack>
      )}

      <Typography component="span">&bull;</Typography>

      <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
        <DeliveryDiningOutlinedIcon fontSize="small" color="inherit" />

        <Typography component="span" variant="body2" color="textPrimary">
          {!isDeliveryFeeFree
            ? formatCurrency(restaurantData.data.delivery_fee)
            : t("common.free")}
        </Typography>

        <IconButton
          color="inherit"
          size="small"
          sx={{ "&:hover": { bgcolor: "transparent" }, p: 0 }}
          onClick={handleOpenDialogAndScroll}
        >
          <InfoOutlineIcon fontSize="inherit" />
        </IconButton>
      </Stack>

      {restaurantData.data.service_fee > 0 && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography component="span">&bull;</Typography>

          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
            <Typography component="span" variant="body2" color="textPrimary">
              {t("common.serviceFee")}
            </Typography>

            <Typography component="span" variant="body2" color="textPrimary">
              {formatCurrency(restaurantData.data.service_fee)}
            </Typography>

            <IconButton
              color="inherit"
              size="small"
              sx={{ "&:hover": { bgcolor: "transparent" }, p: 0 }}
              onClick={() => setOpenServiceFeeDialog(true)}
            >
              <InfoOutlineIcon fontSize="inherit" />
            </IconButton>
          </Stack>
        </Stack>
      )}

      <ServiceFeeDialog
        openServiceFeeDialog={openServiceFeeDialog}
        setOpenServiceFeeDialog={setOpenServiceFeeDialog}
      />
    </Stack>
  );
}
