import { TRegisterFormSchema } from "@rider/schemas/auth.schema";

export const steps: {
  title: string;
  subtitle: string;
  fields: (keyof TRegisterFormSchema)[];
}[] = [
  {
    title: "rider.register.requirements",
    subtitle: "rider.register.requirements",
    fields: [],
  },
  {
    title: "rider.register.personalInfo",
    subtitle: "rider.register.personalInfo",
    fields: ["first_name", "last_name", "email", "phone_number"],
  },
  {
    title: "rider.register.location",
    subtitle: "rider.register.location",
    fields: ["street_address", "building_number", "postcode", "city", "state"],
  },
  {
    title: "rider.register.vehicle",
    subtitle: "rider.register.vehicle",
    fields: ["vehicle_type"],
  },
  {
    title: "rider.register.accountSecurity",
    subtitle: "rider.register.accountSecurity",
    fields: ["password", "password_confirmation"],
  },
  {
    title: "rider.register.finishYourRegistration",
    subtitle: "rider.register.finishYourRegistration",
    fields: [],
  },
];
