-- E4 — bind a D9 authorization to the GitHub App registration that issued it.
-- Additive and nullable. Historical rows stay readable; tokens from another
-- registration are not reused.

ALTER TABLE integration_authorizations
  ADD COLUMN IF NOT EXISTS app_id text;
