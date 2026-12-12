import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { Card, CardContent, Rating, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { ReviewResource } from "@/api/backend/models";
import { formatLocalizedDate } from "@/lib/utils/formatting.utils";

type ReviewProps = {
  review: ReviewResource;
};

export default function Review({ review }: ReviewProps) {
  useTranslation();

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" component="div">
          {review.customer?.first_name}
        </Typography>

        <Typography
          variant="caption"
          component="div"
          sx={{ fontWeight: 500, mb: 2 }}
        >
          {review.created_at &&
            formatLocalizedDate(review.created_at, "EEEE dd MMM yyyy")}
        </Typography>

        <Rating
          value={review.rating}
          icon={<StarIcon color="primary" />}
          emptyIcon={<StarBorderIcon color="primary" />}
          readOnly
          sx={{ mb: 2 }}
        />

        {review.comment && (
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{ fontWeight: 600 }}
          >
            {review.comment}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
