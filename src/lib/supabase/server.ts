import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function requireEnv(name: "SUPABASE_URL" | "SUPABASE_SECRET_KEY"): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not set`);
  }
  return value;
}

/** Supabase JS expects the project URL, not the /rest/v1 endpoint. */
export function getSupabaseUrl(): string {
  return requireEnv("SUPABASE_URL").replace(/\/rest\/v1\/?$/, "");
}

/** Server-only client. Never import this from client components. */
export function createSupabaseServerClient(): SupabaseClient {
  return createClient(getSupabaseUrl(), requireEnv("SUPABASE_SECRET_KEY"), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
