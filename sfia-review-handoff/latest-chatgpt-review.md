# Review Pack FULL — TRA-01 ensemble 2 — complétion intégrée

Date : 14/12/2026, 18:10 Europe/Paris.
Cycle 8, Critical, EVOL. GO Morris : TRA-01 LIVE ACTIVITY INTEGRATED COMPLETION.

## 1. Git Truth

Worktree `/Users/morris/Projects/sfia-wt-next-observability-finops`. Branche `feat/next-observability-finops`.
HEAD initial et distant de départ : `536ae4042a57e5e1d4bb25e9ae7e3f5d9293b840`.
Main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.
Handoff précédent : `65cbc80c3606541811a7fddc10a95864bb9b5d1b`, blob `f03e849d02d1b53ea6e8338bf70622ef12ad0db8`.
Checkpoint documentaire : `e859104b8fa6ee6a375e6da4f677154b284841d8`, non fusionné.
HEAD final distant : `42671562562fa01a739189ce52868183ea159f7f`.
Source servie : `a4d33f3d7f1d372cae3f92086a1af18b0f13618d`.
Arbre web de la source et du HEAD : `26b18695d19cff7bc20b336e41b398d835f72ceb`.
Push `536ae4042..426715625`. Aucun reset, rebase ou force push.

## 2. Périmètre réalisé

R1. Couverture comptable : entrée et sortie toutes deux présentes, sans limite d'incomplétude. Un agrégat inconnu avant ou après une contribution native ne la déclasse pas. Un seul côté mesuré non plus.

R2. `activityPurpose` facultatif sur les outils Zod sans `objective`. Normalisation 240, redaction, retrait avant l'exécution. Les missions gardent `objective` et `expectedResult`.

R3. L'historique draine `hasMore`. Le tour réel de 291 événements se lit en entier côté client, dans la limite de 40 pages.

R4. `activity-client.ts` est le lecteur commun du projet et du sas. Une requête à la fois. Fusion par séquence. Drain terminal sans remplacement ni course de 500 ms. Poll vide conservateur.

R5. Compteurs du bandeau : sources uniques, consultées, identifiées, consultations. Observation réelle : 53 sources, 51 consultées, 1 identifiée, 263 consultations.

R6. Sans clôture d'objectif, le badge n'est plus « Terminé ». Le tour UNKNOWN affiche « Limite ».

R7. DTO public. `ownerToken` et prompts exclus. JSON illisible isolé. `limit` 0, négatif ou fractionnaire refusé. Défaut 100, plafond 200.

Faits de mission : admission, refus, résultat disponible, échec, récupération, abandon. Durée seulement si début de tour et objectif terminal sont attestés.

## 3. Fichiers créés

- `web/src/domains/conversation/activity-purpose.ts`
- `web/src/domains/conversation/activity-client.ts`
- `web/tests/unit/activity-purpose.test.ts`

Leur contenu intégral est reproduit à la fin de ce pack.

## 4. Tests

- `activity-purpose.test.ts` : 4 tests, exit 0.
- `activity-labels`, bannière d'erreur, granularité des sources, consolidation PostgreSQL : 37 tests, exit 0.
- `cognitive-mission`, hiérarchie, projection : 21 tests, exit 0.
- Build Next : exit 0. BUILD_ID `RGZLQhqtvdhyb1qNdudNQ`.
- `tsc` signale encore `cognitive-mission.test.ts` L176, affectation d'un resolve sur un thunk. Fichier non modifié dans ce cycle. Le test Vitest passe.

La bannière d'interruption dit maintenant qu'aucune mutation n'est relancée et que l'intention d'effet reste ouverte. L'oracle existant passe sans avoir été affaibli.

## 5. LIVE-Q

| Critère | Statut |
| --- | --- |
| Q01 | BROWSER OBSERVED, synthétique. Signal pendant l'envoi, sans appel fournisseur. |
| Q02 | DETERMINISTIC PROVEN pour le schéma, le retrait et le fait. Pas de tour Nora réel. |
| Q03 | PARTIAL. Découverte distincte d'une consultation. Compteurs réels observés. |
| Q04 | NOT PROVEN sur une lecture supérieure à 64k nouvelle. |
| Q05 | NOT PROVEN. |
| Q06 | IMPLEMENTED. Faits branchés. Pas de mission réelle exécutée. |
| Q07 | PARTIAL. Les faits d'allocation existants restent lus. Politique non modifiée. |
| Q08 | NOT RE-TESTED. |
| Q09 | DETERMINISTIC PROVEN pour le badge. BROWSER OBSERVED : tour UNKNOWN = Limite. |
| Q10 | IMPLEMENTED. Poll vide conservateur, une requête en vol. Pas de panne injectée. |
| Q11 | PARTIAL. Drain codé et historique réel de 291 faits affiché. Pas de course artificielle. |
| Q12 | BROWSER OBSERVED sur l'historique du même composant. |
| Q13 | DETERMINISTIC PROVEN pour le filtre du détail et le refus de limit invalide. Pas de second Pilote rejoué. |
| Q14 | PARTIAL. Desktop réel. Largeur 390 et visionneuse non reprises dans ce cycle. |
| Q15 | DETERMINISTIC PROVEN pour C1. Pas de nouvelle invocation d'observation. |
| Q16 | PARTIAL. Historique réel intelligible. Investigation naturelle non lancée. |

LIVE/REAL NOT PROVEN. Aucun appel OpenAI.

## 6. Captures

BUILD `RGZLQhqtvdhyb1qNdudNQ`. Source `a4d33f3d7`. Le serveur est en mode LIVE. Les preuves navigateur de ce cycle ne sont pas un tour fournisseur.

- Historique réel, projet Adaptive S3, tour `tcmd_b026cba4-ef98-4285-a213-e7b6191508d6` : `tra01-completion-history-counts.png`. 53 sources, 51 consultées, 1 identifiée, 263 consultations, badge Limite.
- Tour synthétique, fetch intercepté dans le navigateur, POST jamais transmis : le DOM a montré ACTIVITÉ NORA, En cours, 00:27, la finalité « Comparer la cible et l'existant » et l'objectif de mission. La capture `tra01-completion-live-synthetic.png` a été prise après l'arrêt synthétique. Le pending de session créé par l'échec local a été retiré.

Les fichiers restent locaux. Ils ne sont pas dans Git.

## 7. Candidat DEV

URL `http://127.0.0.1:3100`. PID d'écoute 24427. Qualify pid 24388. Lane DEV. Base `sfia_next_dev`. Schéma 033. Version `0.0.0-dev`. Login 200.
Configuration : workspace `/tmp/sfia-c12-cursor-live-ws`, mode LIVE déjà présent, non modifié.
RECETTE port 3200, pid 39419, login 200, non relancée.

Publication : DEV SOURCE PUBLISHED — REMOTE VERIFIED.
HEAD distant `42671562562fa01a739189ce52868183ea159f7f`.
Source servie `a4d33f3d7f1d372cae3f92086a1af18b0f13618d`.
Arbres web égaux : `26b18695d19cff7bc20b336e41b398d835f72ceb`.

Diff distant du code : `536ae4042a57e5e1d4bb25e9ae7e3f5d9293b840..a4d33f3d7f1d372cae3f92086a1af18b0f13618d`.

## 8. Verdict

READY FOR CHATGPT REVIEW — LIVE RECEPTION PROOF PENDING.

La construction des orientations LIVE-A1 à LIVE-A4 et des écarts R1 à R7 est sur le candidat publié. La réception d'un tour Nora réel, facturable, reste soumise à un GO distinct. Ensemble 3 NOT STARTED. B1/B2 OPEN. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## Fichiers créés

### activity-purpose.ts
```
import { AsyncLocalStorage } from "node:async_hooks";
import { z } from "zod";

const PURPOSE_MAX = 240;
const purposeStore = new AsyncLocalStorage<string | null>();

/** Purpose expressed on the tool call that is currently executing. */
export function currentActivityPurpose(): string | null {
  return purposeStore.getStore() ?? null;
}

/** Descriptive, bounded, non-authoritative. Empty or secret-like text becomes absent. */
export function normalizeActivityPurpose(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const compact = value.replace(/\s+/g, " ").trim();
  if (!compact) return null;
  const redacted = compact
    .replace(/\bsk-[A-Za-z0-9]{8,}\b/g, "[REDACTED]")
    .replace(/\bBearer\s+[A-Za-z0-9._\-]{8,}/gi, "[REDACTED]");
  return [...redacted].slice(0, PURPOSE_MAX).join("");
}

type PurposeFact = {
  tool: string;
  purpose: string;
  status: "COMPLETED" | "FAILED";
};

type ToolWithSchema = {
  name?: string;
  parameters?: {
    extend?: (shape: Record<string, z.ZodTypeAny>) => unknown;
    shape?: Record<string, unknown>;
  };
  invoke?: (runContext: unknown, input: string, details?: unknown) => Promise<unknown>;
};

/**
 * Adds an optional activityPurpose to significant tool schemas and removes it
 * before the proprietary execute receives the arguments.
 * A missing or unusable purpose never blocks the tool.
 */
export function attachActivityPurpose<T extends ToolWithSchema>(
  tools: T[],
  record?: (fact: PurposeFact) => Promise<void>,
): T[] {
  return tools.map((item) => {
    const parameters = item.parameters;
    const shape = parameters?.shape;
    if (
      !parameters ||
      typeof parameters.extend !== "function" ||
      !shape ||
      "activityPurpose" in shape ||
      "objective" in shape
    ) {
      return item;
    }
    const nextParameters = parameters.extend({
      activityPurpose: z.string().nullable().optional(),
    });
    if (typeof item.invoke !== "function") {
      return { ...item, parameters: nextParameters } as T;
    }
    const invoke = item.invoke.bind(item);
    return {
      ...item,
      parameters: nextParameters,
      invoke: async (runContext: unknown, input: string, details?: unknown) => {
        let nextInput = input;
        let purpose: string | null = null;
        if (typeof input === "string") {
          try {
            const parsed = JSON.parse(input) as Record<string, unknown>;
            if (parsed && typeof parsed === "object" && "activityPurpose" in parsed) {
              purpose = normalizeActivityPurpose(parsed.activityPurpose);
              delete parsed.activityPurpose;
              nextInput = JSON.stringify(parsed);
            }
          } catch {
            purpose = null;
          }
        }
        try {
          const result = await purposeStore.run(purpose, () => invoke(runContext, nextInput, details));
          if (purpose && record) {
            await record({ tool: item.name ?? "outil", purpose, status: "COMPLETED" }).catch(() => undefined);
          }
          return result;
        } catch (error) {
          if (purpose && record) {
            await record({ tool: item.name ?? "outil", purpose, status: "FAILED" }).catch(() => undefined);
          }
          throw error;
        }
      },
    } as T;
  });
}
```
### activity-client.ts
```
"use client";

export type ActivityClientEvent = {
  sequence: number;
  nature: string;
  status: string;
  summary: string;
  phase: string;
  sourceRef?: string | null;
  detail?: Record<string, unknown> | null;
  createdAt?: string;
};

export type ActivityClientPage = {
  events?: ActivityClientEvent[];
  turnCommandId?: string;
  turnStatus?: string | null;
  hasMore?: boolean;
  nextAfterSequence?: number | null;
  startedAt?: string | null;
  closedAt?: string | null;
  degraded?: boolean;
};

export function activityPageQuery(afterSequence?: number): string {
  const query = new URLSearchParams();
  query.set("limit", "100");
  if (afterSequence != null && afterSequence > 0) {
    query.set("afterSequence", String(afterSequence));
  }
  return `?${query.toString()}`;
}

export function mergeActivityEvents(
  previous: ActivityClientEvent[],
  batch: ActivityClientEvent[],
): ActivityClientEvent[] {
  const bySequence = new Map<number, ActivityClientEvent>();
  for (const event of previous) bySequence.set(event.sequence, event);
  for (const event of batch) bySequence.set(event.sequence, event);
  return [...bySequence.values()].sort((left, right) => left.sequence - right.sequence);
}

export async function readActivityPage(
  url: string,
  signal?: AbortSignal,
): Promise<ActivityClientPage | null> {
  const response = await fetch(url, { signal });
  if (!response.ok) return null;
  const body = (await response.json()) as unknown;
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const page = body as ActivityClientPage;
  if (!Array.isArray(page.events)) return null;
  return page;
}

/** Follows the cursor. Stops if the cursor does not advance. Does not replace a partial read with silence. */
export async function drainActivityPages(
  baseUrl: string,
  startAfter = 0,
  signal?: AbortSignal,
): Promise<{
  events: ActivityClientEvent[];
  complete: boolean;
  startedAt: string | null;
  closedAt: string | null;
  turnStatus: string | null;
  turnCommandId: string | null;
}> {
  const events: ActivityClientEvent[] = [];
  let after = startAfter > 0 ? startAfter : 0;
  let startedAt: string | null = null;
  let closedAt: string | null = null;
  let turnStatus: string | null = null;
  let turnCommandId: string | null = null;
  for (let page = 0; page < 40; page += 1) {
    const body = await readActivityPage(`${baseUrl}${activityPageQuery(after > 0 ? after : undefined)}`, signal);
    if (!body) {
      return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
    }
    startedAt = body.startedAt ?? startedAt;
    closedAt = body.closedAt ?? closedAt;
    turnStatus = typeof body.turnStatus === "string" ? body.turnStatus : turnStatus;
    turnCommandId = body.turnCommandId ?? turnCommandId;
    events.push(...(body.events ?? []));
    if (body.hasMore !== true || body.nextAfterSequence == null) {
      return { events, complete: body.hasMore !== true, startedAt, closedAt, turnStatus, turnCommandId };
    }
    if (body.nextAfterSequence <= after) {
      return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
    }
    after = body.nextAfterSequence;
  }
  return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
}
```
### activity-purpose.test.ts
```
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { attachActivityPurpose, normalizeActivityPurpose } from "@/domains/conversation/activity-purpose";
import { parseActivityReadQuery, projectPublicActivityDetail } from "@/domains/conversation/activity-projection";
import { StudioError } from "@/lib/http-errors";

describe("activity purpose", () => {
  it("bounds and redacts a purpose without inventing one", () => {
    expect(normalizeActivityPurpose("  Vérifier la séparation.  ")).toBe("Vérifier la séparation.");
    expect(normalizeActivityPurpose("")).toBeNull();
    expect(normalizeActivityPurpose(12)).toBeNull();
    expect(normalizeActivityPurpose("clé sk-abcdefghijklmnopqrstuvwxyz")).toContain("[REDACTED]");
    expect([...normalizeActivityPurpose("é".repeat(300))!]).toHaveLength(240);
  });

  it("removes the purpose before the tool body and keeps the call when it is absent", async () => {
    const seen: unknown[] = [];
    const tool = {
      name: "read_git_file",
      parameters: z.object({ path: z.string() }),
      invoke: async (_ctx: unknown, input: string) => {
        seen.push(JSON.parse(input));
        return "ok";
      },
    };
    const [wrapped] = attachActivityPurpose([tool]);
    await wrapped!.invoke({}, JSON.stringify({ path: "a.ts" }));
    await wrapped!.invoke({}, JSON.stringify({ path: "b.ts", activityPurpose: "Vérifier la persistance" }));
    expect(seen[0]).toEqual({ path: "a.ts" });
    expect(seen[1]).toEqual({ path: "b.ts" });
  });
});

describe("activity read contract", () => {
  it("rejects a limit that would bypass the page cap", () => {
    expect(parseActivityReadQuery(new URL("http://local/activity")).limit).toBe(100);
    expect(parseActivityReadQuery(new URL("http://local/activity?limit=240")).limit).toBe(200);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?limit=0"))).toThrow(StudioError);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?limit=-1"))).toThrow(StudioError);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?limit=1.5"))).toThrow(StudioError);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?afterSequence=-3"))).toThrow(StudioError);
  });

  it("drops secrets and keeps the business fields", () => {
    const detail = projectPublicActivityDetail({
      coverage: "CONSULTED",
      activityPurpose: "Lire le journal",
      ownerToken: "secret-token",
      prompt: "hidden",
      ref: "doc_1",
    });
    expect(detail.coverage).toBe("CONSULTED");
    expect(detail.activityPurpose).toBe("Lire le journal");
    expect(detail.ownerToken).toBeUndefined();
    expect(detail.prompt).toBeUndefined();
  });
});
```
