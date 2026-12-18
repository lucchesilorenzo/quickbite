import { z } from "zod";

const envSchema = z.object({
  VITE_BACKEND_URL: z.url(),
  VITE_LOCATIONIQ_API_KEY: z.string(),
  VITE_REVERB_APP_KEY: z.string(),
  VITE_REVERB_HOST: z.string(),
  VITE_REVERB_PORT: z.coerce.number(),
  VITE_REVERB_SCHEME: z.string(),
  VITE_STRIPE_PUBLISHABLE_KEY: z.string(),
});

const env = envSchema.parse(import.meta.env);

export default env;
