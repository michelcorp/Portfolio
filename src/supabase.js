import { createClient } from '@supabase/supabase-js';

// Access environment variables using import.meta.env for Vite.
// The newer publishable key is preferred; the legacy anon key is still accepted.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Supabase URL configured:", Boolean(supabaseUrl));
  console.error("Supabase API key configured:", Boolean(supabaseKey));
  throw new Error("Supabase URL and a publishable (or anon) key are required. Check your .env file and ensure the variables are prefixed with VITE_ and the dev server was restarted.");
}

export const supabase = createClient(supabaseUrl, supabaseKey);
