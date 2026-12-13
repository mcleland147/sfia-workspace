/**
 * Exact piece identity for a consulted reference.
 * A category prefix is not enough.
 */

export type ConsultedPieceRef = {
  ref: string;
  coverage: string;
  versionOrSha?: string | null;
};

export type PieceConsultationTarget = {
  kind: "contract" | "sdk" | "handoff";
  attemptId: string;
  contractId?: string | null;
  contractFingerprint?: string | null;
  handoffId?: string | null;
};

export type PieceConsultation = {
  matched: boolean;
  coverage: "consulted" | "partial" | null;
  refs: string[];
};

function fingerprintDiverges(recorded: string | null | undefined, expected: string | null | undefined): boolean {
  const left = recorded?.trim() ?? "";
  const right = expected?.trim() ?? "";
  if (!/^[0-9a-f]{16,}$/i.test(left) || !/^[0-9a-f]{16,}$/i.test(right)) return false;
  const a = left.toLowerCase();
  const b = right.toLowerCase();
  return a !== b && !a.startsWith(b) && !b.startsWith(a);
}

function refMatches(item: ConsultedPieceRef, target: PieceConsultationTarget): boolean {
  const ref = item.ref.trim();
  if (target.kind === "contract") {
    const id = target.contractId?.trim();
    if (!id) return false;
    const exact = ref === `technical-contract:${id}`
      || ref === `d8:read_authorized_contract:${id}`
      || ref === `contract:${id}`
      || ref.startsWith(`contract:${id}@`);
    if (!exact || fingerprintDiverges(item.versionOrSha, target.contractFingerprint)) return false;
    return true;
  }
  if (target.kind === "sdk") {
    const attemptId = target.attemptId.trim();
    const exact = ref === `sdk-report:${attemptId}`
      || ref === `d8:read_sdk_original_report:${attemptId}`
      || ref === `realization:${attemptId}:sdk`
      || ref.startsWith(`realization:${attemptId}:sdk@`);
    return exact;
  }
  const attemptId = target.attemptId.trim();
  const handoffId = target.handoffId?.trim();
  const attemptScoped = ref === `realization:${attemptId}:handoff` || ref.startsWith(`realization:${attemptId}:handoff@`);
  const identified = Boolean(handoffId) && (
    ref === `handoff-report:${handoffId}` || ref === `d8:read_realization_handoff_report:${handoffId}`
  );
  return attemptScoped || identified;
}

export function matchPieceConsultation(
  target: PieceConsultationTarget,
  consulted: ConsultedPieceRef[] | null | undefined,
): PieceConsultation {
  const hits = (consulted ?? []).filter((item) =>
    (item.coverage === "CONSULTED" || item.coverage === "PARTIAL") && refMatches(item, target),
  );
  if (hits.length === 0) return { matched: false, coverage: null, refs: [] };
  const coverage = hits.some((item) => item.coverage === "CONSULTED") ? "consulted" : "partial";
  return { matched: true, coverage, refs: hits.map((item) => item.ref) };
}

export function coverageCaption(coverage: "consulted" | "partial" | null): string | null {
  if (coverage === "consulted") return "consulté";
  if (coverage === "partial") return "consultation partielle";
  return null;
}
