import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const unavailableError = {
  message: "Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.",
};

const unavailableClient = {
  auth: {
    signUp: async () => ({ data: null, error: unavailableError }),
    signInWithPassword: async () => ({ data: null, error: unavailableError }),
  },
  from: () => ({
    select: async () => ({ data: [], error: unavailableError }),
  }),
} as unknown as SupabaseClient;

const supabase =
  supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey)
    : unavailableClient;

export default supabase;
