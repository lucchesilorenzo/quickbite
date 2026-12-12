import z from "zod";

export const editLocationFormSchema = z.object({
  house_number: z.coerce
    .number({
      error: (issue) => {
        if (issue.code === "invalid_type") {
          return { message: "validation.houseNumberNumber" };
        }
      },
    })
    .int("validation.houseNumberInteger")
    .positive("validation.houseNumberPositive"),
});

export type TEditLocationFormSchema = z.infer<typeof editLocationFormSchema>;
