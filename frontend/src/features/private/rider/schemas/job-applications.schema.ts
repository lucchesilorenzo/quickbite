import { matchIsValidTel } from "mui-tel-input";
import z from "zod";

export const jobApplicationFormSchema = z.object({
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
  resume: z
    .union([z.string(), z.instanceof(FileList), z.array(z.instanceof(File))])
    .check((ctx) => {
      const files =
        ctx.value instanceof FileList
          ? Array.from(ctx.value)
          : Array.isArray(ctx.value)
            ? ctx.value
            : [];

      if (files.length === 0) {
        ctx.issues.push({
          code: "custom",
          message: "validation.uploadResume",
          input: ctx.value,
        });
        return;
      }

      if (files[0].type !== "application/pdf") {
        ctx.issues.push({
          code: "custom",
          message: "validation.onlyPdfAllowed",
          input: ctx.value,
        });
      }
    }),
  declaration_accepted_at: z.boolean().refine((value) => value, {
    error: "validation.declarationRequired",
  }),
});

export type TJobApplicationFormSchema = z.infer<
  typeof jobApplicationFormSchema
>;
