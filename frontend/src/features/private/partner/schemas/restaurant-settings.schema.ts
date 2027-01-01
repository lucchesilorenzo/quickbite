import { matchIsValidTel } from "mui-tel-input";
import z from "zod";

import { translatedStringSchema } from "@/components/common/TranslatedField/translated-string.schema";
import { discountRates } from "@/features/private/partner/lib/data/offers.data";

const restaurantSettingsFeesFormDeliverySectionSchema = z.object({
  delivery_fee: z.coerce.number({
    error: (issue) =>
      issue.input === undefined
        ? "validation.deliveryFeeRequired"
        : "validation.deliveryFeeNumber",
  }),
  min_delivery_time: z.coerce
    .number({
      error: (issue) =>
        issue.input === undefined
          ? "validation.minDeliveryTimeRequired"
          : "validation.minDeliveryTimeNumber",
    })
    .positive("validation.minDeliveryTimePositive"),
  max_delivery_time: z.coerce
    .number({
      error: (issue) =>
        issue.input === undefined
          ? "validation.maxDeliveryTimeRequired"
          : "validation.maxDeliveryTimeNumber",
    })
    .positive("validation.maxDeliveryTimePositive"),
});

const restaurantSettingsFeesFormDeliveryOtherFeesSchema = z.object({
  service_fee: z.coerce.number({
    error: (issue) =>
      issue.input === undefined
        ? "validation.serviceFeeRequired"
        : "validation.serviceFeeNumber",
  }),
  min_amount: z.coerce.number({
    error: (issue) =>
      issue.input === undefined
        ? "validation.minOrderAmountRequired"
        : "validation.minOrderAmountNumber",
  }),
});

export const restaurantSettingsFeesFormSchema = z
  .object({
    ...restaurantSettingsFeesFormDeliverySectionSchema.shape,
    ...restaurantSettingsFeesFormDeliveryOtherFeesSchema.shape,
  })
  .refine((data) => data.min_delivery_time <= data.max_delivery_time, {
    message: "validation.minDeliveryTimeLessOrEqualMax",
    path: ["min_delivery_time"],
  });

export const restaurantSettingsDeliveryTimesFormSchema = z.object({
  delivery_days: z.array(
    z
      .object({
        day: z.string(),
        start_time: z.date().nullable(),
        end_time: z.date().nullable(),
        enabled: z.boolean(),
      })
      .refine(
        (data) =>
          (data.enabled && data.start_time && data.end_time) ||
          (!data.enabled && !data.start_time && !data.end_time),
        {
          message: "validation.startEndRequiredWhenEnabled",
          path: ["start_time"],
        },
      )
      .refine(
        (data) =>
          data.start_time === null ||
          data.end_time === null ||
          data.start_time < data.end_time,
        {
          message: "validation.startBeforeEnd",
          path: ["start_time"],
        },
      ),
  ),
});

export function restaurantSettingsOffersFormSchema(minAmount: number) {
  return z
    .object({
      discount_rate: z.union([
        z.literal(""),
        ...discountRates.map((rate) => z.literal(rate.value)),
      ]),
      min_discount_amount: z.coerce
        .number({
          error: (issue) =>
            issue.input === undefined
              ? "validation.minDiscountRequired"
              : "validation.minDiscountNumber",
        })
        .positive("validation.minDiscountPositive"),
    })
    .refine((data) => data.discount_rate, {
      message: "validation.discountRateRequired",
      path: ["discount_rate"],
    })
    .refine((data) => data.min_discount_amount >= minAmount, {
      message: "validation.minDiscountGreaterOrEqualMinOrder",
      path: ["min_discount_amount"],
    });
}

export const restaurantSettingsInfoFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.fillName")
    .max(50, "validation.nameTooLong"),
  description: translatedStringSchema({
    maxLength: 200,
    maxLengthKey: "validation.descriptionTooLong",
  }),
  street_address: z
    .string()
    .trim()
    .min(1, "validation.fillStreetAddress")
    .max(50, "validation.streetAddressTooLong"),
  building_number: z
    .string()
    .trim()
    .min(1, "validation.fillBuildingNumber")
    .max(50, "validation.buildingNumberTooLong"),
  postcode: z
    .string()
    .trim()
    .min(1, "validation.fillPostcode")
    .max(50, "validation.postcodeTooLong"),
  city: z
    .string()
    .trim()
    .min(1, "validation.fillCity")
    .max(50, "validation.cityTooLong"),
  state: z
    .string()
    .trim()
    .min(1, "validation.fillState")
    .max(50, "validation.stateTooLong"),
  email: z.email({ error: "validation.invalidEmail" }),
  phone_number: z
    .string()
    .trim()
    .refine(
      (phone_number) =>
        matchIsValidTel(phone_number, { onlyCountries: ["IT"] }),
      {
        error: "validation.invalidPhoneNumber",
      },
    ),
  categories: z
    .array(z.uuid())
    .min(1, "validation.selectAtLeastOneCategory")
    .max(3, "validation.maxThreeCategories"),
  logo: z.union([z.string(), z.instanceof(FileList)]).nullable(),
  cover: z.union([z.string(), z.instanceof(FileList)]).nullable(),
});

export type TRestaurantSettingsFeesFormSchema = z.infer<
  typeof restaurantSettingsFeesFormSchema
>;

export type TRestaurantSettingsDeliveryTimesFormSchema = z.infer<
  typeof restaurantSettingsDeliveryTimesFormSchema
>;

export type TRestaurantSettingsOffersFormSchema = z.infer<
  ReturnType<typeof restaurantSettingsOffersFormSchema>
>;

export type TRestaurantSettingsInfoFormSchema = z.infer<
  typeof restaurantSettingsInfoFormSchema
>;
