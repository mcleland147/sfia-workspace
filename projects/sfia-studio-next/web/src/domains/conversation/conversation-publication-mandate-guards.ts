/**
 * Plan coverage for a conversational publication mandate.
 * Compares structured qualification values with the prepared plan.
 * The pilot sentence is not interpreted.
 */
import type { PublicationPlan } from "@/domains/execution/types";

export function assertPublicationMandateCoversPlan(input: {
  userStatement?: string;
  qualifiedPath: string | null;
  qualifiedBranch: string | null;
  plan: PublicationPlan;
}):
  | { ok: true }
  | { ok: false; reason: string; reasonCode: string } {
  const norm = (p: string) => p.replace(/\\/g, "/").trim();
  const qualifiedPath = input.qualifiedPath?.trim() ? norm(input.qualifiedPath) : "";
  if (qualifiedPath && qualifiedPath !== norm(input.plan.targetPath)) {
    return {
      ok: false,
      reason: "Chemin du mandat hors plan exécutable préparé",
      reasonCode: "PLAN_DRIFT",
    };
  }
  const qualifiedBranch = input.qualifiedBranch?.trim() || "";
  if (qualifiedBranch) {
    const allowed = new Set(
      [input.plan.targetBranch, input.plan.publicationBranch].filter(Boolean).map((b) => b.trim()),
    );
    if (!allowed.has(qualifiedBranch)) {
      return {
        ok: false,
        reason: "Branche du mandat hors plan exécutable préparé",
        reasonCode: "PLAN_DRIFT",
      };
    }
  }
  return { ok: true };
}
