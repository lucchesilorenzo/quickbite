import { matchIsValidTel } from "mui-tel-input";
import z from "zod";

import { isAdult } from "@/lib/utils/validation.utils";

export const profileGeneralFormSchema = z.object({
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
  date_of_birth: z
    .string()
    .trim()
    .min(1, "validation.fillDateOfBirth")
    .refine((data_of_birth) => isAdult(data_of_birth), {
      error: "validation.mustBeAdult",
    }),
  vehicle_type: z.enum(["car", "scooter"], {
    error: "validation.selectValidVehicleType",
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
});

export type TProfileGeneralFormSchema = z.infer<
  typeof profileGeneralFormSchema
>;
