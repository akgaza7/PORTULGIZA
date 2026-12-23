# Portulgiza email verification setup

Preview-only until launch approval. Use an authorised transactional SMTP provider in the isolated preview Supabase project; the built-in free provider has a two-emails-per-hour limit and does not support custom templates. Keep the preview site URL set to the preview domain.

After configuring SMTP, set both **Confirm sign up** and **Magic link or OTP** templates to use a user-initiated confirmation on the app, not an automatic verification GET. For example (use separate subjects for confirmation and login):

```html
<h2>Portulgiza – verify your email</h2>
<p>Click below to verify your email and sign in. Your free trial starts only after verification.</p>
<p><a href="{{ .SiteURL }}/verify-email?token_hash={{ .TokenHash }}">Verify and continue</a></p>
<p>Alternatively enter this one-time code in Portulgiza: <strong>{{ .Token }}</strong></p>
<p>If you did not request this email, ignore it.</p>
```

Disable click tracking on the transactional email provider. Do not put credentials in the repository. A user must click the confirmation button or submit their code before a session is created; browser GET requests do not consume the hash. The verification code endpoint and PKCE callback use the same server-side, idempotent trial activation. Returning users do not receive a new trial.

Before production: verify actual delivery, mobile Gmail/Brave and desktop link and code, resend/rate-limit messaging, authenticated state, unchanged trial dates after repeat login, expired trial lock, progress and billing. Do not use the preview project's keys or settings in production.
