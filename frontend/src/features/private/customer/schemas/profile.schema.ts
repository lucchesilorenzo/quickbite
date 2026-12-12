import { matchIsValidTel } from "mui-tel-input";
import z from "zod";

import { isAdult } from "@/lib/utils/validation.utils";

export const editFullNameFormSchema = z.object({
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
});

export const editEmailFormSchema = z.object({
  email: z.email({ error: "validation.invalidEmail" }),
});

export const editPasswordFormSchema = z
  .object({
    password: z
      .string()
      .trim()
      .min(8, "validation.passwordRequirements")
      .max(50, "validation.passwordTooLong")
      .check((ctx) => {
        if (!/[A-Z]/.test(ctx.value)) {
          ctx.issues.push({
            code: "custom",
            message: "validation.passwordUppercase",
            input: ctx.value,
          });
        }

        if (!/[a-z]/.test(ctx.value)) {
          ctx.issues.push({
            code: "custom",
            message: "validation.passwordLowercase",
            input: ctx.value,
          });
        }

        if (!/[0-9]/.test(ctx.value)) {
          ctx.issues.push({
            code: "custom",
            message: "validation.passwordNumber",
            input: ctx.value,
          });
        }

        if (!/[^A-Za-z0-9]/.test(ctx.value)) {
          ctx.issues.push({
            code: "custom",
            message: "validation.passwordSpecial",
            input: ctx.value,
          });
        }
      }),
    password_confirmation: z
      .string()
      .trim()
      .min(8, "validation.passwordRequirements")
      .max(50, "validation.passwordTooLong")
      .check((ctx) => {
        if (!/[A-Z]/.test(ctx.value)) {
          ctx.issues.push({
            code: "custom",
            message: "validation.passwordUppercase",
            input: ctx.value,
          });
        }

        if (!/[a-z]/.test(ctx.value)) {
          ctx.issues.push({
            code: "custom",
            message: "validation.passwordLowercase",
            input: ctx.value,
          });
        }

        if (!/[0-9]/.test(ctx.value)) {
          ctx.issues.push({
            code: "custom",
            message: "validation.passwordNumber",
            input: ctx.value,
          });
        }

        if (!/[^A-Za-z0-9]/.test(ctx.value)) {
          ctx.issues.push({
            code: "custom",
            message: "validation.passwordSpecial",
            input: ctx.value,
          });
        }
      }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    error: "validation.passwordsDoNotMatch",
    path: ["password_confirmation"],
  });

export const editPhoneNumberFormSchema = z.object({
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

export const editDateOfBirthFormSchema = z.object({
  date_of_birth: z
    .string()
    .trim()
    .min(1, "validation.fillDateOfBirth")
    .refine((data_of_birth) => isAdult(data_of_birth), {
      error: "validation.mustBeAdult",
    }),
});

export const editAddressFormSchema = z.object({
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

export type TEditFullNameFormSchema = z.infer<typeof editFullNameFormSchema>;

export type TEditEmailFormSchema = z.infer<typeof editEmailFormSchema>;

export type TEditPasswordFormSchema = z.infer<typeof editPasswordFormSchema>;

export type TEditPhoneNumberFormSchema = z.infer<
  typeof editPhoneNumberFormSchema
>;

export type TEditDateOfBirthFormSchema = z.infer<
  typeof editDateOfBirthFormSchema
>;

export type TEditAddressFormSchema = z.infer<typeof editAddressFormSchema>;

export type TEditPersonalInfoField =
  | TEditFullNameFormSchema
  | TEditEmailFormSchema
  | TEditPasswordFormSchema
  | TEditPhoneNumberFormSchema
  | TEditDateOfBirthFormSchema;
