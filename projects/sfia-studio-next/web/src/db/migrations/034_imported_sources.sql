-- E1-A — durable imported sources.
-- Originals live in PostgreSQL bytea, separate from metadata and fragments.
-- No automatic retention. Hard delete removes active representations.

CREATE TABLE IF NOT EXISTS imported_source_uploads (
  id text PRIMARY KEY,
  owner_pilot_id text NOT NULL REFERENCES pilots(id),
  preparation_id text NOT NULL REFERENCES preparations(id),
  session_id text NOT NULL,
  original_filename text NOT NULL,
  detected_media_type text,
  byte_size integer NOT NULL,
  content_sha256 text NOT NULL,
  status text NOT NULL,
  refusal_code text,
  refusal_message text,
  staging_bytes bytea,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  CONSTRAINT imported_source_uploads_status_chk
    CHECK (status IN ('STAGED', 'REFUSED', 'CONSUMED', 'ABANDONED')),
  CONSTRAINT imported_source_uploads_size_chk
    CHECK (byte_size >= 0)
);

CREATE INDEX IF NOT EXISTS imported_source_uploads_scope_idx
  ON imported_source_uploads (owner_pilot_id, preparation_id, session_id, status);

CREATE TABLE IF NOT EXISTS imported_sources (
  id text PRIMARY KEY,
  owner_pilot_id text NOT NULL REFERENCES pilots(id),
  preparation_id text NOT NULL REFERENCES preparations(id),
  project_id text REFERENCES projects(id),
  origin_message_id text REFERENCES messages(id),
  origin_upload_id text,
  original_filename text NOT NULL,
  detected_media_type text NOT NULL,
  detected_family text NOT NULL,
  byte_size integer NOT NULL,
  content_sha256 text NOT NULL,
  status text NOT NULL,
  coverage text NOT NULL,
  user_status_label text NOT NULL,
  error_code text,
  error_message text,
  provenance_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  extraction_version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT imported_sources_status_chk
    CHECK (status IN ('ADMITTED', 'EXTRACTING', 'AVAILABLE', 'PARTIAL', 'FAILED')),
  CONSTRAINT imported_sources_coverage_chk
    CHECK (coverage IN ('NONE', 'PARTIAL', 'COMPLETE')),
  CONSTRAINT imported_sources_family_chk
    CHECK (detected_family IN (
      'PDF', 'WORD', 'SPREADSHEET', 'PRESENTATION', 'IMAGE', 'TEXT', 'UNSUPPORTED'
    ))
);

CREATE INDEX IF NOT EXISTS imported_sources_prep_idx
  ON imported_sources (preparation_id, created_at);
CREATE INDEX IF NOT EXISTS imported_sources_project_idx
  ON imported_sources (project_id, created_at)
  WHERE project_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS imported_sources_upload_uidx
  ON imported_sources (origin_upload_id)
  WHERE origin_upload_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS imported_source_originals (
  source_id text PRIMARY KEY REFERENCES imported_sources(id) ON DELETE CASCADE,
  content_sha256 text NOT NULL,
  bytes bytea NOT NULL
);

CREATE TABLE IF NOT EXISTS imported_source_fragments (
  id text PRIMARY KEY,
  source_id text NOT NULL REFERENCES imported_sources(id) ON DELETE CASCADE,
  ordinal integer NOT NULL,
  locator_kind text NOT NULL,
  locator_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  content_text text NOT NULL,
  content_sha256 text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT imported_source_fragments_ordinal_uidx UNIQUE (source_id, ordinal)
);

CREATE TABLE IF NOT EXISTS imported_source_jobs (
  id text PRIMARY KEY,
  source_id text NOT NULL REFERENCES imported_sources(id) ON DELETE CASCADE,
  status text NOT NULL,
  attempt_count integer NOT NULL DEFAULT 0,
  lease_owner text,
  lease_expires_at timestamptz,
  last_error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT imported_source_jobs_status_chk
    CHECK (status IN ('QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'))
);

CREATE INDEX IF NOT EXISTS imported_source_jobs_claim_idx
  ON imported_source_jobs (status, lease_expires_at, created_at);

CREATE TABLE IF NOT EXISTS imported_source_message_links (
  message_id text NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
  source_id text NOT NULL REFERENCES imported_sources(id) ON DELETE CASCADE,
  ordinal integer NOT NULL,
  PRIMARY KEY (message_id, source_id)
);

-- Minimal non-content deletion registry. Survives restore so deleted sources
-- are not re-exposed when an older backup is restored.
CREATE TABLE IF NOT EXISTS imported_source_deletions (
  source_id text PRIMARY KEY,
  owner_pilot_id text NOT NULL,
  preparation_id text NOT NULL,
  content_sha256 text NOT NULL,
  deleted_at timestamptz NOT NULL DEFAULT now()
);
