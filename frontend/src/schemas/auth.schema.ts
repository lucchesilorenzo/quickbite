import { z } from "zod";

export const forgotPasswordFormSchema = z.object({
  email: z.email({ error: "validation.invalidEmail" }),
});

export const resetPasswordFormSchema = z
  .object({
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
  })
  .refine((data) => data.password === data.password_confirmation, {
    error: "validation.passwordsDoNotMatch",
    path: ["password_confirmation"],
  });

export type TForgotPasswordFormSchema = z.infer<
  typeof forgotPasswordFormSchema
>;

export type TResetPasswordFormSchema = z.infer<typeof resetPasswordFormSchema>;
