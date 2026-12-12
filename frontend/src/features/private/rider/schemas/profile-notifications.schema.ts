import z from "zod";

export const profileNotificationsFormSchema = z.object({
  new_delivery: z.boolean({
    error: "validation.newDeliveryNotificationsRequired",
  }),
});

export type TProfileNotificationsFormSchema = z.infer<
  typeof profileNotificationsFormSchema
>;
