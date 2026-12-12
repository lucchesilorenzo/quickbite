import { useCreateReview } from "@customer/hooks/reviews/useCreateReview";
import {
  TAddReviewFormSchema,
  addReviewFormSchema,
} from "@customer/schemas/review.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { Button, Rating, Stack, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { OrderResource } from "@/api/backend/models";
import FormHelperTextError from "@/components/common/FormHelperTextError";

type AddReviewFormProps = {
  order: OrderResource;
  setOpenAddReviewDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AddReviewForm({
  order,
  setOpenAddReviewDialog,
}: AddReviewFormProps) {
  const { t } = useTranslation();
  const { mutate: createReview, isPending: isCreating } = useCreateReview({
    restaurantSlug: order.restaurant?.slug ?? "",
    setOpenAddReviewDialog,
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(addReviewFormSchema),
    defaultValues: {
      comment: "",
      rating: 0,
    },
  });

  function onSubmit(data: TAddReviewFormSchema) {
    createReview({ ...data, order_id: order.id });
  }

  return (
    <Stack
      component="form"
      autoComplete="off"
      noValidate
      spacing={4}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Controller
        name="comment"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            multiline
            autoComplete="off"
            label={t("customer.reviews.addComment")}
            placeholder={t("customer.reviews.commentPlaceholder")}
            maxRows={4}
            error={!!errors.comment}
            helperText={
              errors.comment?.message && (
                <FormHelperTextError message={errors.comment.message} />
              )
            }
            fullWidth
            sx={{ minWidth: 150 }}
          />
        )}
      />

      <Controller
        name="rating"
        control={control}
        render={({ field }) => (
          <Stack spacing={1}>
            <Typography variant="body1">
              {t("customer.reviews.rateExperience")}
            </Typography>

            <Rating
              value={Number(field.value)}
              onChange={(_, value) => field.onChange(value)}
              icon={<StarIcon color="primary" fontSize="large" />}
              emptyIcon={<StarBorderIcon color="primary" fontSize="large" />}
            />

            {errors.rating?.message && (
              <FormHelperTextError message={errors.rating.message} />
            )}
          </Stack>
        )}
      />

      <Button
        type="submit"
        loading={isSubmitting || isCreating}
        loadingIndicator={t("common.saving")}
        variant="contained"
      >
        {t("common.save")}
      </Button>
    </Stack>
  );
}
