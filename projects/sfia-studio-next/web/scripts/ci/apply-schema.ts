/**
 * Apply the ordered product migrations to an already-approved synthetic database.
 * Refuses operator ports and database names before opening a socket.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";
import {
  assertApprovedCiDatabaseUrl,
  CI_EVOLUTION_DATABASE_NAME,
} from "../../src/lib/ci-database-gate";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const migrationDir = path.join(root, "src/db/migrations");

function migrationFiles(): string[] {
  const files = readdirSync(migrationDir)
    .filter((name) => /^\d{3}_.+\.sql$/.test(name))
    .sort();
  files.forEach((name, index) => {
    const expected = String(index + 1).padStart(3, "0");
    if (name.slice(0, 3) !== expected) {
      throw new Error(`migration sequence gap at ${name}`);
    }
  });
  return files;
}

function filesThrough(revision: string): string[] {
  return migrationFiles().filter((name) => name.slice(0, 3) <= revision);
}

async function apply(sql: postgres.Sql, files: string[]) {
  for (const name of files) {
    const body = readFileSync(path.join(migrationDir, name), "utf8");
    await sql.unsafe(body);
  }
}

async function proveFreshInstall(url: string) {
  const sql = postgres(url, { max: 1, onnotice: () => undefined });
  await apply(sql, migrationFiles());
  const objects = await sql<{ interventions: string | null; operations: string | null }[]>`
    select to_regclass('public.realization_interventions') as interventions,
           to_regclass('public.realization_continuity_operations') as operations`;
  const trigger = await sql<{ n: number }[]>`
    select count(*)::int as n from pg_trigger
    where tgname = 'technical_contracts_require_intervention' and not tgisinternal`;
  if (!objects[0]?.interventions || !objects[0]?.operations || trigger[0]?.n !== 1) {
    throw new Error("fresh install did not reach the current realization schema");
  }
  const latest = migrationFiles().at(-1);
  console.log(`fresh_install files=${migrationFiles().length} latest=${latest} trigger=present`);
  await sql.end();
}

async function proveEvolution(adminUrl: URL) {
  const maintenance = new URL(adminUrl.toString());
  maintenance.pathname = "/postgres";
  assertApprovedCiDatabaseUrl(maintenance.toString(), { allowMaintenanceDatabase: true });
  const admin = postgres(maintenance.toString(), { max: 1, onnotice: () => undefined });
  await admin.unsafe(`drop database if exists ${CI_EVOLUTION_DATABASE_NAME}`);
  await admin.unsafe(`create database ${CI_EVOLUTION_DATABASE_NAME}`);
  await admin.end();

  const previous = new URL(adminUrl.toString());
  previous.pathname = `/${CI_EVOLUTION_DATABASE_NAME}`;
  assertApprovedCiDatabaseUrl(previous.toString(), { allowEvolutionDatabase: true });
  const sql = postgres(previous.toString(), { max: 1, onnotice: () => undefined });
  await apply(sql, filesThrough("029"));
  const before = await sql<{ present: string | null }[]>`
    select to_regclass('public.realization_interventions') as present`;
  if (before[0]?.present) throw new Error("revision 029 unexpectedly contains realization interventions");
  await sql.unsafe(`insert into pilots (id, display_name) values ('pilot_ci_history', 'Historique')`);
  await sql.unsafe(`insert into projects (id, owner_pilot_id, name) values ('prj_ci_history', 'pilot_ci_history', 'Historique')`);
  await sql.unsafe(`
    insert into technical_contracts (
      id, project_id, pilot_id, contract_key, version, fingerprint, status, instruction_text
    ) values (
      'ctr_ci_history', 'prj_ci_history', 'pilot_ci_history', 'history', 1, 'fp-history', 'DRAFT', 'contrat historique'
    )`);
  await apply(sql, migrationFiles().filter((name) => name.slice(0, 3) > "029"));
  const attached = await sql<{ n: number }[]>`
    select count(*)::int as n from technical_contracts
    where id = 'ctr_ci_history' and intervention_id is null`;
  if (attached[0]?.n !== 1) throw new Error("historical contract received an invented intervention");
  let rejected = false;
  try {
    await sql.unsafe(`
      insert into technical_contracts (
        id, project_id, pilot_id, contract_key, version, fingerprint, status, instruction_text
      ) values (
        'ctr_ci_new', 'prj_ci_history', 'pilot_ci_history', 'new', 1, 'fp-new', 'DRAFT', 'sans intervention'
      )`);
  } catch (error) {
    rejected = String(error).includes("realization intervention required");
  }
  if (!rejected) throw new Error("a new contract without an intervention was accepted");
  console.log("evolution 029_to_current historical_unattached=1 new_without_intervention=rejected");
  await sql.end();
}

async function main() {
  const url = assertApprovedCiDatabaseUrl(process.env.DATABASE_URL);
  await proveFreshInstall(url.toString());
  if (process.argv.includes("--prove-evolution")) await proveEvolution(url);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "schema application failed";
  console.error(message.split("\n")[0]);
  process.exit(1);
});
