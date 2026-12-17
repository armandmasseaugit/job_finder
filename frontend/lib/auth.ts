import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null | undefined;

/** The Supabase client, or null when sign-in is not configured. */
export function getAuthClient(): SupabaseClient | null {
  if (client === undefined) {
    client = URL && KEY ? createClient(URL, KEY) : null;
  }
  return client;
}

/** Authorization header for the signed-in user; empty for anonymous visitors. */
export async function authHeaders(): Promise<Record<string, string>> {
  try {
    const { data } = (await getAuthClient()?.auth.getSession()) ?? {};
    const token = data?.session?.access_token;
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}
