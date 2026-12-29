import "dotenv/config";
import { z } from "zod";
import process from "node:process";

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  CLIENT_URL: z.url(),
  DATABASE_URL: z.url(),

  GOOGLE_CLIENT_ID: z.string().min(1),

  JWT_ACCESS_SECRET: z.string().min(64),
});

const env = envSchema.parse(process.env);

export default env;