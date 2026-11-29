-- Operation results for realization continuity, including replays that create no version.
-- Closure of an intervention points at the pilot decision. Historical rows stay untouched.

CREATE TABLE IF NOT EXISTS realization_continuity_operations (
  id text PRIMARY KEY,
  project_id text NOT NULL REFERENCES projects(id),
  pilot_id text NOT NULL REFERENCES pilots(id),
  operation_id text NOT NULL,
  contract_id text NOT NULL REFERENCES technical_contracts(id),
  contract_key text NOT NULL,
  fingerprint text NOT NULL,
  based_on_contract_id text,
  corrects_contract_id text,
  origin_attempt_id text,
  intervention_id text,
  operation_nature text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (project_id, operation_id)
);

ALTER TABLE realization_interventions
  ADD COLUMN IF NOT EXISTS closure_decision_id text REFERENCES human_decisions(id);
