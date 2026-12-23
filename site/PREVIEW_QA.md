# Portulgiza preview-only release checklist

This branch requires an isolated Supabase test database (not the production project). Do not deploy to main or promote to production until all checks pass. Apply the proposed SQL in `supabase/migrations/` **only** after confirming the existing schema and backing up the appropriate database. The branch assumes the existing `subscribers` and `learning_progress` schema.

Preview environment variables (scope to this preview branch; enter secrets using the secure Vercel dashboard):
- NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY (test database only)
- NEXT_PUBLIC_SITE_URL (preview-specific), APP_BASE_URL
- STRIPE_SECRET_KEY (test key), STRIPE_MONTHLY_PRICE_ID (test 4.99 GBP monthly price), STRIPE_WEBHOOK_SECRET (test webhook)
- RESEND_API_KEY, PORTULGIZA_EMAIL_FROM (test sender/mailbox), CRON_SECRET (random server-only secret)
- PORTULGIZA_RETENTION_ENABLED=false; PORTULGIZA_PROGRESS_PURGE_ENABLED=false until explicit isolated retention testing

Configure the test Supabase Auth allowlist for the exact preview URL and /auth/confirm callback. Use test Stripe payments and test recipient addresses only. Never use production secret keys or production learner records in preview.

## Acceptance
1. Validate sign-up: on a successful send, the name/email form and submit button are replaced by the Email sent — check and verify confirmation, showing the recipient and verification instructions. Error/expired states must keep the form usable. Validate magic-link callback; verify trial starts only when link verified, lasts 14 days and does not restart.
2. Anonymous /arcade/start should deny access or redirect to signup; free trial should access START only; active subscriber without all START lessons cannot enter SMOOTH/STURDY directly; after START completion both higher levels open.
3. For each of three levels play all seven games, including correct/wrong answers, keyboard/mobile controls and pause. Listen to recorded European Portuguese question and English browser speech (device voices vary). Check all audio files.
4. Play on two devices with the same test account; progress combines without duplicates; another account cannot read it; retry after lost connection and reload.
5. Verify test checkout, webhook signature, successful subscription, cancellation, and expiry. No real charge.
6. Retention: expired/canceled account retains progress for 90 days from the reliable trial/paid-period end. Send notices at least seven days and one day before deletion; defer deletion if warnings were not sent. Active/trialing/past-due accounts must not be purged. Deletion removes lesson/game progress, not identity/billing. Use synthetic test accounts only; verify RPC grants and RLS. Enable the two retention flags only in the isolated test environment for controlled tests.
7. Confirm live domain still points to the previous main deployment. Release only with owner's approval.
