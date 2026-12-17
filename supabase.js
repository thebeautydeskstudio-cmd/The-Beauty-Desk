// Paste your Supabase Project URL and PUBLISHABLE key below.
// Never use your database password, service_role key or secret key here.
const SUPABASE_URL = "https://ovkqdwzolaiygzmnhijf.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_2mGY0VKq1ea6EGQImn8ONQ_dSwYv5ND";
if (window.supabase && !SUPABASE_URL.startsWith("PASTE_") && !SUPABASE_PUBLISHABLE_KEY.startsWith("PASTE_")) {
  window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
}
