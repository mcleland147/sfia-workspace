/**
 * Fail-closed identity for the synthetic continuous-integration database.
 *
 * This does not relax the operator Vitest gate. It refuses the operator DEV
 * port, the RECETTE port, and the operator database names. The application
 * client consults it only when SFIA_CI_DATABASE_ISOLATION=synthetic.
 */

export const CI_DATABASE_NAME = "sfia_studio_next_ci";
export const CI_EVOLUTION_DATABASE_NAME = "sfia_studio_next_ci_previous";
export const CI_LOCAL_PORT = 5436;

const OPERATOR_PORTS = new Set([5433, 5434]);
const OPERATOR_DATABASES = new Set([
  "sfia_next_dev",
  "sfia_next_recette_ml4",
  "sfia_next_e2e",
]);

export class CiDatabaseGateError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
    this.name = "CiDatabaseGateError";
  }
}

function databaseName(pathname: string): string {
  return decodeURIComponent((pathname.replace(/^\//, "").split("/")[0] ?? ""));
}

export function assertCiLaneBoundary(): void {
  const lane = (process.env.STUDIO_LANE ?? "").trim();
  const synthetic = (process.env.SFIA_CI_DATABASE_ISOLATION ?? "").trim() === "synthetic";
  if (lane === "CI" && !synthetic) {
    throw new CiDatabaseGateError(
      "CI_LANE_WITHOUT_SYNTHETIC",
      "lane CI refuses a database connection without synthetic isolation",
    );
  }
  if (synthetic && lane !== "CI") {
    throw new CiDatabaseGateError(
      "CI_SYNTHETIC_LANE_FORBIDDEN",
      "synthetic isolation is incompatible with an operator lane",
    );
  }
}

export function assertApprovedCiDatabaseUrl(
  raw: string | undefined | null,
  options?: { allowEvolutionDatabase?: boolean; allowMaintenanceDatabase?: boolean },
): URL {
  assertCiLaneBoundary();
  if ((process.env.SFIA_CI_DATABASE_ISOLATION ?? "").trim() !== "synthetic") {
    throw new CiDatabaseGateError(
      "CI_DATABASE_ISOLATION_REQUIRED",
      "SFIA_CI_DATABASE_ISOLATION=synthetic is required before a CI database connection",
    );
  }
  if (raw == null || String(raw).trim() === "") {
    throw new CiDatabaseGateError("CI_DATABASE_URL_MISSING", "DATABASE_URL missing");
  }
  let url: URL;
  try {
    url = new URL(String(raw).trim());
  } catch {
    throw new CiDatabaseGateError("CI_DATABASE_URL_INVALID", "DATABASE_URL is not a valid URL");
  }
  if (url.protocol !== "postgres:" && url.protocol !== "postgresql:") {
    throw new CiDatabaseGateError("CI_DATABASE_PROTOCOL_FORBIDDEN", "protocol must be postgres");
  }
  const host = url.hostname.toLowerCase();
  const port = url.port === "" ? 5432 : Number(url.port);
  if (OPERATOR_PORTS.has(port)) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_OPERATOR_PORT_FORBIDDEN",
      "CI must not use the operator DEV or RECETTE Postgres port",
    );
  }
  const name = databaseName(url.pathname);
  if (!name || OPERATOR_DATABASES.has(name)) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_OPERATOR_NAME_FORBIDDEN",
      "CI must not use an operator database name",
    );
  }
  if (url.username !== "ci") {
    throw new CiDatabaseGateError(
      "CI_DATABASE_ROLE_FORBIDDEN",
      "CI database role must be the synthetic role",
    );
  }
  if (url.search || url.hash) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_OPTIONS_FORBIDDEN",
      "CI database URL must not carry connection options",
    );
  }
  const allowedNames = new Set([CI_DATABASE_NAME]);
  if (options?.allowEvolutionDatabase) allowedNames.add(CI_EVOLUTION_DATABASE_NAME);
  if (options?.allowMaintenanceDatabase) allowedNames.add("postgres");
  if (!allowedNames.has(name)) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_NAME_FORBIDDEN",
      "CI database name is not the synthetic continuous-integration database",
    );
  }
  const runtime = (process.env.CI_DATABASE_RUNTIME ?? "local").trim();
  if (runtime !== "local" && runtime !== "github-actions") {
    throw new CiDatabaseGateError(
      "CI_DATABASE_RUNTIME_FORBIDDEN",
      "CI database runtime is not local or github-actions",
    );
  }
  const serviceHost = host === "postgres";
  const loopback = host === "127.0.0.1" || host === "localhost";
  // Local qualification is loopback 5436 only. GitHub Actions maps its service to 5432.
  if (runtime === "github-actions" && serviceHost && port === 5432) return url;
  if (runtime === "github-actions" && loopback && port === 5432) return url;
  if (runtime === "local" && loopback && port === CI_LOCAL_PORT) return url;
  throw new CiDatabaseGateError(
    "CI_DATABASE_TARGET_FORBIDDEN",
    "CI database host and port are not an approved synthetic target",
  );
}
