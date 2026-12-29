-- E3 — attested GitHub login on the canonical user profile.
-- Additive and nullable. No backfill from email, display name, or D9 identity.

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS github_login text;
