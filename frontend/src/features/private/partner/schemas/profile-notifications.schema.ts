import z from "zod";

export const profileNotificationsFormSchema = z.object({
  new_order: z.boolean({ error: "validation.newOrderNotificationsRequired" }),
  new_review: z.boolean({ error: "validation.newReviewNotificationsRequired" }),
});

export type TProfileNotificationsFormSchema = z.infer<
  typeof profileNotificationsFormSchema
>;
