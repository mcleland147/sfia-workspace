/**
 * Read-only discovery of the contracts Nora may consult.
 * Identity and ownership stay in the existing contract services.
 * A read never writes a version and never selects a contract for mutation.
 */

import { z } from "zod";
import { defineObservedReadTool } from "./activity-purpose";
import { getTechnicalContract, listTechnicalContracts } from "@/domains/execution/technical-contract";
import { TEXT_READ_MAX_CHARS, TEXT_READ_NOMINAL_CHARS, fitTextPayload, pageTextRead } from "./text-read-window";

export const CONTRACT_INDEX_PAGE = 20;
export const CONTRACT_READ_BUDGET = TEXT_READ_NOMINAL_CHARS;
export const CONTRACT_READ_WINDOW = TEXT_READ_MAX_CHARS;

type ContractRow = Awaited<ReturnType<typeof getTechnicalContract>>;

export function pageContractIndex<T>(items: T[], offset: number, pageSize = CONTRACT_INDEX_PAGE) {
  const start = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
  const slice = items.slice(start, start + pageSize);
  const remaining = Math.max(0, items.length - (start + slice.length));
  return {
    total: items.length,
    offset: start,
    returned: slice.length,
    remaining,
    coverage: remaining === 0 ? ("COMPLETE" as const) : ("PAGE" as const),
    items: slice,
  };
}

function currentVersionByKey(rows: ContractRow[]) {
  const current = new Map<string, number>();
  for (const row of rows) {
    const known = current.get(row.contractKey) ?? 0;
    if (row.version > known) current.set(row.contractKey, row.version);
  }
  return current;
}

export function contractIdentity(row: ContractRow, currentVersion: number) {
  return {
    contractId: row.id,
    contractKey: row.contractKey,
    title: row.body.title,
    interventionId: row.interventionId,
    version: row.version,
    status: row.status,
    fingerprint: row.fingerprint,
    historical: row.version !== currentVersion,
    currentVersion,
  };
}

export function readContinuationRefusal(input: {
  offset?: number | null;
  contractId?: string | null;
  contractKey?: string | null;
  version?: number | null;
  fingerprint?: string | null;
}): string | null {
  if ((input.offset ?? 0) <= 0) return null;
  if (!input.fingerprint?.trim()) return "Poursuite sans empreinte — aucune lecture.";
  if (!input.contractId && (input.version == null || !input.contractKey)) {
    return "Poursuite sans version exacte — aucune lecture.";
  }
  return null;
}

export function contractReferenceConflict(
  row: { contractKey: string; version: number },
  input: { contractKey?: string | null; version?: number | null },
): string | null {
  if (input.contractKey && input.contractKey !== row.contractKey) {
    return "Références incompatibles — aucune lecture.";
  }
  if (input.version != null && input.version !== row.version) {
    return "Références incompatibles — aucune lecture.";
  }
  return null;
}

export function projectContractReading(
  row: ContractRow,
  part: "full" | "instruction" | "volets" | "acceptance",
  budget = CONTRACT_READ_BUDGET,
  offset = 0,
  maxChars?: number | null,
) {
  const currentNote = "Lecture demandée. Aucune version n'est écrite.";
  const sections = {
    engagements: row.body.engagements,
    executor: row.body.executor,
    volets: row.body.volets,
    instruction: row.body.instructionText,
    acceptance: row.body.acceptance,
    exclusions: row.body.exclusions,
    risks: row.body.risks,
    stopConditions: row.body.stopConditions,
    reversibilityLimits: row.body.reversibilityLimits,
    gitScope: row.body.gitScope ?? null,
  };
  const requested =
    part === "instruction"
      ? { instruction: sections.instruction }
      : part === "volets"
        ? {
            volets: sections.volets,
            executor: sections.executor,
            exclusions: sections.exclusions,
            stopConditions: sections.stopConditions,
          }
        : part === "acceptance"
          ? { acceptance: sections.acceptance, risks: sections.risks, reversibilityLimits: sections.reversibilityLimits }
          : sections;
  const serialized = JSON.stringify(requested);
  const start = Math.max(0, offset);
  if (start > serialized.length) {
    return {
      coverage: "PAGE" as const,
      chars: serialized.length,
      budget,
      offset: start,
      nextOffset: null,
      excerpt: "",
      note: "Offset hors du texte de cette version. Aucune suite et aucune autre version n'est lue.",
    };
  }
  const page = pageTextRead({
    content: serialized,
    charOffset: start,
    maxChars: maxChars ?? CONTRACT_READ_WINDOW,
    remainingChars: budget,
  });
  if (!page.ok) {
    return {
      coverage: "PAGE" as const,
      chars: serialized.length,
      budget,
      offset: start,
      nextOffset: null,
      excerpt: "",
      note: page.reason === "BUDGET_EXHAUSTED"
        ? "Budget de lecture insuffisant. Aucune suite n'est renvoyée."
        : page.reason === "INVALID_SIZE"
          ? "Taille de lecture invalide. Aucune lecture."
          : "Offset hors du texte de cette version. Aucune suite et aucune autre version n'est lue.",
    };
  }
  if (page.coverage === "COMPLETE" && start === 0 && maxChars == null) {
    const full = {
      coverage: "COMPLETE" as const,
      chars: serialized.length,
      budget,
      offset: 0,
      nextOffset: null,
      note: currentNote,
      ...requested,
    };
    if (JSON.stringify(full).length <= budget) return full;
  }
  return {
    coverage: "PAGE" as const,
    chars: serialized.length,
    budget,
    offset: page.charOffset,
    nextOffset: page.nextCharOffset,
    excerpt: page.excerpt,
    charsReturned: page.charsReturned,
    note: "Fenêtre de cette version. La poursuite exige le contractId, la version, l'empreinte, la même partie et offset égal à nextOffset. Cette page n'est pas la couverture intégrale.",
  };
}

export async function listProjectContracts(input: {
  pilotId: string;
  projectId: string;
  offset?: number | null;
  includeHistorical?: boolean | null;
  budget?: { remainingChars: number };
}) {
  const rows = await listTechnicalContracts({ pilotId: input.pilotId, projectId: input.projectId });
  const currentVersions = currentVersionByKey(rows);
  const visible = input.includeHistorical
    ? rows
    : rows.filter((row) => row.version === currentVersions.get(row.contractKey));
  visible.sort((a, b) => a.contractKey.localeCompare(b.contractKey) || b.version - a.version);
  const page = pageContractIndex(visible, input.offset ?? 0);
  const payload = {
    ...page,
    items: page.items.map((row) => contractIdentity(row, currentVersions.get(row.contractKey) ?? row.version)),
    note: "Index du projet. Le texte intégral se lit avec read_project_contract. Cette lecture n'écrit rien.",
  };
  if (!input.budget) return payload;
  const size = JSON.stringify(payload).length;
  if (size <= input.budget.remainingChars) {
    input.budget.remainingChars -= size;
    return { ...payload, charsCharged: size };
  }
  return {
    total: payload.total,
    coverage: "DENIED" as const,
    reason: "CONSULTATION_BUDGET_EXHAUSTED",
    charsCharged: 0,
    note: "L'index n'est pas renvoyé. Le solde ne couvre pas cette page.",
  };
}

export async function readProjectContract(input: {
  pilotId: string;
  projectId: string;
  contractId?: string | null;
  contractKey?: string | null;
  version?: number | null;
  fingerprint?: string | null;
  part?: "full" | "instruction" | "volets" | "acceptance" | null;
  offset?: number | null;
  maxChars?: number | null;
  budget?: { remainingChars: number };
}) {
  const continuation = readContinuationRefusal(input);
  if (continuation) {
    return { found: false, coverage: "DENIED" as const, note: continuation };
  }
  const part = input.part ?? "full";
  if (input.contractId && input.contractKey) {
    const exact = await getTechnicalContract({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractId: input.contractId,
    }).catch(() => null);
    if (!exact || contractReferenceConflict(exact, input)) {
      return {
        found: false,
        coverage: "DENIED" as const,
        note: "Références incompatibles — aucune lecture.",
      };
    }
  }
  let row: ContractRow | null = null;
  if (input.contractId) {
    row = await getTechnicalContract({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractId: input.contractId,
    }).catch(() => null);
  } else if (input.contractKey) {
    const versions = await listTechnicalContracts({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractKey: input.contractKey,
    });
    const wanted = input.version ?? null;
    row =
      versions.find((item) => (wanted == null ? false : item.version === wanted)) ??
      (wanted == null
        ? versions.reduce<ContractRow | null>((best, item) => (!best || item.version > best.version ? item : best), null)
        : null);
  } else {
    return { found: false, coverage: "DENIED" as const, note: "Aucune référence de contrat — aucune lecture." };
  }
  if (!row || contractReferenceConflict(row, input) || (input.fingerprint && input.fingerprint !== row.fingerprint)) {
    return { found: false, coverage: "DENIED" as const, note: row ? "Références incompatibles — aucune lecture." : "Contrat introuvable dans ce projet — aucune lecture." };
  }
  const versions = await listTechnicalContracts({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractKey: row.contractKey,
  });
  const currentVersion = versions.reduce((max, item) => Math.max(max, item.version), row.version);
  const remaining = input.budget?.remainingChars ?? CONTRACT_READ_BUDGET;
  const reading = projectContractReading(row, part, remaining, input.offset ?? 0, input.maxChars);
  const identity = contractIdentity(row, currentVersion);
  let payload: Record<string, unknown> = {
    found: true,
    ...identity,
    ...reading,
  };
  if (input.budget && JSON.stringify(payload).length > input.budget.remainingChars && "excerpt" in reading && typeof reading.excerpt === "string") {
    const fitted = fitTextPayload({
      remainingChars: input.budget.remainingChars,
      excerpt: reading.excerpt,
      compose: (excerpt) => ({
        ...payload,
        excerpt,
        charsReturned: excerpt.length,
        nextOffset:
          reading.offset + excerpt.length < reading.chars ? reading.offset + excerpt.length : null,
        coverage: "PAGE",
      }),
    });
    if (!fitted.ok) {
      return {
        found: true,
        ...identity,
        coverage: "PAGE" as const,
        chars: reading.chars,
        budget: remaining,
        offset: reading.offset,
        nextOffset: reading.offset,
        excerpt: "",
        note: "Budget de lecture insuffisant. Aucune suite n'est renvoyée.",
      };
    }
    payload = fitted.payload;
  }
  if (input.budget) {
    const size = JSON.stringify(payload).length;
    if (size > input.budget.remainingChars) {
      return {
        found: true,
        ...identity,
        coverage: "PAGE" as const,
        chars: "chars" in reading ? reading.chars : 0,
        offset: "offset" in reading ? reading.offset : 0,
        nextOffset: null,
        excerpt: "",
        note: "Budget de lecture insuffisant. Le contrat n'est pas renvoyé partiellement sans son identité.",
      };
    }
    input.budget.remainingChars -= size;
  }
  return payload;
}

export function buildProjectContractReadTools(scope: {
  pilotId: string;
  projectId: string;
  budget?: { remainingChars: number };
}) {
  const listTool = defineObservedReadTool({
    name: "list_project_contracts",
    description:
      "List the contracts of the current project. Read only. Returns titles, interventions, keys, ids, versions and status. One page is not the whole registry: use offset while remaining is above zero. Does not choose or revise a contract.",
    parameters: z.object({
      offset: z.number().int().min(0).optional(),
      includeHistorical: z.boolean().optional(),
    }),
    execute: async (args: { offset?: number; includeHistorical?: boolean }) =>
      listProjectContracts({ ...scope, ...args }),
  });
  const readTool = defineObservedReadTool({
    name: "read_project_contract",
    description:
      "Read one page of a contract version of the current project. Read only. The nominal page is 64 000 characters. A smaller maxChars stays smaller. contractId reads that exact version. contractKey without version reads the current version. A later page must repeat contractId, version and fingerprint from the first response, with offset equal to nextOffset. A key alone must not continue a page. This tool never writes a version.",
    parameters: z.object({
      contractId: z.string().min(3).max(200).optional(),
      contractKey: z.string().min(3).max(200).optional(),
      version: z.number().int().positive().optional(),
      fingerprint: z.string().min(16).max(128).optional(),
      part: z.enum(["full", "instruction", "volets", "acceptance"]).optional(),
      offset: z.number().int().min(0).optional(),
      maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
    }),
    execute: async (args: {
      contractId?: string;
      contractKey?: string;
      version?: number;
      fingerprint?: string;
      part?: "full" | "instruction" | "volets" | "acceptance";
      offset?: number;
      maxChars?: number;
    }) => readProjectContract({ ...scope, ...args }),
  });
  return [listTool, readTool];
}
