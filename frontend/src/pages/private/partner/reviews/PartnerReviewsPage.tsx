import { useEffect } from "react";

import { Container } from "@mui/material";
import ReviewsProvider from "@partner/contexts/ReviewsProvider";
import ReviewsLayout from "@partner/restaurant/reviews/layouts/ReviewsLayout";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerReviewsPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.reviews.ratingsAndReviews")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <ReviewsProvider>
      <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
        <HeadingBlock title={t("partner.reviews.ratingsAndReviews")} />
        <ReviewsLayout />
      </Container>
    </ReviewsProvider>
  );
}
