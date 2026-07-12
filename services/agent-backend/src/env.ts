import { z } from "zod";

const EnvSchema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1),
  SUPABASE_URL: z.string().url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  AGENT_MODEL: z.string().default("claude-sonnet-5"),
  PORT: z.coerce.number().default(8787),
  CORS_ORIGIN: z.string().default("http://localhost:8081"),
});

export const env = EnvSchema.parse(process.env);
