import { createClient } from "@supabase/supabase-js";
import { env } from "../env.js";

// Service-role client: bypasses RLS. Only ever used server-side, after the
// caller's JWT has already been verified by requireAuth.
export const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});
