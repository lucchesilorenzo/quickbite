import z from "zod";

import {
  MAX_SALARY,
  MIN_SALARY,
  employmentTypes,
  jobPostStatuses,
} from "@/features/private/shared/lib/data/job-posts.data";
import { vehicles } from "@/features/private/shared/lib/data/vehicles.data";

export const addJobPostFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "validation.fillJobPostTitle")
    .max(50, "validation.jobPostTitleTooLong"),
  description_html: z.string(),
  description_text: z
    .string()
    .trim()
    .min(1, "validation.fillJobPostDescription")
    .max(2000, "validation.descriptionTooLong"),
  employment_type: z
    .enum(
      employmentTypes.map((type) => type.value),
      {
        error: "validation.invalidOption",
      },
    )
    .or(z.literal(""))
    .refine((data) => data !== "", {
      error: "validation.selectEmploymentType",
    }),
  vehicle_type: z
    .enum(
      vehicles.map((type) => type.value),
      {
        error: "validation.invalidOption",
      },
    )
    .or(z.literal(""))
    .refine((data) => data !== "", {
      error: "validation.selectVehicleType",
    }),
  salary: z
    .string()
    .trim()
    .refine(
      (data) => data === "" || (!isNaN(Number(data)) && Number(data) > 0),
      "validation.salaryValidNumber",
    )
    .transform((data) => (data === "" ? null : Number(data)))
    .refine(
      (data) => data === null || (data >= MIN_SALARY && data <= MAX_SALARY),
      "validation.salaryRange",
    ),
});

export const editJobPostFormSchema = z.object({
  ...addJobPostFormSchema.shape,
  status: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.enum(
      jobPostStatuses.map((status) => status.value),
      {
        error: "validation.invalidOption",
      },
    ),
  ),
});

export type TAddJobPostFormSchema = z.infer<typeof addJobPostFormSchema>;
export type TAddJobPostFormValues = z.input<typeof addJobPostFormSchema>;
export type TEditJobPostFormSchema = z.infer<typeof editJobPostFormSchema>;
export type TEditJobPostFormValues = z.input<typeof editJobPostFormSchema>;
