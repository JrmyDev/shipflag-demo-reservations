import { createClient } from "@supabase/supabase-js";
const url = "https://abcdefghijklmnop.supabase.co";
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = createClient(url, anonKey);
