import type { Context, Next } from "hono";
import { supabaseAdmin } from "../supabase/adminClient.js";
import type { AppEnv } from "../types.js";

export async function requireAuth(c: Context<AppEnv>, next: Next) {
  const header = c.req.header("Authorization");
  const token = header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : undefined;

  if (!token) {
    return c.json({ error: "Missing bearer token" }, 401);
  }

  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data.user) {
    return c.json({ error: "Invalid or expired session" }, 401);
  }

  c.set("userId", data.user.id);
  await next();
}
