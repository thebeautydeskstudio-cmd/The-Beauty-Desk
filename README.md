# The Beauty Desk — starter PWA

## Included
- Supabase email/password authentication
- Owner-only database access using Row Level Security
- Clients, services, appointments, financial entries and stock
- English / Portuguese interface
- PWA manifest and basic service worker

## Setup
1. Open `database.sql` and run it in Supabase SQL Editor. Back up first. It adds expected columns to your existing tables but cannot resolve incompatible column types automatically.
2. In `supabase.js`, replace `PASTE_PROJECT_URL` and `PASTE_PUBLISHABLE_KEY` with values from Supabase Project Settings → API.
3. Never paste your database password, `service_role` key or secret key into browser code.
4. Commit all files to the root of your GitHub repository.
5. In GitHub, open Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
6. Open the published HTTPS address and test sign-up and records before entering real client data.

## Important
This is an early foundation, not a finished commercial product. Public self-booking links, reminders, payment processing, subscription billing, exports, backups UI and complete GDPR workflows are not included yet. Add a privacy notice and data retention/deletion process before commercial use. Do not enter sensitive client information.

If the SQL editor shows an error because your existing tables have different structures, stop and send the exact error. Do not delete the tables.
