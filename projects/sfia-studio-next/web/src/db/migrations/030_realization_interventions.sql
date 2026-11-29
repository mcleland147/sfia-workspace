-- Realization interventions. Additive. Historical contracts stay unattached.
-- New contract versions cannot be inserted without an intervention.

CREATE TABLE IF NOT EXISTS realization_interventions (
  id text PRIMARY KEY,
  project_id text NOT NULL REFERENCES projects(id),
  owner_pilot_id text NOT NULL REFERENCES pilots(id),
  title text NOT NULL,
  objective text NOT NULL,
  status text NOT NULL DEFAULT 'OPEN',
  closed_at timestamptz,
  closed_by_pilot_id text REFERENCES pilots(id),
  closure_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT realization_interventions_status_chk CHECK (status IN ('OPEN', 'CLOSED'))
);

CREATE INDEX IF NOT EXISTS realization_interventions_project_idx
  ON realization_interventions (project_id);

ALTER TABLE technical_contracts
  ADD COLUMN IF NOT EXISTS intervention_id text REFERENCES realization_interventions(id);

ALTER TABLE technical_contracts
  ADD COLUMN IF NOT EXISTS continuity_operation_id text;

ALTER TABLE technical_contracts
  ADD COLUMN IF NOT EXISTS corrects_contract_id text REFERENCES technical_contracts(id);

ALTER TABLE technical_contracts
  ADD COLUMN IF NOT EXISTS origin_attempt_id text REFERENCES effect_attempts(id);

CREATE INDEX IF NOT EXISTS technical_contracts_intervention_idx
  ON technical_contracts (intervention_id);

CREATE UNIQUE INDEX IF NOT EXISTS technical_contracts_continuity_operation_uidx
  ON technical_contracts (project_id, continuity_operation_id)
  WHERE continuity_operation_id IS NOT NULL;

CREATE OR REPLACE FUNCTION technical_contracts_require_intervention()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.intervention_id IS NULL THEN
    RAISE EXCEPTION 'realization intervention required for a new contract version';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS technical_contracts_require_intervention ON technical_contracts;
CREATE TRIGGER technical_contracts_require_intervention
  BEFORE INSERT ON technical_contracts
  FOR EACH ROW
  EXECUTE FUNCTION technical_contracts_require_intervention();
