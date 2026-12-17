// Paste your Supabase Project URL and PUBLISHABLE key below.
// Never use your database password, service_role key or secret key here.
const SUPABASE_URL = "PASTE_PROJECT_URL";
const SUPABASE_PUBLISHABLE_KEY = "PASTE_PUBLISHABLE_KEY";
if (window.supabase && !SUPABASE_URL.startsWith("PASTE_") && !SUPABASE_PUBLISHABLE_KEY.startsWith("PASTE_")) {
  window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
}