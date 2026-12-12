import { matchIsValidTel } from "mui-tel-input";
import z from "zod";

export const personalInfoFormSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(1, "validation.fillFirstName")
    .max(50, "validation.firstNameTooLong"),
  last_name: z
    .string()
    .trim()
    .min(1, "validation.fillLastName")
    .max(50, "validation.lastNameTooLong"),
  phone_number: z
    .string()
    .trim()
    .min(1, "validation.fillPhoneNumber")
    .refine(
      (phone_number) =>
        matchIsValidTel(phone_number, { onlyCountries: ["IT"] }),
      {
        error: "validation.invalidPhoneNumber",
      },
    ),
});

export const addressInfoFormSchema = z.object({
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
});

export const deliveryTimeFormSchema = z
  .object({
    delivery_type: z.enum(["asap", "schedule"]).or(z.null()),
    delivery_time: z.string(),
  })
  .refine(
    (data) =>
      data.delivery_type === "asap" ||
      (data.delivery_type === "schedule" && data.delivery_time),
    {
      message: "validation.selectDeliveryTime",
      path: ["delivery_time"],
    },
  );

export const orderNotesFormSchema = z.object({
  notes: z.string().trim().max(160, "validation.orderNotesTooLong"),
});

export const paymentMethodFormSchema = z.object({
  payment_method: z
    .enum(["cash", "online"], {
      error: "validation.invalidOption",
    })
    .optional()
    .refine((val) => val !== undefined, {
      message: "validation.selectPaymentMethod",
    }),
});

export type TPersonalInfoFormSchema = z.infer<typeof personalInfoFormSchema>;

export type TAddressInfoFormSchema = z.infer<typeof addressInfoFormSchema>;

export type TDeliveryTimeFormSchema = z.infer<typeof deliveryTimeFormSchema>;

export type TOrderNotesFormSchema = z.infer<typeof orderNotesFormSchema>;

export type TPaymentMethodFormSchema = z.infer<typeof paymentMethodFormSchema>;
