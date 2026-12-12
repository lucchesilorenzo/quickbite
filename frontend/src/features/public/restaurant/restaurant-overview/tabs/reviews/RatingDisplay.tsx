import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import {
  Box,
  Divider,
  Rating,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { useRestaurant } from "@/contexts/RestaurantProvider";
import { useReviews } from "@/contexts/ReviewsProvider";
import { formatNumber } from "@/lib/utils/formatting.utils";

export default function RatingDisplay() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();
  const { reviewsData } = useReviews();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Box sx={{ p: 2, bgcolor: blueGrey[800] }}>
      <Typography
        component="h2"
        variant={isMobile ? "h6" : "h5"}
        gutterBottom
        sx={{ color: "white", fontWeight: 700 }}
      >
        {t("restaurant.overallScore")}
      </Typography>

      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          component="div"
          variant={isMobile ? "h4" : "h3"}
          sx={{ color: "white", fontWeight: 700 }}
        >
          {reviewsData?.avg_rating
            ? formatNumber(reviewsData.avg_rating, {
                maximumFractionDigits: 1,
              })
            : t("common.notAvailable")}
        </Typography>

        <Divider orientation="vertical" flexItem sx={{ bgcolor: grey[600] }} />

        <Stack spacing={1}>
          <Rating
            value={reviewsData?.avg_rating}
            icon={<StarIcon color="primary" />}
            emptyIcon={<StarBorderIcon color="primary" />}
            readOnly
          />

          <Typography component="div" variant="caption" sx={{ color: "white" }}>
            {t("restaurant.outOfReviews", { count: reviewsData?.count })}
          </Typography>

          <Typography component="div" variant="caption" sx={{ color: "white" }}>
            <Trans
              i18nKey="restaurant.reviewsDisclaimer"
              values={{ name: restaurantData.data.name }}
              components={{
                more: (
                  <Typography
                    component={Link}
                    variant="caption"
                    to="/how-do-i-leave-a-review"
                    sx={{
                      color: "white",
                      "&:hover": { textDecoration: "none" },
                    }}
                  />
                ),
              }}
            />
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
}
