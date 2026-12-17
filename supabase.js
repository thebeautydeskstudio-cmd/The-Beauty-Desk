
const SUPABASE_URL = "https://ovkqdwzolaiygzmnhijf.supabase.co";

// Paste your Supabase PUBLISHABLE key between the quotes.
// Never use the Secret key here.
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_2mGY0VKq1ea6EGQImn8ONQ_dSwYv5ND";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
