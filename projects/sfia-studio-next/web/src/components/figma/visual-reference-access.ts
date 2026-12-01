/**
 * Qualification gate for the visual reference route.
 * A URL parameter is not a boundary. The route exists in the build and
 * answers 404 unless this process was started for qualification.
 */
export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
  return env["STUDIO_VISUAL_REFERENCE"] === "1" && env["STUDIO_LANE"] !== "RECETTE";
}
