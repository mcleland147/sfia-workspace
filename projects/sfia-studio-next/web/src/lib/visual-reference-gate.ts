/**
 * Positive gate for the visual qualification process.
 * A URL parameter is not a boundary. Every other configuration stays closed,
 * including RECETTE, STABLE, an empty lane, and DEV without the E2E build.
 */
export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
  return env["STUDIO_VISUAL_REFERENCE"] === "1"
    && env["STUDIO_E2E"] === "1"
    && env["STUDIO_LANE"] === "DEV";
}
