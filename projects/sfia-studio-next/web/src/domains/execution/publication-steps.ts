import { StudioError } from "@/lib/http-errors";
import {
  publicationBranchFromCorrelationKey,
  resolvePublicationBranchName,
} from "./fingerprint";
import type { PublicationPlan, PublicationProgress, PublicationStep } from "./types";

/**
 * Canonical ML4 documentary publication sequence (new branch + file + PR).
 * Partial sequences are valid when the Pilote mandate does not require every step.
 */
export const NOMINAL_PUBLICATION_STEPS: readonly PublicationStep[] = [
  "CREATE_BRANCH",
  "PUBLISH_FILE",
  "OPEN_PR",
] as const;

const STEP_ORDER: readonly PublicationStep[] = [
  "CREATE_BRANCH",
  "PUBLISH_FILE",
  "OPEN_PR",
] as const;

const KNOWN = new Set<string>(STEP_ORDER);

function reject(message: string): never {
  throw new StudioError("INVALID_REQUEST", message, { exposeMessage: true, httpStatus: 400 });
}

/**
 * Strict validation of a steps list: known steps, no duplicates, canonical order,
 * PUBLISH_FILE mandatory.
 */
export function validatePublicationSteps(raw: unknown): PublicationStep[] {
  if (raw === null) reject("steps null refusé");
  if (!Array.isArray(raw)) reject("steps doit être un tableau");
  if (raw.length === 0) reject("steps vide refusé — PUBLISH_FILE obligatoire");

  const steps = raw.map((s) => String(s)) as string[];
  for (const s of steps) {
    if (!KNOWN.has(s)) reject(`étape inconnue refusée: ${s}`);
  }
  if (new Set(steps).size !== steps.length) reject("étape dupliquée refusée");
  if (!steps.includes("PUBLISH_FILE")) {
    reject("PUBLISH_FILE obligatoire dans la séquence");
  }

  let lastOrder = -1;
  for (const s of steps) {
    const order = STEP_ORDER.indexOf(s as PublicationStep);
    if (order <= lastOrder) {
      reject(`ordre invalide — attendu sous-séquence de ${STEP_ORDER.join("→")}, reçu ${steps.join("→")}`);
    }
    lastOrder = order;
  }
  return steps as PublicationStep[];
}

/** undefined → nominal default; otherwise strict validate (null/[] rejected). */
export function resolvePublicationSteps(raw: unknown): PublicationStep[] {
  if (raw === undefined) return [...NOMINAL_PUBLICATION_STEPS];
  return validatePublicationSteps(raw);
}

/**
 * Resolve the publication head Nora/Pilote qualified before correlation fallback.
 * git_native: `branch` without `head` means publish on that existing branch.
 */
export function resolveQualifiedPublicationHead(input: {
  explicitHead?: string | null;
  designatedBase?: string | null;
  openPullRequest?: boolean | null;
  /** git_native publish_document_revision — branch alone names the destination. */
  branchIsDestinationWhenHeadAbsent?: boolean;
}): string | null {
  const explicitHead = input.explicitHead?.trim() || null;
  const designatedBase = input.designatedBase?.trim() || null;
  if (explicitHead) return explicitHead;
  if (!designatedBase) return null;
  if (input.branchIsDestinationWhenHeadAbsent) return designatedBase;
  if (input.openPullRequest === false) return designatedBase;
  if (input.openPullRequest !== true && designatedBase !== "main") {
    return designatedBase;
  }
  return null;
}

export function assertPlanPublicationSteps(plan: Pick<PublicationPlan, "steps">): void {
  validatePublicationSteps(plan.steps);
}

/**
 * Resolve target head, publication head and steps from Pilote-qualified branches.
 * When base and head coincide, publication is a direct commit on the existing branch (no CREATE_BRANCH / OPEN_PR).
 */
export function resolvePublicationBinding(input: {
  correlationKey: string;
  targetBranch: string;
  publicationBranch?: string | null;
  steps?: PublicationStep[] | null;
  /** null/undefined: infer (PR only when distinct-head flow defaults). false: never OPEN_PR. true: include OPEN_PR when compatible. */
  openPullRequest?: boolean | null;
}): { targetBranch: string; publicationBranch: string; steps: PublicationStep[] } {
  const base = input.targetBranch.trim();
  if (!base) reject("Branche cible requise");

  if (input.steps === null) reject("steps null refusé");
  if (input.steps !== undefined && input.steps !== null && !Array.isArray(input.steps)) {
    reject("steps doit être un tableau");
  }
  if (Array.isArray(input.steps) && input.steps.length === 0) {
    reject("steps vide refusé — PUBLISH_FILE obligatoire");
  }

  if (input.steps != null && Array.isArray(input.steps) && input.steps.length > 0) {
    const steps = validatePublicationSteps(input.steps);
    if (input.openPullRequest === false && steps.includes("OPEN_PR")) {
      reject("OPEN_PR incompatible avec openPullRequest=false");
    }
    if (
      steps.includes("OPEN_PR") &&
      input.publicationBranch?.trim() &&
      input.publicationBranch.trim() === base
    ) {
      reject("OPEN_PR incompatible avec head=base — préciser une base de PR distincte");
    }
    const headInput = input.publicationBranch?.trim() || null;
    const resolved = resolvePublicationBranchName({
      correlationKey: input.correlationKey,
      targetBranch: base,
      publicationBranch: headInput,
      allowHeadEqualsTarget: !steps.includes("CREATE_BRANCH"),
    });
    if (!resolved.ok) {
      throw new StudioError(
        "INVALID_REQUEST",
        resolved.reason === "SAME_AS_BASE"
          ? "Branche de publication identique à la base avec CREATE_BRANCH — séquence incohérente"
          : "Nom de branche de publication invalide",
        { exposeMessage: true },
      );
    }
    return { targetBranch: base, publicationBranch: resolved.publicationBranch, steps };
  }

  const explicitHead = input.publicationBranch?.trim() || null;

  if (explicitHead && explicitHead === base) {
    return {
      targetBranch: base,
      publicationBranch: explicitHead,
      steps: ["PUBLISH_FILE"],
    };
  }

  if (explicitHead && explicitHead !== base) {
    if (input.openPullRequest === true) {
      return {
        targetBranch: base,
        publicationBranch: explicitHead,
        steps: ["CREATE_BRANCH", "PUBLISH_FILE", "OPEN_PR"],
      };
    }
    return {
      targetBranch: base,
      publicationBranch: explicitHead,
      steps: ["CREATE_BRANCH", "PUBLISH_FILE"],
    };
  }

  const publicationBranch = publicationBranchFromCorrelationKey(input.correlationKey);
  const wantPr = input.openPullRequest === true || input.openPullRequest == null;
  return {
    targetBranch: base,
    publicationBranch,
    steps: wantPr
      ? [...NOMINAL_PUBLICATION_STEPS]
      : ["CREATE_BRANCH", "PUBLISH_FILE"],
  };
}

/** Historical plans omit effectProviderMode → UNKNOWN (never invent REAL). */
export function qualifyPlanEffectProviderMode(
  plan: Pick<PublicationPlan, "effectProviderMode">,
): "REAL" | "SCRIPTED" | "UNKNOWN" {
  if (plan.effectProviderMode === "REAL" || plan.effectProviderMode === "SCRIPTED") {
    return plan.effectProviderMode;
  }
  return "UNKNOWN";
}

/**
 * Fail-closed gate before COMPLETED / D8 publicationRef.
 * Base SHA alone is never documentary proof.
 */
export function assertPublicationEffectProof(input: {
  plan: PublicationPlan;
  progress: PublicationProgress;
  commitSha: string | null | undefined;
}): void {
  assertPlanPublicationSteps(input.plan);

  if (!input.progress.filePublished) {
    throw new StudioError(
      "AMBIGUOUS",
      "PUBLISH_FILE non prouvé — COMPLETED / D8 refusés",
      { exposeMessage: true },
    );
  }
  if (!input.commitSha || input.commitSha.length === 0) {
    throw new StudioError(
      "AMBIGUOUS",
      "commitSha documentaire absent — COMPLETED / D8 refusés",
      { exposeMessage: true },
    );
  }
  if (input.plan.baseSha && input.commitSha === input.plan.baseSha) {
    throw new StudioError(
      "AMBIGUOUS",
      "SHA de base seul insuffisant comme preuve de publication documentaire",
      { exposeMessage: true },
    );
  }
  if (input.plan.steps.includes("CREATE_BRANCH") && !input.progress.branchCreated) {
    throw new StudioError(
      "AMBIGUOUS",
      "CREATE_BRANCH non prouvé — COMPLETED / D8 refusés",
      { exposeMessage: true },
    );
  }
  if (input.plan.steps.includes("OPEN_PR")) {
    const st = input.progress.prCurrentState;
    if (
      input.progress.prNumber == null ||
      !st ||
      st === "UNKNOWN" ||
      st === "ABSENT"
    ) {
      throw new StudioError(
        "AMBIGUOUS",
        "OPEN_PR non prouvée à distance — COMPLETED / D8 refusés",
        { exposeMessage: true },
      );
    }
  }
}