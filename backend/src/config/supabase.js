import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

// Uses the public/anon key. Use this client for verifying user access tokens.
export const supabaseAuth = createClient(env.supabaseUrl, env.supabaseAnonKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// Create a client carrying the signed-in user's access token. Supabase RLS
// policies then run as that user. Prefer this for student-owned data requests.
export function createUserSupabaseClient(accessToken) {
  return createClient(env.supabaseUrl, env.supabaseAnonKey, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

// Service-role access bypasses RLS. Only use on trusted server operations
// after authorization checks. Never expose this client/key to the browser.
export function createAdminSupabaseClient() {
  if (!env.supabaseServiceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not configured.');
  }
  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
