import z from "zod";

import { translatedStringSchema } from "@/components/common/TranslatedField/translated-string.schema";

export const addMenuCategoryFormSchema = z.object({
  name: translatedStringSchema({
    required: true,
    requiredKey: "validation.fillMenuCategoryName",
    maxLength: 30,
    maxLengthKey: "validation.menuCategoryNameTooLong",
  }),
  description: translatedStringSchema({
    maxLength: 200,
    maxLengthKey: "validation.descriptionTooLong",
  }),
});

export const editMenuCategoryFormSchema = z.object({
  ...addMenuCategoryFormSchema.shape,
});
export const addMenuItemFormSchema = z.object({
  name: translatedStringSchema({
    required: true,
    requiredKey: "validation.fillMenuItemName",
    maxLength: 30,
    maxLengthKey: "validation.menuItemNameTooLong",
  }),
  description: translatedStringSchema({
    maxLength: 200,
    maxLengthKey: "validation.descriptionTooLong",
  }),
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
