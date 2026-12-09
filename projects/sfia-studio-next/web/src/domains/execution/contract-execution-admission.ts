/** A persisted contract the Pilot may inspect and confirm. READY stays a historical status, not a required step. */
export function contractStatusAdmitsExecution(status: string): boolean {
  return status === "DRAFT" || status === "NEEDS_REVISION" || status === "READY";
}
