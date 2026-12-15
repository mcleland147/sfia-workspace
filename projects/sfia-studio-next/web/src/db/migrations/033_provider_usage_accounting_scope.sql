-- TRA-01 P1/P3 — additive ledger extension.
-- Historical rows stay NULL. No backfill, no NOT NULL, no invented defaults.

ALTER TABLE provider_usage_observations
  ADD COLUMN IF NOT EXISTS accounting_scope_id text,
  ADD COLUMN IF NOT EXISTS accounting_role text,
  ADD COLUMN IF NOT EXISTS observed_at timestamptz,
  ADD COLUMN IF NOT EXISTS observation_context jsonb;

ALTER TABLE provider_usage_observations
  DROP CONSTRAINT IF EXISTS provider_usage_observations_accounting_role_chk;

ALTER TABLE provider_usage_observations
  ADD CONSTRAINT provider_usage_observations_accounting_role_chk
  CHECK (accounting_role IS NULL OR accounting_role IN ('CONTRIBUTION', 'DETAIL'));

CREATE INDEX IF NOT EXISTS provider_usage_observations_lane_accounting_scope_idx
  ON provider_usage_observations (lane, accounting_scope_id)
  WHERE accounting_scope_id IS NOT NULL;
