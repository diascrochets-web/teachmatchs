# External services needed before enabling location and sign-in providers

The app does not need extra ChatGPT plugins for these features. The integrations use provider credentials configured in Supabase and Cloudflare.

## Google Maps place suggestions

- Create a Google Cloud project and enable Maps JavaScript API and Places API (New).
- Create a browser key and restrict it to the TeachMatchs domain and local development origin.
- Add the key as `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in the app's environment. This is a browser key, so use HTTP referrer restrictions and API restrictions; never use a server secret as a public key.
- Google requires billing for Maps Platform usage. Check its current pricing and set a budget alert before enabling this in production.

## Google sign-in

- Create a Google OAuth client in Google Cloud.
- Enable Google under Supabase Authentication → Providers and paste the client ID and secret there.
- Add the Supabase Auth callback URL shown in the provider settings to Google's authorized redirect URIs.
- Add the local and production app callback URLs to Supabase's allowed redirect URLs.

## Phone OTP

- Enable phone authentication in Supabase Auth.
- Configure a supported SMS provider (for example Twilio, Vonage, or MessageBird), including its credentials and sender settings.
- Set a Nigeria-aware SMS template/rate limit and test delivery to Nigerian mobile networks before production.

Keep provider secrets in Cloudflare Worker secrets or Supabase settings, never in source control. The app's email/password login already uses Supabase Auth; the launch-waitlist Resend key does not by itself configure Supabase's authentication email delivery.

## Supabase authentication email delivery

- Before real users rely on signup confirmations or password recovery, configure a custom SMTP provider in Supabase Authentication settings. Supabase's default SMTP is restricted to project team addresses and is intended for development, not production.
- The `RESEND_API_KEY` used by the Cloudflare Worker is not automatically wired into Supabase Auth. Configure Resend's SMTP credentials in Supabase Auth → SMTP Settings, then confirm the app callback URLs are allowed.
- Password recovery redirects through `/auth/callback?next=/reset-password`; keep that redirect path on the Supabase Auth allowlist.
