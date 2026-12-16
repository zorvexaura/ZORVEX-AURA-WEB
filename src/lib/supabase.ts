import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** False until the two Supabase environment variables are set. */
export const isSupabaseConfigured = Boolean(url && key);

// Falls back to a placeholder so the site still loads without a database;
// every request then simply fails quietly and the related features stay hidden.
export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  key || 'placeholder-anon-key'
);
