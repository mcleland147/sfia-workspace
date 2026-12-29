-- E1-B — residual E1-A registry fields and imported-source cognitive projections.
-- Additive. Does not rewrite 027 or 034 history.

ALTER TABLE imported_source_deletions
  ADD COLUMN IF NOT EXISTS origin_upload_id text;

CREATE INDEX IF NOT EXISTS imported_source_deletions_upload_idx
  ON imported_source_deletions (origin_upload_id)
  WHERE origin_upload_id IS NOT NULL;

ALTER TABLE derived_embedding_chunks
  ALTER COLUMN project_id DROP NOT NULL;

ALTER TABLE derived_embedding_chunks
  DROP CONSTRAINT IF EXISTS derived_embedding_chunks_source_kind_check;

ALTER TABLE derived_embedding_chunks
  ADD CONSTRAINT derived_embedding_chunks_source_kind_check
  CHECK (source_kind IN (
    'acquis', 'subject', 'open_point', 'document_excerpt', 'imported_source'
  ));

ALTER TABLE derived_embedding_chunks
  DROP CONSTRAINT IF EXISTS derived_embedding_chunks_project_id_source_id_content_fingerprint_model_key;
ALTER TABLE derived_embedding_chunks
  DROP CONSTRAINT IF EXISTS derived_embedding_chunks_project_id_source_id_content_finge_key;

CREATE UNIQUE INDEX IF NOT EXISTS derived_embedding_chunks_scope_uidx
  ON derived_embedding_chunks (
    (COALESCE(project_id, '')),
    preparation_id,
    source_id,
    content_fingerprint,
    model
  );

CREATE INDEX IF NOT EXISTS derived_embedding_chunks_imported_idx
  ON derived_embedding_chunks (preparation_id, source_kind, deleted, revoked)
  WHERE source_kind = 'imported_source';
