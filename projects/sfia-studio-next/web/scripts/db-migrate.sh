#!/usr/bin/env bash
# Apply studio core migrations in order on a target Postgres database.
# Defaults target the local DEV container/database — never RECETTE/STABLE.
# Fail-closed: any SQL error aborts the script (ON_ERROR_STOP + set -e).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CONTAINER="${SFIA_PG_CONTAINER:-sfia-next-dev-pg}"
DB_USER="${SFIA_PG_USER:-sfia_next_dev}"
DB_NAME="${SFIA_PG_DATABASE:-sfia_next_dev}"
MIGRATIONS_DIR="${ROOT}/src/db/migrations"

apply() {
  local file="$1"
  echo "Applying ${file} → ${CONTAINER}/${DB_NAME}"
  docker exec -i "${CONTAINER}" \
    psql -v ON_ERROR_STOP=1 -U "${DB_USER}" -d "${DB_NAME}" \
    < "${MIGRATIONS_DIR}/${file}"
}

apply "001_initial_studio_core.sql"
apply "002_session_auth_mode.sql"
apply "003_ml2_knowledge_documents.sql"
apply "004_ml2_integrity_corrective.sql"
apply "005_ml2_conversation_turn_command.sql"
apply "006_ml2_turn_owner_token.sql"
apply "007_ml3_pilotage_decisions.sql"
apply "008_git_collaboration.sql"
apply "009_publication_ref_attempt_unique.sql"
apply "010_github_app_user_oauth.sql"
apply "011_oauth_session_binding.sql"
apply "012_auth_concurrency_safety.sql"
apply "013_preparation_projection.sql"
apply "014_journal_d4_revisions.sql"
apply "015_trajectory_qualification.sql"
apply "016_initial_qualification_expected.sql"
apply "017_ml5_cursor_realization.sql"
apply "018_ml5_contract_reversibility.sql"
apply "019_ml5_qualification_history.sql"
apply "020_cognitive_work.sql"
apply "021_cognitive_contract_filiation.sql"
apply "022_provider_usage_observations.sql"
apply "023_provider_admin_usage_snapshots.sql"
apply "024_provider_admin_snapshot_provenance.sql"
apply "025_provider_admin_security_and_canon.sql"
apply "026_admin_collector_ops_and_password_null.sql"
apply "027_derived_embedding_chunks.sql"
apply "028_pilot_portfolio_organization.sql"
apply "029_preparation_title_and_project_name.sql"
apply "030_realization_interventions.sql"
apply "031_realization_continuity_operations.sql"
apply "032_human_expression_anchor.sql"
apply "033_provider_usage_accounting_scope.sql"
apply "034_imported_sources.sql"
apply "035_imported_source_continuity.sql"
apply "036_github_login_profile.sql"
apply "037_github_open_integration.sql"
echo "db:migrate OK (001→037)"