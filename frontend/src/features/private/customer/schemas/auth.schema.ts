import z from "zod";

import { Locale } from "@/api/backend/models";

export const registerFormSchema = z
  .object({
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
