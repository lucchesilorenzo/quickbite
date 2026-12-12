import { matchIsValidTel } from "mui-tel-input";
import z from "zod";

import { Locale } from "@/api/backend/models";
import { isAdult } from "@/lib/utils/validation.utils";

export const registerFormSchema = z
  .object({
    business_name: z
      .string()
      .trim()
      .min(1, "validation.fillBusinessName")
      .max(50, "validation.businessNameTooLong"),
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
    email: z.email({ error: "validation.invalidEmail" }),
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
    date_of_birth: z
      .string()
      .trim()
      .min(1, "validation.fillDateOfBirth")
      .refine((data_of_birth) => isAdult(data_of_birth), {
        error: "validation.mustBeAdult",
      }),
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
    locale: z.enum(Object.values(Locale)),
  })
  .refine((data) => data.password === data.password_confirmation, {
    error: "validation.passwordsDoNotMatch",
    path: ["password_confirmation"],
  });

export const loginFormSchema = z.object({
  email: z.email({ error: "validation.invalidEmail" }),
  password: z.string().min(1, "validation.fillPassword"),
});

export type TRegisterFormSchema = z.infer<typeof registerFormSchema>;

export type TLoginFormSchema = z.infer<typeof loginFormSchema>;
