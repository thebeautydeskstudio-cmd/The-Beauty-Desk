# The Beauty Desk — PWA starter

A mobile-first, installable Progressive Web App starter for individual beauty professionals.

## Included
- Dashboard, appointments, clients, finances, stock and booking request preview
- Portuguese / English language toggle
- Local browser storage (localStorage)
- PWA manifest and service worker for install/offline shell caching
- Luxury beige, champagne and dark-brown visual identity

## Run locally
Because service workers require HTTPS or localhost, run a local server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Install on a phone
Deploy the folder to an HTTPS static host. Open the HTTPS address in Chrome on Android and choose **Install app** / **Add to Home screen**. On iPhone, open in Safari and use **Share → Add to Home Screen**.

## Important limitations
This is an early MVP starter, not a production booking platform:
- Data is stored only in the current browser/device and can be lost if browser data is cleared.
- No login, cloud database, multi-device sync, public booking URL, email/SMS reminders, payments, subscriptions or backups.
- Booking requests are local demo entries; they are not sent to a professional.
- No production GDPR/security review has been completed.

Before accepting real customer data, add authentication, a secure database, access controls, backups, privacy/consent flows, deletion/export tools and a reviewed privacy policy.
