import z from "zod";

export const addMenuCategoryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.fillMenuCategoryName")
    .max(30, "validation.menuCategoryNameTooLong"),
  description: z.string().trim().max(200, "validation.descriptionTooLong"),
});

export const editMenuCategoryFormSchema = z.object({
  ...addMenuCategoryFormSchema.shape,
});

export const addMenuItemFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.fillMenuItemName")
    .max(30, "validation.menuItemNameTooLong"),
  description: z.string().trim().max(200, "validation.descriptionTooLong"),
  price: z.coerce
    .number({
      error: (issue) =>
        issue.input === undefined
          ? "validation.priceRequired"
          : "validation.priceNumber",
    })
    .min(1, "validation.priceMin")
    .max(100, "validation.priceMax"),
  image: z.union([z.string(), z.instanceof(FileList)]).nullable(),
});

export const editMenuItemFormSchema = z.object({
  ...addMenuItemFormSchema.shape,
  is_available: z.boolean(),
});

export type TAddMenuCategoryFormSchema = z.infer<
  typeof addMenuCategoryFormSchema
>;

export type TEditMenuCategoryFormSchema = z.infer<
  typeof editMenuCategoryFormSchema
>;

export type TAddMenuItemFormSchema = z.infer<typeof addMenuItemFormSchema>;

export type TEditMenuItemFormSchema = z.infer<typeof editMenuItemFormSchema>;
