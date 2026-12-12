import z from "zod";

export const addReviewFormSchema = z.object({
  comment: z.string().trim().max(200, "validation.commentTooLong"),
  rating: z.coerce
    .number()
    .min(1, "validation.ratingRequired")
    .max(5, "validation.ratingRange"),
});

export type TAddReviewFormSchema = z.infer<typeof addReviewFormSchema>;
