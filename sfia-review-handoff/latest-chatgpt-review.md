# Review Pack FULL — C5 reprise pré-effet

Date : 2026-11-30, Europe/Paris.
GO Morris : correctif générique de reprise pré-effet, correction de provenance liée, tests, documentation propriétaire, publication Git DEV, actualisation du runtime DEV, réconciliation de la tentative existante, reprise réelle laissée au Pilote, Review Pack FULL et Review Handoff.
Cycle : 8 — Delivery projet, continuation C5. Profil : Critical. Typologie : INC. SEF : D3.
Aucun nouveau contrat. Aucune seconde tentative. Aucune nouvelle HumanDecision de mandat. Aucun GO Nora LIVE. Aucun lot 3 ni lot 4.

Verdict de ce pack : C5 — PRE-EFFECT RECOVERY RESTORED — AWAITING PILOT RESUME.

La qualification LIVE/REAL n'est pas déclarée réussie. Morris n'a pas encore cliqué sur « Reprendre la réalisation ».

## Git Truth

Initial, vérifié avant modification :
- Dépôt mcleland147/sfia-workspace, worktree local, branche sfia/next-ml5-integrated-delivery-20261123.
- HEAD 77c2841c2a0e4755cdbdd413a2d8818aa7b18938, tree 9074f3e6018c44c8f4a716ac871e935a4c3c31d9.
- origin/main 997897fd7cf914771e7d08e8030dc7123fab7d25.
- Branche documentaire docs/next-openai-studio-convergence-20261126 à c475992ff56a3401606e3a25a21069c594f358eb, tree d372434e70413365f3956d31e4526a267a753b56.
- Review Handoff précédent e370ed15d0e572f20455e1e94b005d98eeeaac99, blob 1190b71154efc994bc47d79c6dc27a43e6d29f95.
- Aucune PR produit. Temporaires historiques non commités.

Final produit :
- Commit 5860d622a68cfac142a57fb80a5bc4d7727c8c30.
- Tree 5b4150e9739f448af6f2ae552676db71f07a3c18.
- Push fast-forward 77c2841c..5860d622.
- Distant refs/heads/sfia/next-ml5-integrated-delivery-20261123 = 5860d622a68cfac142a57fb80a5bc4d7727c8c30.
- Aucune PR. Aucun merge. Aucun push de main. CI NOT RUN — BY MANDATE.

Le SHA du handoff de ce cycle est absent de ce pack : il est produit après cette écriture.

## Sources lues

SFIA v2.6 depuis main, blobs vérifiés :
- method/sfia-fast-track/core/sfia-cycle-routing-guide.md, 3315bbae4757ad42255d16cba47d9e32be2a7842.
- prompts/templates/sfia-cycle-execution-template.md, f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1.
- method/sfia-fast-track/core/sfia-rules-and-guardrails.md, 675de2df07602d8f88d51ee03ddddd4ca4ebd2ea.
- method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md, 673545f945e0ba1e9e57647c0c316bbc46c1a402.
- Politique ENV 14b61f0d1265cf85fcca09b028dd09bd8c71597f.
- Versioning 8bc93e0fafac0f981c446e978a37f5f93d183875.

Conception v0.15, blob d216fdd8239cdc30bc3b62dab1c94c94c89f8213 : §5.11, §5.16, §5.17.
Suivi ML5, blob 47ca0b3ae490eee776b3a48a50fb2c6f6d2312e7 : §7.9 prioritaire.
Review Handoff e370ed15 lu. SDK local @cursor/sdk 1.4.2 inspecté. Schéma 031 inchangé.

## Cause racine

Le chemin LIVE appelle la résolution de clé, puis Agent.create, puis agent.send. Le SDK 1.4.2 valide le modèle avant de créer l'agent local. L'incident du 30 novembre a renvoyé HTTP 401 Invalid User API Key pendant Agent.create, avant toute ligne d'agent et avant agent.send.

Le service avait déjà persisté l'intention et franchi la barrière Studio. Le catch général a posé terminalStatus unknown, DISPATCH_SEND_FAILED et le statut AMBIGUOUS. priorSendMayHaveOccurred traite sendRequestedAt comme un envoi possible. claimCursorAttempt refuse alors une nouvelle réservation. Cette protection est conservée.

providerInvokedAt date le franchissement de la barrière Studio. Ce n'est pas un accusé fournisseur. Il bloquait aussi la reprise. Le chemin de réconciliation observait un run identifié, pas un refus antérieur à la création du run.

## Contrat de reprise retenu

Situation A. Un AuthenticationError ou un ConfigurationError, ou un message commençant par CURSOR_SDK_UNAVAILABLE ou LIVE_SDK_NOT_ARMED, uniquement avant création d'agent et avant run, produit un refus de démarrage. Le mandat, la tentative et l'historique restent. resumeOpen permet une action explicite ultérieure. Ce n'est pas un retry.

Situation B. Une erreur pendant agent.send, après un agent, après un run, ou une exception non classée, reste un effet possible. Aucun renvoi.

Situation C. Un run identifié est observé. Aucun nouvel envoi.

Situation D. STOP, révocation, contrat obsolète, empreinte ou mode divergent : aucun envoi.

La reprise exige la qualification serveur, le recontrôle d'autorité, la même empreinte de transmission, l'absence de STOP, l'action explicite du Pilote, puis un claim atomique qui consomme resumeOpen. L'expiration d'un claim, l'absence de runId, l'absence de publication Git ou une déclaration du navigateur ne suffisent pas.

Le cas historique n'a pas de phase SDK enregistrée. Il n'est pas converti par le texte seul. /reconcile le qualifie seulement si le magasin local du workspace existe, contient zéro agent, zéro run et zéro événement, et si les limites persistées contiennent DISPATCH_SEND_FAILED et le texte exact Invalid User API Key. Un magasin absent ou illisible ne compte pas comme vide. Les événements déjà persistés ne sont pas réécrits.

La persistance interne « Le contrat intégral est persisté avant l'appel » est désormais un fait STUDIO. Une substitution de test reste SUBSTITUTE. L'événement historique déjà marqué SUBSTITUTE est conservé. Une observation STUDIO supplémentaire trace la réconciliation sans le remplacer.

## Preuve de non-effet et réconciliation

Avant correction, la tentative efx_33074063-69f2-4a12-bbbe-f31074948a46 était AMBIGUOUS, mode LIVE, sans agentId, runId, ackReceivedAt ni runObservedAt. sendRequestedAt 2026-11-30T16:57:02.255Z. providerInvokedAt 2026-11-30T16:57:03.541Z. Limites exactement DISPATCH_SEND_FAILED et Invalid User API Key. Décision dec_62ec7328-94c9-4122-adc4-4f54a603b99d, CURSOR_EXECUTION_MANDATE, 2026-11-30T16:57:00.918Z. Contrat tctr_a2196875 version 1 READY, empreinte ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0. Empreinte de transmission 6fa354f098f68f815daa211cf9ec34256e46823f3b29bbf111539c4efc3a5cac.

Le magasin local existait et contenait 0 agent, 0 run, 0 événement, relu en lecture seule avant réarmement. Cursor.auth.status était logged-in. Cursor.me a retourné m.cleland@live.fr, clé nommée sfia-next-dev-sdk, userId 371048031. La clé n'est pas reproduite. CURSOR_API_KEY est absente du runtime.

Après démarrage, le superviseur existant a observé la tentative et la réconciliation a écrit preEffectRefusal source HISTORICAL_STORE_CORRELATION, phase before_agent, effectEstablished false, resumeOpen true, qualifiedAt 2026-11-30T17:36:43.397Z. Le POST /reconcile explicite a confirmé le même état. Il n'a pas envoyé. Le statut reste AMBIGUOUS. Une seule tentative Cursor existe pour ce projet. Le HEAD du bac à sable reste 8c398c494dd918272aab5b2653777c6c21d2e76e.

## Autorité, fencing et mandat

claimCursorAttempt n'est pas assoupli. claimPreEffectResume ne s'applique qu'à une qualification SDK_PHASE ou HISTORICAL_STORE_CORRELATION, phase before_agent, effet non établi, reprise encore ouverte, sans identité fournisseur et sans claim actif. L'UPDATE SQL consomme resumeOpen. Un second appel ne gagne pas. sendRequestedAt et providerInvokedAt ne sont pas effacés. La décision n'est pas remplacée.

Une reprise LIVE revérifie Cursor.auth.status et Cursor.me avant le claim. Une authentification absente n'envoie rien. Après le claim, le gate réel, l'empreinte, le contrat READY et l'absence de STOP sont revérifiés. Un mode divergent refuse avant l'appel fournisseur.

## Tests

Données isolées, base e2e, mode SCRIPTED forcé par la suite :
- 90 tests ciblés passés : autorité, claim, dispatch, perte d'ACK, continuité, supervision, gate C5, triple restitution, présentation, qualification de phase.
- 21 tests repassés après le durcissement de la source de qualification, dont les quatre nouveaux cas PostgreSQL et les sept cas unitaires.
- Refus avant agent qualifié. Le même 401 après un agent n'ouvre pas la reprise. Une exception non classée reste indéterminée. Le texte seul ou un magasin absent ne qualifient pas. Le magasin vide existant plus les deux limites qualifient. Un agent ou une ligne dans le magasin ne qualifient pas.
- Une reprise qualifiée a un seul claim gagnant. Le second est refusé. La décision, sendRequestedAt, providerInvokedAt et l'observation du premier échec restent.
- Un dispatch de reprise scripté se termine une fois. Le second appel est idempotent et n'envoie pas de nouveau.
- TypeScript : 16 diagnostics historiques, aucun dans les fichiers de ce cycle. Le diagnostic node:sqlite a été retiré par un typage local.
- ESLint des fichiers touchés : 0 erreur. Avertissements préexistants non traités.
- next build réussi. Build servi : uQ5wsAMeGg_2yw9n6Zzb4.
- git diff --check propre avant commit.

## Parcours navigateur

Projet isolé proj_8008ae15-021a-4904-a9f4-2552ff2bbb14, tentative efx_ec763754-3cde-445f-a9ae-1cbaaed672cc, plan SCRIPTED, distinct de la qualification. La page Exécution a affiché : « La réalisation n'a pas démarré. L'authentification auprès de Cursor a été refusée. Votre autorisation reste enregistrée. » Le bouton « Reprendre la réalisation » était présent. Après rechargement, la même tentative et le bouton restaient. Le clic a reçu « Mode divergent — aucun envoi fournisseur. » Le claim n'a pas été consommé, aucun agent n'a été créé, le magasin de qualification est resté vide. Cette donnée isolée ne prouve pas un envoi SDK. Elle prouve que le bouton agit sur la tentative affichée et que le serveur refuse avant un envoi lorsque le mode diverge.

Page réelle ouverte, non cliquée :
http://127.0.0.1:3100/projects/proj_31db2993-dbff-47fb-9f8e-0dc02ac64035?surface=execution
Projet Qualification Cursor — Chantiers360. Même message. Bouton « Reprendre la réalisation » visible. Tentative toujours efx_33074063, décision toujours dec_62ec7328, resumeOpen true.

## Runtime DEV

- http://127.0.0.1:3100
- node PID 32061
- Build uQ5wsAMeGg_2yw9n6Zzb4
- Source 5860d622a68cfac142a57fb80a5bc4d7727c8c30
- SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=DEV
- Nora SCRIPTED par STUDIO_NORA_SIMULATED_PROVIDER=1 et SFIA_AUTONOMOUS_NORA_AVIS=0
- SFIA_C5_QUALIFICATION_SDK=sdk
- CURSOR_API_KEY absente, SFIA_CURSOR_LIVE_WAIT absent, SFIA_CURSOR_FAULT_AFTER_SEND absent
- RECETTE inchangée : node PID 68594, 127.0.0.1:3200
- Version 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Le redémarrage n'a pas envoyé. Il a seulement permis au superviseur existant d'observer et de qualifier le non-effet.

## Preuves réelles

Non exercées. Morris doit cliquer lui-même sur « Reprendre la réalisation ». Aucune triple restitution, aucun agent, aucun run, aucune publication Chantiers360 nouvelle. Le HEAD observé reste 8c398c494dd918272aab5b2653777c6c21d2e76e.

## Réserves

- Le périmètre GitHub du compte machine reste plus large que mcleland147/chantiers360. Morris l'a accepté pour cette qualification bornée. Ce cycle ne le requalifie pas.
- L'idempotence fournisseur après perte d'ACK, l'annulation réelle et la reprise après crash ne sont pas prouvées.
- Aucune liste cloud indépendante des agents n'a été obtenue. La preuve de non-effet est le magasin local existant et vide, corrélé aux horodatages et aux limites déjà persistées.
- Le volet 5 du contrat reste dense. Il n'est pas modifié.
- La comparaison graphique exhaustive reste une réserve de RECETTE.
- Les seize diagnostics TypeScript historiques restent.
- Le projet isolé de preuve navigateur reste dans la base DEV. Il n'est pas la tentative de qualification.

## Statuts

C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
LOT 1 NOT ACCEPTED.
LOT 2 IN PROGRESS.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
NOT ADOPTED.

## Création — cursor-pre-effect.ts

```typescript
/**
 * Pre-effect refusal versus a possible provider effect.
 * A message, a missing id, or an expired claim never qualifies a resume by itself.
 */

export type CursorDispatchPhase = "before_agent" | "send" | "after_send" | "indeterminate";

export type PreEffectRefusal = {
  phase: "before_agent";
  code: "AUTHENTICATION_REJECTED" | "CONFIGURATION_INVALID";
  source: "SDK_PHASE" | "HISTORICAL_STORE_CORRELATION";
  effectEstablished: false;
  resumeOpen: boolean;
  qualifiedAt: string;
  evidence: string[];
  resumeConsumedAt?: string | null;
};

export class CursorPhaseError extends Error {
  readonly phase: CursorDispatchPhase;
  readonly effectMayHaveStarted: boolean;
  readonly code: string;
  readonly agentId: string | null;
  readonly runId: string | null;

  constructor(input: {
    message: string;
    phase: CursorDispatchPhase;
    effectMayHaveStarted: boolean;
    code: string;
    agentId?: string | null;
    runId?: string | null;
  }) {
    super(input.message);
    this.name = "CursorPhaseError";
    this.phase = input.phase;
    this.effectMayHaveStarted = input.effectMayHaveStarted;
    this.code = input.code;
    this.agentId = input.agentId ?? null;
    this.runId = input.runId ?? null;
  }
}

/** Attested only when the SDK rejected the call before it returned an agent. */
export function attestedPreCreateRefusal(
  error: unknown,
): { code: PreEffectRefusal["code"] } | null {
  if (!error || typeof error !== "object") return null;
  const name = "name" in error && typeof error.name === "string" ? error.name : "";
  const message = error instanceof Error ? error.message : "";
  if (name === "AuthenticationError") return { code: "AUTHENTICATION_REJECTED" };
  if (name === "ConfigurationError") return { code: "CONFIGURATION_INVALID" };
  if (
    message.startsWith("CURSOR_SDK_UNAVAILABLE") ||
    message.startsWith("LIVE_SDK_NOT_ARMED")
  ) {
    return { code: "CONFIGURATION_INVALID" };
  }
  return null;
}

export function phaseErrorForDispatchFailure(input: {
  error: unknown;
  agentId: string | null;
  runId: string | null;
}): CursorPhaseError {
  const message = input.error instanceof Error ? input.error.message : "error";
  if (input.agentId || input.runId) {
    return new CursorPhaseError({
      message,
      phase: input.runId ? "after_send" : "send",
      effectMayHaveStarted: true,
      code: "SEND_UNQUALIFIED",
      agentId: input.agentId,
      runId: input.runId,
    });
  }
  const attested = attestedPreCreateRefusal(input.error);
  if (attested) {
    return new CursorPhaseError({
      message,
      phase: "before_agent",
      effectMayHaveStarted: false,
      code: attested.code,
      agentId: null,
      runId: null,
    });
  }
  return new CursorPhaseError({
    message,
    phase: "indeterminate",
    effectMayHaveStarted: true,
    code: "INDETERMINATE",
    agentId: null,
    runId: null,
  });
}

export function startupRefusalFromPhase(error: unknown): PreEffectRefusal | null {
  if (!(error instanceof CursorPhaseError)) return null;
  if (error.effectMayHaveStarted || error.phase !== "before_agent" || error.agentId || error.runId) {
    return null;
  }
  if (error.code !== "AUTHENTICATION_REJECTED" && error.code !== "CONFIGURATION_INVALID") return null;
  return {
    phase: "before_agent",
    code: error.code,
    source: "SDK_PHASE",
    effectEstablished: false,
    resumeOpen: true,
    qualifiedAt: new Date().toISOString(),
    evidence: ["SDK_PHASE", error.code, "NO_AGENT", "NO_SEND"],
    resumeConsumedAt: null,
  };
}

const HISTORICAL_AUTH_TEXT = "Invalid User API Key";

/**
 * Bounded correlation for an attempt recorded before phase qualification.
 * The authentication text is required and insufficient. The local store must
 * exist and contain no agent, run, or event, and the attempt must carry no
 * provider identity. Any missing proof returns null.
 */
export function historicalPreEffectCorrelation(input: {
  limits?: string[] | null;
  agentId?: string | null;
  runId?: string | null;
  ackReceivedAt?: string | null;
  runObservedAt?: string | null;
  stopRequestedAt?: string | null;
  store: { exists: boolean; agents: number; runs: number; events: number } | null;
}): PreEffectRefusal | null {
  if (input.stopRequestedAt || input.agentId || input.runId || input.ackReceivedAt || input.runObservedAt) {
    return null;
  }
  if (!input.store?.exists) return null;
  if (input.store.agents !== 0 || input.store.runs !== 0 || input.store.events !== 0) return null;
  const limits = input.limits ?? [];
  if (!limits.includes("DISPATCH_SEND_FAILED") || !limits.includes(HISTORICAL_AUTH_TEXT)) return null;
  return {
    phase: "before_agent",
    code: "AUTHENTICATION_REJECTED",
    source: "HISTORICAL_STORE_CORRELATION",
    effectEstablished: false,
    resumeOpen: true,
    qualifiedAt: new Date().toISOString(),
    evidence: [
      "NO_PROVIDER_IDENTITY",
      "LOCAL_STORE_PRESENT_EMPTY",
      "DISPATCH_SEND_FAILED",
      "AUTHENTICATION_TEXT_CORRELATED",
    ],
    resumeConsumedAt: null,
  };
}
```

## Création — cursor-pre-effect.test.ts

```typescript
import { describe, expect, it } from "vitest";
import { attemptSituation } from "@/domains/execution/attempt-observation";
import { preEffectResumeOpen } from "@/components/figma/realization-presentation";
import {
  CursorPhaseError,
  historicalPreEffectCorrelation,
  phaseErrorForDispatchFailure,
  startupRefusalFromPhase,
} from "@/domains/execution/cursor-pre-effect";

describe("pre-effect qualification", () => {
  it("qualifies an authentication error only before an agent exists", () => {
    const before = phaseErrorForDispatchFailure({
      error: Object.assign(new Error("Invalid User API Key"), { name: "AuthenticationError" }),
      agentId: null,
      runId: null,
    });
    expect(before.phase).toBe("before_agent");
    expect(before.effectMayHaveStarted).toBe(false);
    expect(startupRefusalFromPhase(before)?.resumeOpen).toBe(true);
    expect(startupRefusalFromPhase(before)?.source).toBe("SDK_PHASE");
  });

  it("does not qualify the same 401 once an agent or a send exists", () => {
    const duringSend = phaseErrorForDispatchFailure({
      error: Object.assign(new Error("Invalid User API Key"), { name: "AuthenticationError", status: 401 }),
      agentId: "agent-1",
      runId: null,
    });
    expect(duringSend.phase).toBe("send");
    expect(duringSend.effectMayHaveStarted).toBe(true);
    expect(startupRefusalFromPhase(duringSend)).toBeNull();
  });

  it("keeps an unclassified exception conservative", () => {
    const unknown = phaseErrorForDispatchFailure({
      error: new Error("socket hang up"),
      agentId: null,
      runId: null,
    });
    expect(unknown.code).toBe("INDETERMINATE");
    expect(unknown.effectMayHaveStarted).toBe(true);
    expect(startupRefusalFromPhase(unknown)).toBeNull();
  });

  it("does not qualify a historical attempt from the error text alone", () => {
    expect(
      historicalPreEffectCorrelation({
        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
        store: null,
      }),
    ).toBeNull();
    expect(
      historicalPreEffectCorrelation({
        limits: ["Invalid User API Key"],
        store: { exists: true, agents: 0, runs: 0, events: 0 },
      }),
    ).toBeNull();
  });

  it("correlates the historical refusal only with an existing empty store and no provider identity", () => {
    const qualified = historicalPreEffectCorrelation({
      limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
      store: { exists: true, agents: 0, runs: 0, events: 0 },
    });
    expect(qualified?.source).toBe("HISTORICAL_STORE_CORRELATION");
    expect(qualified?.effectEstablished).toBe(false);
    expect(
      historicalPreEffectCorrelation({
        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
        agentId: "agent-1",
        store: { exists: true, agents: 0, runs: 0, events: 0 },
      }),
    ).toBeNull();
    expect(
      historicalPreEffectCorrelation({
        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
        store: { exists: true, agents: 1, runs: 0, events: 0 },
      }),
    ).toBeNull();
    expect(
      historicalPreEffectCorrelation({
        limits: ["DISPATCH_SEND_FAILED", "something else"],
        store: { exists: true, agents: 0, runs: 0, events: 0 },
      }),
    ).toBeNull();
  });

  it("does not treat a phase error thrown after send as a startup refusal", () => {
    const lost = new CursorPhaseError({
      message: "ACK perdu",
      phase: "after_send",
      effectMayHaveStarted: true,
      code: "SEND_UNQUALIFIED",
      agentId: "agent-1",
      runId: "run-1",
    });
    expect(startupRefusalFromPhase(lost)).toBeNull();
  });

  it("presents the startup refusal without announcing a takeover", () => {
    expect(
      attemptSituation({
        status: "AMBIGUOUS",
        terminalStatus: "unknown",
        preEffectRefusal: { resumeOpen: true, code: "AUTHENTICATION_REJECTED" },
      }),
    ).toBe(
      "La réalisation n'a pas démarré. L'authentification auprès de Cursor a été refusée. Votre autorisation reste enregistrée.",
    );
    expect(
      preEffectResumeOpen({
        status: "AMBIGUOUS",
        live: {
          preEffectRefusal: {
            effectEstablished: false,
            resumeOpen: true,
            phase: "before_agent",
            source: "HISTORICAL_STORE_CORRELATION",
          },
        },
      }),
    ).toBe(true);
    expect(
      preEffectResumeOpen({
        status: "AMBIGUOUS",
        live: {
          agentId: "agent-1",
          preEffectRefusal: {
            effectEstablished: false,
            resumeOpen: true,
            phase: "before_agent",
            source: "SDK_PHASE",
          },
        },
      }),
    ).toBe(false);
    expect(
      preEffectResumeOpen({
        status: "AMBIGUOUS",
        live: {
          preEffectRefusal: { effectEstablished: false, resumeOpen: true, phase: "before_agent" },
        },
      }),
    ).toBe(false);
  });
});
```

## Diff complet depuis 77c2841c

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 5b606a1d..58160e07 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1676,3 +1676,11 @@ Le superviseur existant démarre après un ACK non terminal. Le STOP relu à l'i
 ## 18.14.19. Reprise de la décision préparée

 `resumablePreparedAttempt` ne retient qu'une tentative PREPARED du contrat, de la version et de l'empreinte affichés, sans décision ni effet engagé. Le dialogue existant appelle `/authorize`. `/prepare` n'est pas rappelé. `/release` ne s'applique qu'à une préparation ouverte dans la consultation courante. Les refus `PREPARATORY` et `QUALIFICATION_ATTEMPT_ALREADY_BOUND` restent en place.
+
+## 18.14.20. Reprise pré-effet
+
+Le chemin armé qualifie la phase atteinte. `AuthenticationError` ou `ConfigurationError` avant la création locale de l'agent produit un refus de démarrage. La même erreur après un agent ou pendant `agent.send` ne l'est pas. `commitProviderCall` laisse passer uniquement une reprise déjà consommée, sans agent, run, accusé ni observation de run, et sans réécrire `providerInvokedAt`.
+
+`/reconcile` qualifie la tentative historique seulement par le magasin local existant et vide, corrélé aux deux limites déjà persistées. Aucune phase SDK n'est inventée. La lecture du magasin est en lecture seule. Un échec de lecture n'est pas une preuve de non-effet.
+
+L'arbitrage Morris du 30 novembre 2026 maintient le risque de périmètre des credentials GitHub comme réserve acceptée pour cette qualification bornée. Les critères historiques qui exigeaient un confinement général avant tout effet ne sont plus un STOP de ce cycle. Ils ne deviennent pas une preuve de confinement.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 42cfc652..8a53709b 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -835,3 +835,13 @@ Le 30 novembre 2026, Morris accepte le caractère sacrifiable du contenu de ce d
 **Constat de construction du 30 novembre 2026, sur la branche produit.**

 Un contrat prêt sans tentative se prépare, puis s'autorise. Un contrat prêt qui a déjà une tentative préparée, sans décision et sans effet engagé, propose de reprendre cette décision. Le Pilote retrouve la même tentative après actualisation, navigation ou reconnexion. Fermer la consultation n'enregistre pas de décision et ne retire pas cette tentative. Un refus explicite n'envoie rien. Une autorisation utilise la tentative persistée et ne crée pas une seconde réalisation.
+
+## 19.17. Reprise d'une réalisation qui n'a pas démarré
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.**
+
+Lorsque Studio établit qu'un refus d'authentification ou de configuration est survenu avant toute création d'agent et avant tout envoi, la réalisation n'a pas démarré. Le contrat, la décision, la tentative et l'historique du premier échec restent. Après rétablissement, le Pilote peut choisir « Reprendre la réalisation ». Cette action n'est pas une nouvelle décision de mandat. Actualiser la page, réconcilier ou naviguer ne la déclenche pas.
+
+Un agent créé, un envoi engagé, un accusé perdu ou une erreur non qualifiée restent incertains. Studio observe alors la même tentative et n'envoie rien de nouveau. Un run déjà identifié est suivi, pas recommencé. Un arrêt, une révocation, un contrat obsolète ou une empreinte divergente ferment tout nouvel engagement.
+
+Le fait interne « le contrat intégral est persisté avant l'appel » est un fait Studio. Il ne prouve ni une substitution de test ni une prise en charge Cursor. Les événements déjà enregistrés ne sont pas réécrits.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index aec1d977..0980b0dc 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -201,3 +201,7 @@ Le bac à sable désigné est `mcleland147/chantiers360`. Le chemin réel est ra
 ## 14. Fait de continuité d'autorisation du 30 novembre 2026

 Une tentative déjà préparée peut recevoir le Oui ou le Non du Pilote sans seconde préparation. Fermer la consultation ne crée pas de décision et ne retire pas cette tentative. Ce fait ne qualifie pas l'effet réel. La conformité ML5 n'est pas déclarée.
+
+## 15. Fait de reprise pré-effet du 30 novembre 2026
+
+CA-04, CA-05, CA-09 et CA-10 couvrent, sur données isolées, le refus avant effet, la reprise explicite unique, le refus d'un 401 pendant l'envoi, la perte d'ACK, l'erreur non qualifiée, le run déjà identifié et l'autorité invalide. Le critère historique qui bloquait toute transition AMBIGUOUS vers DISPATCHED est conservé pour un effet possible. Il ne s'applique plus à un refus de démarrage qualifié par le serveur. Le confinement général n'est pas prouvé : Morris en a accepté la réserve pour cette qualification bornée. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2c36bf34..ee77d2d2 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-C5-PRE-EFFECT-RECOVERY
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — reprise après refus pré-effet, puis réarmement de la même qualification
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `77c2841c2a0e4755cdbdd413a2d8818aa7b18938`
+- **commit**: `fix(next): resume a realization refused before any provider effect` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. RECETTE inchangée.
+- **scope**: un refus attesté avant création d'agent peut être repris explicitement sur la même tentative. Un effet possible, un run identifié ou une autorité invalide ne sont pas renvoyés. La persistance interne du contrat est un fait Studio. L'événement historique déjà marqué SUBSTITUTE n'est pas réécrit.
+- **reserves**: la reprise réelle reste l'acte du Pilote. L'idempotence après perte d'ACK, l'annulation réelle et la reprise après crash ne sont pas requalifiées. Le périmètre GitHub accepté par Morris demeure.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-C5-AUTHORIZATION-CONTINUITY

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 24bb64a0..b7c5d4f5 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -271,3 +271,15 @@ Le gate exige en plus le contrat nommé par `SFIA_C5_QUALIFICATION_CONTRACT_ID`

 Une tentative PREPARED sans décision et sans effet déjà engagé se reprend depuis les tentatives persistées. Travail et Exécution ouvrent le dialogue Oui/Non existant sur cet `attemptId`, sans appeler `/prepare`. Une correspondance ambiguë, une autre version ou une empreinte différente ne sont pas choisies. Fermer le dialogue ne libère que la préparation ouverte dans la consultation en cours. Le refus de seconde préparation et le dispatch unique après Oui restent ceux du service.

+## Reprise après refus pré-effet — 30 novembre 2026
+
+`CursorPhaseError` distingue un refus d'authentification ou de configuration avant `Agent.create`, un échec pendant `agent.send`, et une exception non qualifiée. Seul le premier cas, sans agent ni run, ouvre `preEffectRefusal`. Le texte `Invalid User API Key` ne suffit pas. Un 401 après création d'agent reste un effet possible.
+
+`claimPreEffectResume` consomme une seule fois cette qualification. Il conserve `sendRequestedAt`, `providerInvokedAt` et les observations antérieures. `claimCursorAttempt` continue de refuser une tentative AMBIGUOUS dont l'envoi a pu avoir lieu. L'expiration d'un claim, l'absence de `runId` ou une déclaration du navigateur n'ouvrent pas la reprise.
+
+La tentative historique `efx_33074063-69f2-4a12-bbbe-f31074948a46` n'a pas de phase SDK enregistrée. `/reconcile` peut la qualifier seulement si le magasin local de son workspace existe, contient zéro agent, zéro run et zéro événement, et si ses limites portent déjà `DISPATCH_SEND_FAILED` et le texte exact du refus. Un magasin absent n'est pas un magasin vide. Les événements déjà persistés, y compris celui marqué SUBSTITUTE, restent.
+
+La persistance du contrat avant l'appel est désormais un fait `STUDIO`, quel que soit le mode prévu. Une substitution de frontière de test reste `SUBSTITUTE`. Elle n'est pas une observation fournisseur.
+
+Morris a déjà accepté le périmètre GitHub du compte machine pour cette qualification bornée. Ce constat ne le requalifie pas et n'ajoute pas de confinement.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 0b8b3389..bade4ecf 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -740,3 +740,16 @@ Morris accepte que l'absence de protection des branches de Chantiers360 ne soit
 | Reprise PREPARED | DETERMINISTIC PROVEN | une tentative unique, même identité après rechargement, ambiguïté refusée | Le Oui réel reste un acte du Pilote |
 | Fermeture sans décision | DETERMINISTIC PROVEN | la reprise ne libère pas la tentative | `/release` reste actif pour une préparation fraîche |
 | Message de transmission | DETERMINISTIC PROVEN | le mode LIVE n'est plus annoncé comme une qualification scriptée | La prise en charge n'est pas déclarée avant observation |
+
+## 21. Reprise pré-effet — 30 novembre 2026
+
+Morris a accepté, pour la qualification bornée de Chantiers360, que le compte machine reste plus large que ce dépôt. Cette acceptation retire le STOP de confinement général sur ce cycle. Elle ne prouve pas le confinement et ne modifie ni les droits ni les credentials.
+
+| Point | Statut | Preuve | Limite |
+|---|---|---|---|
+| Refus avant agent | DETERMINISTIC PROVEN | phase `before_agent`, reprise ouverte, historique conservé | Le texte seul ne qualifie pas |
+| 401 pendant l'envoi | DETERMINISTIC PROVEN | effet possible, aucun renvoi | Pas une idempotence fournisseur |
+| Reprise unique | DETERMINISTIC PROVEN | un claim gagnant, horodatages conservés, second appel sans nouvel envoi | La reprise réelle reste un clic du Pilote |
+| Cas historique | MÉCANISME BORNÉ | magasin existant et vide, deux limites exigées, événement SUBSTITUTE conservé | La réconciliation du runtime reste à observer |
+| Provenance interne | DETERMINISTIC PROVEN | persistance avant appel en mode `STUDIO` | Les événements déjà persistés ne sont pas réécrits |
+| Confinement général | RÉSERVE ACCEPTÉE | arbitrage Morris v0.15 | Non requalifié, non démontré |
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 97378757..f1c9db27 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -23,6 +23,7 @@ import {
   interventionStatusLabel,
   logicalContractHead,
   pilotRealizationMessage,
+  preEffectResumeOpen,
   resumablePreparedAttempt,
   terminalLabel,
 } from "./realization-presentation";
@@ -50,6 +51,13 @@ type AttemptRow = {
     stopRequestedAt?: string | null;
     stopObservedAt?: string | null;
     sendRequestedAt?: string | null;
+    ackReceivedAt?: string | null;
+    preEffectRefusal?: {
+      phase?: string;
+      code?: string;
+      effectEstablished?: boolean;
+      resumeOpen?: boolean;
+    } | null;
     observationState?: string | null;
     observationFreshAt?: string | null;
     observations?: Array<{
@@ -325,6 +333,26 @@ export function CursorRealizationSurface(props: {
     return () => window.clearInterval(id);
   }, [attempts, reload]);

+  async function resumeRealization(attemptId: string) {
+    setBusy(true);
+    setStatus("");
+    try {
+      const res = await fetch(
+        `/api/projects/${props.projectId}/realization/attempts/${attemptId}/dispatch`,
+        { method: "POST" },
+      );
+      const j = (await res.json().catch(() => ({}))) as { error?: string; message?: string; status?: string };
+      setStatus(
+        res.ok
+          ? "La reprise a été demandée. La prise en charge n'est pas encore observée."
+          : j.message ?? j.error ?? "Reprise refusée",
+      );
+      await reload();
+    } finally {
+      setBusy(false);
+    }
+  }
+
   async function reconcileAttempt(attemptId: string) {
     setBusy(true);
     try {
@@ -1316,9 +1344,16 @@ export function CursorRealizationSurface(props: {
                         ["COMPLETED", "AUTHORIZED", "DISPATCHED"].includes(attempt.status),
                       );
                       const waiting = linked.some((attempt) => attempt.status === "PREPARED");
+                      const resumable = linked.find((attempt) => preEffectResumeOpen(attempt));
                       if (selectedIsHistorical) {
                         return "Cette version est conservée. Elle ne peut plus être réalisée.";
                       }
+                      if (resumable) {
+                        return attemptSituation({
+                          status: resumable.status,
+                          preEffectRefusal: resumable.live.preEffectRefusal,
+                        });
+                      }
                       if (waiting) return "Une décision est en attente sur cette version.";
                       if (refused && realized) {
                         return "Un refus a été enregistré, puis une réalisation a été engagée. Le refus reste distinct.";
@@ -1358,6 +1393,24 @@ export function CursorRealizationSurface(props: {
                         Reprendre la décision
                       </button>
                     ) : null}
+                    {(() => {
+                      const resumable = attempts.find(
+                        (attempt) =>
+                          attempt.plan.contractId === selectedContract.id && preEffectResumeOpen(attempt),
+                      );
+                      if (!resumable) return null;
+                      return (
+                        <button
+                          type="button"
+                          className="btn"
+                          data-testid="execution-resume-realization"
+                          disabled={busy}
+                          onClick={() => void resumeRealization(resumable.attemptId)}
+                        >
+                          Reprendre la réalisation
+                        </button>
+                      );
+                    })()}
                     {!selectedIsHistorical &&
                     (selectedContract.status === "DRAFT" ||
                       selectedContract.status === "NEEDS_REVISION") ? (
@@ -1514,8 +1567,20 @@ export function CursorRealizationSurface(props: {
                         runId: focusAttempt.live.runId,
                         sendRequestedAt: focusAttempt.live.sendRequestedAt,
                         observationState: focusAttempt.live.observationState,
+                        preEffectRefusal: focusAttempt.live.preEffectRefusal,
                       })}
                     </p>
+                    {preEffectResumeOpen(focusAttempt) ? (
+                      <button
+                        type="button"
+                        className="btn"
+                        data-testid="execution-resume-realization"
+                        disabled={busy}
+                        onClick={() => void resumeRealization(focusAttempt.attemptId)}
+                      >
+                        Reprendre la réalisation
+                      </button>
+                    ) : null}
                     <ul className="fig-exec-live-events">
                       {focusAttempt.live.observationState ? (
                         <li>
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index e1b2d7ac..1b4ec375 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -247,6 +247,31 @@ function effectMayHaveStarted(attempt: DecisionAttempt): boolean {
  * One persisted PREPARED attempt can be authorized again after reload.
  * Zero or several matches stay unresolved: the Pilot must not inherit another contract.
  */
+export function preEffectResumeOpen(attempt: {
+  status: string;
+  live?: {
+    agentId?: string | null;
+    runId?: string | null;
+    preEffectRefusal?: {
+      effectEstablished?: boolean;
+      resumeOpen?: boolean;
+      phase?: string;
+      source?: string;
+    } | null;
+  } | null;
+}): boolean {
+  const refusal = attempt.live?.preEffectRefusal;
+  return (
+    attempt.status === "AMBIGUOUS" &&
+    refusal?.effectEstablished === false &&
+    refusal?.resumeOpen === true &&
+    refusal?.phase === "before_agent" &&
+    (refusal?.source === "SDK_PHASE" || refusal?.source === "HISTORICAL_STORE_CORRELATION") &&
+    !attempt.live?.agentId &&
+    !attempt.live?.runId
+  );
+}
+
 export function resumablePreparedAttempt(
   attempts: DecisionAttempt[],
   contract: DecisionContractIdentity,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index 83cf859d..8b80a08d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -17,12 +17,13 @@ export type AttemptObservation = {
     | "stop_unconfirmed"
     | "stop_confirmed"
     | "natural_end"
-    | "failure";
+    | "failure"
+    | "resume";
   source: "STUDIO" | "SDK" | "CURSOR_DECLARATION";
   observedAt: string;
   occurredAt?: string | null;
   summary: string;
-  mode: "SCRIPTED" | "LIVE";
+  mode: "SCRIPTED" | "LIVE" | "STUDIO";
 };

 const MAX_OBSERVATIONS = 40;
@@ -36,6 +37,7 @@ const DETERMINANT_KINDS = new Set<string>([
   "stop_confirmed",
   "natural_end",
   "failure",
+  "resume",
 ]);

 /**
@@ -73,10 +75,13 @@ export function mergeAttemptProjection(
     seen.add(item.key);
     observations.push(item);
   }
+  const startupRefusal =
+    previous.terminalStatus === "error" && previous.preEffectRefusal?.effectEstablished === false;
   const establishedTerminal =
-    previous.terminalStatus === "finished" ||
-    previous.terminalStatus === "cancelled" ||
-    previous.terminalStatus === "error"
+    !startupRefusal &&
+    (previous.terminalStatus === "finished" ||
+      previous.terminalStatus === "cancelled" ||
+      previous.terminalStatus === "error")
       ? previous.terminalStatus
       : patch.terminalStatus ?? previous.terminalStatus;
   const observationState =
@@ -187,7 +192,13 @@ export function attemptSituation(input: {
   runId?: string | null;
   sendRequestedAt?: string | null;
   observationState?: string | null;
+  preEffectRefusal?: { resumeOpen?: boolean; code?: string | null } | null;
 }): string {
+  if (input.preEffectRefusal?.resumeOpen) {
+    return input.preEffectRefusal.code === "AUTHENTICATION_REJECTED"
+      ? "La réalisation n'a pas démarré. L'authentification auprès de Cursor a été refusée. Votre autorisation reste enregistrée."
+      : "La réalisation n'a pas démarré. Votre autorisation reste enregistrée.";
+  }
   if (input.stopObservedAt && input.terminalStatus === "cancelled") {
     return "L'arrêt est confirmé pour cette tentative. Les effets déjà produits sont conservés.";
   }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 61bb3382..492b546d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -5,13 +5,16 @@ import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
 import { assertCurrentCursorAuthority, evaluateRealQualificationGate } from "./cursor-authority";
-import { claimCursorAttempt, persistCursorOwnedResult, priorSendMayHaveOccurred } from "./cursor-claim";
+import { claimCursorAttempt, claimPreEffectResume, persistCursorOwnedResult, priorSendMayHaveOccurred } from "./cursor-claim";
 import {
+  assertLiveCursorIdentityReady,
   dispatchCursorRun,
+  readLocalSdkStoreObservation,
   readObservedCursorIdentity,
   resolveCursorAdapterMode,
   stopCursorRun,
 } from "./cursor-sdk-adapter";
+import { historicalPreEffectCorrelation, startupRefusalFromPhase } from "./cursor-pre-effect";
 import { isClaimActive, readClaim } from "./claim-lease";
 import { continuityTestHooks } from "./realization-continuity";
 import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
@@ -110,7 +113,15 @@ async function commitProviderCall(attemptId: string): Promise<"call" | "stopped"
     )[0];
     if (!row) return "stopped";
     const live = parseLive(row.resultJson);
-    if (effectAlreadyObservable(live)) return "already";
+    const qualifiedResume =
+      live.preEffectRefusal?.effectEstablished === false &&
+      live.preEffectRefusal.resumeOpen === false &&
+      !live.agentId &&
+      !live.runId &&
+      !live.ackReceivedAt &&
+      !live.runObservedAt;
+    if (effectAlreadyObservable(live) && !qualifiedResume) return "already";
+    if (qualifiedResume) return "call";
     if (live.stopRequestedAt) {
       const next = mergeAttemptProjection(live, {
         limits: [...(live.limits ?? []), "STOP_WON_BEFORE_PROVIDER"],
@@ -1099,7 +1110,22 @@ export async function dispatchCursorExecution(input: {
   }

   const fromStatus = row.status as "AUTHORIZED" | "AMBIGUOUS";
-  if (fromStatus === "AMBIGUOUS") {
+  const refusal = live.preEffectRefusal;
+  const resumeEligible =
+    fromStatus === "AMBIGUOUS" &&
+    refusal?.effectEstablished === false &&
+    refusal.resumeOpen === true &&
+    refusal.phase === "before_agent" &&
+    (refusal.source === "SDK_PHASE" || refusal.source === "HISTORICAL_STORE_CORRELATION") &&
+    !live.agentId &&
+    !live.runId &&
+    !live.ackReceivedAt &&
+    !live.runObservedAt &&
+    !live.stopRequestedAt;
+  if (fromStatus === "AMBIGUOUS" && live.stopRequestedAt) {
+    throw new StudioError("CONFLICT", "STOP enregistré — aucun nouvel engagement", { exposeMessage: true });
+  }
+  if (fromStatus === "AMBIGUOUS" && !resumeEligible) {
     const { priorSendMayHaveOccurred } = await import("./cursor-claim");
     if (priorSendMayHaveOccurred(row.resultJson)) {
       throw new StudioError(
@@ -1130,7 +1156,59 @@ export async function dispatchCursorExecution(input: {
   }
   // P0: claim + sendRequestedAt in one durable write BEFORE any external SDK call.
   // Crash between this point and SDK ⇒ priorSendMayHaveOccurred ⇒ no blind redispatch.
-  const claimed = await claimCursorAttempt(row.id, fromStatus, { stampSendIntent: true });
+  // A qualified pre-effect resume consumes its own one-shot claim and keeps the historical timestamps.
+  let claimed: { claim: { claimToken: string }; sendRequestedAt: string | null } | null;
+  if (resumeEligible) {
+    if (!live.transmissionFingerprint) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Empreinte de transmission historique absente — aucun envoi",
+        { exposeMessage: true },
+      );
+    }
+    const markdown = projectIntegralContract({
+      contractId: contract.id,
+      contractKey: contract.contractKey,
+      version: contract.version,
+      fingerprint: contract.fingerprint,
+      status: contract.status,
+      interventionId: contract.interventionId,
+      correctsContractId: contract.correctsContractId,
+      originAttemptId: contract.originAttemptId,
+      body: technicalContractFromRow(contract).body,
+    });
+    const resumedText = projectCursorTransmission({
+      contractMarkdown: markdown,
+      attemptId: row.id,
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      mode: plan.effectProviderMode,
+      workspaceCwd: plan.workspaceCwd,
+      decisionId: row.decisionId,
+      qualificationRef: plan.qualificationRef ?? null,
+    });
+    if (transmissionFingerprint(resumedText) !== live.transmissionFingerprint) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "La transmission historique ne correspond plus au contrat — aucun envoi",
+        { exposeMessage: true },
+      );
+    }
+    if (plan.effectProviderMode === "LIVE") {
+      try {
+        await assertLiveCursorIdentityReady();
+      } catch (authError) {
+        throw new StudioError(
+          "INVALID_REQUEST",
+          `Authentification Cursor non rétablie — aucun envoi. ${String((authError as Error)?.message ?? "").slice(0, 160)}`,
+          { exposeMessage: true },
+        );
+      }
+    }
+    claimed = await claimPreEffectResume(row.id);
+  } else {
+    claimed = await claimCursorAttempt(row.id, fromStatus, { stampSendIntent: true });
+  }
   if (!claimed) {
     const again = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
@@ -1294,7 +1372,7 @@ export async function dispatchCursorExecution(input: {
               source: "STUDIO",
               observedAt: new Date().toISOString(),
               summary: "Le contrat intégral est persisté avant l'appel.",
-              mode: plan.effectProviderMode === "LIVE" ? "SUBSTITUTE" : "SCRIPTED",
+              mode: "STUDIO",
             },
           ],
         }),
@@ -1405,13 +1483,33 @@ export async function dispatchCursorExecution(input: {
         liveWait || (plan.effectProviderMode === "SCRIPTED" && !scriptedPhased),
     }, plan.effectProviderMode === "LIVE" ? "LIVE" : "SCRIPTED");
   } catch (e) {
+    const refusal = startupRefusalFromPhase(e);
+    const phase = e instanceof Error && "agentId" in e ? (e as { agentId?: string | null; runId?: string | null }) : null;
     const failLive: CursorLiveProjection = {
       ...live,
       sendRequestedAt,
-      terminalStatus: "unknown",
+      terminalStatus: refusal ? "error" : "unknown",
       transmissionText,
       transmissionFingerprint: transmissionFp,
+      agentId: phase?.agentId ?? live.agentId ?? null,
+      runId: phase?.runId ?? live.runId ?? null,
+      preEffectRefusal: refusal,
       limits: ["DISPATCH_SEND_FAILED", String((e as Error)?.message ?? "error").slice(0, 120)],
+      observations: refusal
+        ? [
+            {
+              key: `startup-refused:${refusal.qualifiedAt}`,
+              kind: "failure",
+              source: "STUDIO",
+              observedAt: refusal.qualifiedAt,
+              summary:
+                refusal.code === "AUTHENTICATION_REJECTED"
+                  ? "La réalisation n'a pas démarré. L'authentification a été refusée avant la création d'un agent."
+                  : "La réalisation n'a pas démarré. La configuration a été refusée avant la création d'un agent.",
+              mode: "STUDIO",
+            },
+          ]
+        : [],
     };
     await persistCursorOwnedResult({
       attemptId: row.id,
@@ -1432,7 +1530,7 @@ export async function dispatchCursorExecution(input: {
     runId: dispatched.runId,
   });
   const nextLive: CursorLiveProjection = {
-    sendRequestedAt: dispatched.sendRequestedAt ?? sendRequestedAt,
+    sendRequestedAt: sendRequestedAt ?? dispatched.sendRequestedAt,
     ackReceivedAt: dispatched.ackReceivedAt,
     runObservedAt: dispatched.runObservedAt,
     agentId: dispatched.agentId,
@@ -1806,6 +1904,53 @@ export async function reconcileCursorExecution(input: {
   const limits = [...(live.limits ?? [])];
   const plan = JSON.parse(row.planJson) as CursorExecutionPlan;

+  if (
+    row.status === "AMBIGUOUS" &&
+    !live.preEffectRefusal &&
+    !live.agentId &&
+    !live.runId &&
+    !live.ackReceivedAt &&
+    !live.runObservedAt &&
+    !live.stopRequestedAt
+  ) {
+    const { observeScriptedRun } = await import("./cursor-sdk-adapter");
+    const scriptedStillRunning = observeScriptedRun(row.id);
+    if (!scriptedStillRunning) {
+      const store = await readLocalSdkStoreObservation(plan.workspaceCwd);
+      const correlated = historicalPreEffectCorrelation({
+        limits: live.limits,
+        agentId: live.agentId,
+        runId: live.runId,
+        ackReceivedAt: live.ackReceivedAt,
+        runObservedAt: live.runObservedAt,
+        stopRequestedAt: live.stopRequestedAt,
+        store,
+      });
+      if (correlated) {
+        const qualified = await mergeLockedProjection(row.id, {
+          preEffectRefusal: correlated,
+          observations: [
+            {
+              key: `historical-pre-effect:${row.id}`,
+              kind: "failure",
+              source: "STUDIO",
+              observedAt: correlated.qualifiedAt,
+              summary:
+                "Réconciliation historique : le magasin local existe et ne contient aucun agent, run ou événement. Le refus d'authentification est corrélé à cette tentative. Les événements déjà enregistrés ne sont pas réécrits.",
+              mode: "STUDIO",
+            },
+          ],
+        });
+        return {
+          attemptId: row.id,
+          status: qualified?.status ?? row.status,
+          live: qualified?.live ?? { ...live, preEffectRefusal: correlated },
+          limits,
+        };
+      }
+    }
+  }
+
   // SCRIPTED observation of the same run. A hold leaves it running. No second send.
   if (
     (row.status === "DISPATCHED" || row.status === "AMBIGUOUS") &&
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
index e80e79bf..c09a6f53 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
@@ -17,6 +17,7 @@ import {
 } from "./claim-lease";
 import { mergeAttemptProjection } from "./attempt-observation";
 import type { CursorLiveProjection } from "./types";
+import type { PreEffectRefusal } from "./cursor-pre-effect";

 function sqlClaimInactive() {
   return sql`(
@@ -184,6 +185,99 @@ export async function claimCursorAttempt(
   });
 }

+/**
+ * One explicit resume of an attempt whose non-effect is already qualified.
+ * Does not clear historical timestamps. Does not reclaim an ordinary AMBIGUOUS row.
+ * Concurrent callers: the resumeOpen flag is consumed in the same UPDATE.
+ */
+export async function claimPreEffectResume(
+  attemptId: string,
+): Promise<{ claim: EffectClaim; sendRequestedAt: string | null } | null> {
+  const now = new Date();
+  const { lockRealization } = await import("./realization-continuity");
+  return db.transaction(async (tx) => {
+    const current = (
+      await tx.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
+    )[0];
+    if (!current || current.status !== "AMBIGUOUS" || current.kind !== "CURSOR_EXECUTION") return null;
+    await lockRealization(tx, current.projectId);
+    const row = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, attemptId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!row || row.status !== "AMBIGUOUS") return null;
+    const live = parseProjection(row.resultJson);
+    const refusal = live.preEffectRefusal;
+    if (!refusalEligible(refusal, live)) return null;
+    const prev = readClaim(row.resultJson);
+    if (isClaimActive(prev, now.getTime())) return null;
+    const claim = mintClaim(prev, now);
+    const consumed: PreEffectRefusal = {
+      ...refusal,
+      resumeOpen: false,
+      resumeConsumedAt: now.toISOString(),
+    };
+    const next = mergeAttemptProjection(live, {
+      preEffectRefusal: consumed,
+      observations: [
+        {
+          key: `resume-claim:${claim.claimToken}`,
+          kind: "resume",
+          source: "STUDIO",
+          observedAt: now.toISOString(),
+          summary: `Reprise explicite réservée. Génération de claim ${claim.generation}. Les horodatages du premier échec sont conservés.`,
+          mode: "STUDIO",
+        },
+      ],
+    });
+    const nextJson = writeClaimInto(JSON.stringify(next), claim);
+    const claimed = await tx
+      .update(effectAttempts)
+      .set({ status: "DISPATCHED", resultJson: nextJson, updatedAt: now })
+      .where(
+        and(
+          eq(effectAttempts.id, attemptId),
+          eq(effectAttempts.status, "AMBIGUOUS"),
+          eq(effectAttempts.kind, "CURSOR_EXECUTION"),
+          sqlClaimInactive(),
+          sql`${effectAttempts.resultJson}::jsonb->'preEffectRefusal'->>'effectEstablished' = 'false'`,
+          sql`${effectAttempts.resultJson}::jsonb->'preEffectRefusal'->>'resumeOpen' = 'true'`,
+          sql`${effectAttempts.resultJson}::jsonb->'preEffectRefusal'->>'phase' = 'before_agent'`,
+          sql`${effectAttempts.resultJson}::jsonb->'preEffectRefusal'->>'source' in ('SDK_PHASE', 'HISTORICAL_STORE_CORRELATION')`,
+          sql`NULLIF(${effectAttempts.resultJson}::jsonb->>'ackReceivedAt', '') IS NULL`,
+          sql`NULLIF(${effectAttempts.resultJson}::jsonb->>'runObservedAt', '') IS NULL`,
+          sql`NULLIF(${effectAttempts.resultJson}::jsonb->>'agentId', '') IS NULL`,
+          sql`NULLIF(${effectAttempts.resultJson}::jsonb->>'runId', '') IS NULL`,
+          sql`NULLIF(${effectAttempts.resultJson}::jsonb->>'stopRequestedAt', '') IS NULL`,
+        ),
+      )
+      .returning({ id: effectAttempts.id });
+    return claimed[0] ? { claim, sendRequestedAt: live.sendRequestedAt ?? null } : null;
+  });
+}
+
+function refusalEligible(
+  refusal: PreEffectRefusal | null | undefined,
+  live: CursorLiveProjection,
+): refusal is PreEffectRefusal {
+  return Boolean(
+    refusal &&
+      refusal.effectEstablished === false &&
+      refusal.resumeOpen === true &&
+      refusal.phase === "before_agent" &&
+      (refusal.source === "SDK_PHASE" || refusal.source === "HISTORICAL_STORE_CORRELATION") &&
+      !live.agentId &&
+      !live.runId &&
+      !live.ackReceivedAt &&
+      !live.runObservedAt &&
+      !live.stopRequestedAt,
+  );
+}
+
 export async function persistCursorOwnedResult(input: {
   attemptId: string;
   claimToken: string;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-pre-effect.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-pre-effect.ts
new file mode 100644
index 00000000..24d3d149
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-pre-effect.ts
@@ -0,0 +1,156 @@
+/**
+ * Pre-effect refusal versus a possible provider effect.
+ * A message, a missing id, or an expired claim never qualifies a resume by itself.
+ */
+
+export type CursorDispatchPhase = "before_agent" | "send" | "after_send" | "indeterminate";
+
+export type PreEffectRefusal = {
+  phase: "before_agent";
+  code: "AUTHENTICATION_REJECTED" | "CONFIGURATION_INVALID";
+  source: "SDK_PHASE" | "HISTORICAL_STORE_CORRELATION";
+  effectEstablished: false;
+  resumeOpen: boolean;
+  qualifiedAt: string;
+  evidence: string[];
+  resumeConsumedAt?: string | null;
+};
+
+export class CursorPhaseError extends Error {
+  readonly phase: CursorDispatchPhase;
+  readonly effectMayHaveStarted: boolean;
+  readonly code: string;
+  readonly agentId: string | null;
+  readonly runId: string | null;
+
+  constructor(input: {
+    message: string;
+    phase: CursorDispatchPhase;
+    effectMayHaveStarted: boolean;
+    code: string;
+    agentId?: string | null;
+    runId?: string | null;
+  }) {
+    super(input.message);
+    this.name = "CursorPhaseError";
+    this.phase = input.phase;
+    this.effectMayHaveStarted = input.effectMayHaveStarted;
+    this.code = input.code;
+    this.agentId = input.agentId ?? null;
+    this.runId = input.runId ?? null;
+  }
+}
+
+/** Attested only when the SDK rejected the call before it returned an agent. */
+export function attestedPreCreateRefusal(
+  error: unknown,
+): { code: PreEffectRefusal["code"] } | null {
+  if (!error || typeof error !== "object") return null;
+  const name = "name" in error && typeof error.name === "string" ? error.name : "";
+  const message = error instanceof Error ? error.message : "";
+  if (name === "AuthenticationError") return { code: "AUTHENTICATION_REJECTED" };
+  if (name === "ConfigurationError") return { code: "CONFIGURATION_INVALID" };
+  if (
+    message.startsWith("CURSOR_SDK_UNAVAILABLE") ||
+    message.startsWith("LIVE_SDK_NOT_ARMED")
+  ) {
+    return { code: "CONFIGURATION_INVALID" };
+  }
+  return null;
+}
+
+export function phaseErrorForDispatchFailure(input: {
+  error: unknown;
+  agentId: string | null;
+  runId: string | null;
+}): CursorPhaseError {
+  const message = input.error instanceof Error ? input.error.message : "error";
+  if (input.agentId || input.runId) {
+    return new CursorPhaseError({
+      message,
+      phase: input.runId ? "after_send" : "send",
+      effectMayHaveStarted: true,
+      code: "SEND_UNQUALIFIED",
+      agentId: input.agentId,
+      runId: input.runId,
+    });
+  }
+  const attested = attestedPreCreateRefusal(input.error);
+  if (attested) {
+    return new CursorPhaseError({
+      message,
+      phase: "before_agent",
+      effectMayHaveStarted: false,
+      code: attested.code,
+      agentId: null,
+      runId: null,
+    });
+  }
+  return new CursorPhaseError({
+    message,
+    phase: "indeterminate",
+    effectMayHaveStarted: true,
+    code: "INDETERMINATE",
+    agentId: null,
+    runId: null,
+  });
+}
+
+export function startupRefusalFromPhase(error: unknown): PreEffectRefusal | null {
+  if (!(error instanceof CursorPhaseError)) return null;
+  if (error.effectMayHaveStarted || error.phase !== "before_agent" || error.agentId || error.runId) {
+    return null;
+  }
+  if (error.code !== "AUTHENTICATION_REJECTED" && error.code !== "CONFIGURATION_INVALID") return null;
+  return {
+    phase: "before_agent",
+    code: error.code,
+    source: "SDK_PHASE",
+    effectEstablished: false,
+    resumeOpen: true,
+    qualifiedAt: new Date().toISOString(),
+    evidence: ["SDK_PHASE", error.code, "NO_AGENT", "NO_SEND"],
+    resumeConsumedAt: null,
+  };
+}
+
+const HISTORICAL_AUTH_TEXT = "Invalid User API Key";
+
+/**
+ * Bounded correlation for an attempt recorded before phase qualification.
+ * The authentication text is required and insufficient. The local store must
+ * exist and contain no agent, run, or event, and the attempt must carry no
+ * provider identity. Any missing proof returns null.
+ */
+export function historicalPreEffectCorrelation(input: {
+  limits?: string[] | null;
+  agentId?: string | null;
+  runId?: string | null;
+  ackReceivedAt?: string | null;
+  runObservedAt?: string | null;
+  stopRequestedAt?: string | null;
+  store: { exists: boolean; agents: number; runs: number; events: number } | null;
+}): PreEffectRefusal | null {
+  if (input.stopRequestedAt || input.agentId || input.runId || input.ackReceivedAt || input.runObservedAt) {
+    return null;
+  }
+  if (!input.store?.exists) return null;
+  if (input.store.agents !== 0 || input.store.runs !== 0 || input.store.events !== 0) return null;
+  const limits = input.limits ?? [];
+  if (!limits.includes("DISPATCH_SEND_FAILED") || !limits.includes(HISTORICAL_AUTH_TEXT)) return null;
+  return {
+    phase: "before_agent",
+    code: "AUTHENTICATION_REJECTED",
+    source: "HISTORICAL_STORE_CORRELATION",
+    effectEstablished: false,
+    resumeOpen: true,
+    qualifiedAt: new Date().toISOString(),
+    evidence: [
+      "NO_PROVIDER_IDENTITY",
+      "LOCAL_STORE_PRESENT_EMPTY",
+      "DISPATCH_SEND_FAILED",
+      "AUTHENTICATION_TEXT_CORRELATED",
+    ],
+    resumeConsumedAt: null,
+  };
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index d64fbc59..92badad9 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -14,9 +14,10 @@
  */

 import { createHash } from "crypto";
-import { readFileSync } from "fs";
+import { existsSync, readFileSync } from "fs";
 import { homedir } from "os";
 import { join } from "path";
+import { CursorPhaseError, phaseErrorForDispatchFailure } from "./cursor-pre-effect";
 import { scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
 import { RESTITUTION_HANDOFF_HEADINGS } from "./restitution-format";
 import type { CursorLiveProjection } from "./types";
@@ -76,6 +77,77 @@ export type LiveSdkBoundary = {
 let liveSdkBoundary: LiveSdkBoundary | null = null;
 let cursorIdentityReader: (() => string | null) | null = null;

+let cursorAuthProbe: (() => Promise<{ ok: boolean }>) | null = null;
+
+/** Test seam. Production calls Cursor.me and never returns the key. */
+export function __setCursorAuthProbeForTests(probe: (() => Promise<{ ok: boolean }>) | null): void {
+  cursorAuthProbe = probe;
+}
+
+/** Identity check without creating or sending an agent. */
+export async function assertLiveCursorIdentityReady(): Promise<void> {
+  if (cursorAuthProbe) {
+    const result = await cursorAuthProbe();
+    if (!result.ok) {
+      throw new Error("CURSOR_AUTH_NOT_READY — authentification refusée, aucun envoi");
+    }
+    return;
+  }
+  const { Cursor } = await import("@cursor/sdk");
+  const status = await Cursor.auth.status();
+  if (status.status !== "logged-in") {
+    throw new Error("CURSOR_AUTH_NOT_READY — authentification absente, aucun envoi");
+  }
+  await Cursor.me();
+}
+
+export type LocalSdkStoreObservation = {
+  exists: boolean;
+  agents: number;
+  runs: number;
+  events: number;
+};
+
+let localSdkStoreReader: ((workspaceCwd: string) => Promise<LocalSdkStoreObservation | null>) | null = null;
+
+export function __setLocalSdkStoreReaderForTests(
+  reader: ((workspaceCwd: string) => Promise<LocalSdkStoreObservation | null>) | null,
+): void {
+  localSdkStoreReader = reader;
+}
+
+/** Read-only counts. A missing or unreadable store is not treated as an empty store. */
+export async function readLocalSdkStoreObservation(
+  workspaceCwd: string,
+): Promise<LocalSdkStoreObservation | null> {
+  if (localSdkStoreReader) return localSdkStoreReader(workspaceCwd);
+  try {
+    const { getDefaultSdkStateRoot } = await import("@cursor/sdk");
+    const dbPath = join(getDefaultSdkStateRoot(workspaceCwd), "index.db");
+    if (!existsSync(dbPath)) return null;
+    // Built-in Node reader. The installed @types/node does not declare this module.
+    // @ts-expect-error node:sqlite is provided by the Node runtime, not by the type package.
+    const { DatabaseSync } = (await import("node:sqlite")) as {
+      DatabaseSync: new (path: string, options: { readOnly: boolean }) => {
+        prepare: (sql: string) => { get: () => { n?: number } | undefined };
+        close: () => void;
+      };
+    };
+    const store = new DatabaseSync(dbPath, { readOnly: true });
+    try {
+      const count = (table: string) => {
+        const row = store.prepare(`select count(*) as n from ${table}`).get() as { n: number } | undefined;
+        return Number(row?.n ?? 0);
+      };
+      return { exists: true, agents: count("agents"), runs: count("runs"), events: count("run_events") };
+    } finally {
+      store.close();
+    }
+  } catch {
+    return null;
+  }
+}
+
 /** Test seam. Production reads the local SDK store email and never the key. */
 export function __setCursorIdentityReaderForTests(reader: (() => string | null) | null): void {
   cursorIdentityReader = reader;
@@ -710,27 +782,41 @@ export async function dispatchCursorRun(
     };
   }
   if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
-    throw new Error("LIVE_SDK_NOT_ARMED — aucun appel fournisseur");
+    throw phaseErrorForDispatchFailure({
+      error: new Error("LIVE_SDK_NOT_ARMED — aucun appel fournisseur"),
+      agentId: null,
+      runId: null,
+    });
   }

   // Armed SDK path. Reached only after the qualification gate. Tests substitute the boundary above.
   const keyResolved = await resolveCursorApiKey();
   if (!keyResolved.apiKey) {
-    throw new Error(
-      "CURSOR_SDK_UNAVAILABLE — ni CURSOR_API_KEY ni FileCredentialStore",
-    );
+    throw phaseErrorForDispatchFailure({
+      error: new Error("CURSOR_SDK_UNAVAILABLE — ni CURSOR_API_KEY ni FileCredentialStore"),
+      agentId: null,
+      runId: null,
+    });
   }
   const modelId = resolveCursorModelId(input.modelId);
   const { Agent } = await import("@cursor/sdk");
   const apiKey = keyResolved.apiKey ?? undefined;
   if (!apiKey) {
-    throw new Error("CURSOR_SDK_UNAVAILABLE — clé absente après résolution");
+    throw phaseErrorForDispatchFailure({
+      error: new Error("CURSOR_SDK_UNAVAILABLE — clé absente après résolution"),
+      agentId: null,
+      runId: null,
+    });
   }
+  let createdAgentId: string | null = null;
+  let createdRunId: string | null = null;
+  try {
   const agent = await Agent.create({
     apiKey,
     model: { id: modelId },
     local: { cwd: input.workspaceCwd },
   });
+  createdAgentId = agent.agentId;
   let ackReceivedAt: string | null = null;
   let runObservedAt: string | null = null;
   let lastActivitySummary: string | null = null;
@@ -741,6 +827,7 @@ export async function dispatchCursorRun(
       lastActivitySummary = "SDK_DELTA";
     },
   });
+  createdRunId = run.id ?? null;
   /**
    * C12 / T-04 — deterministic fault injection AFTER SDK send accepted.
    * DROP_ACK: throw before Studio persists agentId/runId → AMBIGUOUS + priorSend.
@@ -833,6 +920,14 @@ export async function dispatchCursorRun(
       "WAIT_COMPLETED_IN_ADAPTER",
     ],
   };
+  } catch (error) {
+    if (error instanceof CursorPhaseError) throw error;
+    throw phaseErrorForDispatchFailure({
+      error,
+      agentId: createdAgentId,
+      runId: createdRunId,
+    });
+  }
 }

 export async function stopCursorRun(input: {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index a20a5070..b9643f36 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -162,6 +162,20 @@ export type CursorLiveProjection = {
   transmissionFingerprint?: string | null;
   /** Set under the row lock immediately before the provider call. Absent means the call has not been committed. */
   providerInvokedAt?: string | null;
+  /**
+   * Server qualification that the provider rejected the start before any agent or send.
+   * Absent means the refusal is not established. A message alone never creates this object.
+   */
+  preEffectRefusal?: {
+    phase: "before_agent";
+    code: "AUTHENTICATION_REJECTED" | "CONFIGURATION_INVALID";
+    source: "SDK_PHASE" | "HISTORICAL_STORE_CORRELATION";
+    effectEstablished: false;
+    resumeOpen: boolean;
+    qualifiedAt: string;
+    evidence: string[];
+    resumeConsumedAt?: string | null;
+  } | null;
   observations?: Array<{
     key: string;
     kind: string;
@@ -169,7 +183,7 @@ export type CursorLiveProjection = {
     observedAt: string;
     occurredAt?: string | null;
     summary: string;
-    mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE";
+    mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE" | "STUDIO";
   }>;
   observationState?: "current" | "unavailable" | "suspended" | null;
   observationFreshAt?: string | null;
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
index ea730929..b1f3bd10 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
@@ -18,11 +18,13 @@ import {
   prepareCursorExecution,
   reconcileCursorExecution,
 } from "@/domains/execution/cursor-attempt-service";
-import { claimCursorAttempt, persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
+import { claimCursorAttempt, claimPreEffectResume, persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
 import { createTechnicalContract } from "@/domains/execution/technical-contract";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
-import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
+import { __resetScriptedCursorRunsForTests, __setLocalSdkStoreReaderForTests } from "@/domains/execution/cursor-sdk-adapter";
+import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "@/domains/execution/technical-contract";
+import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
 import { StudioError } from "@/lib/http-errors";
@@ -102,6 +104,7 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {

   afterEach(() => {
     __resetScriptedCursorRunsForTests();
+    __setLocalSdkStoreReaderForTests(null);
   });

   it("declares the expected schema revision and this database has that relation", async () => {
@@ -450,4 +453,315 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
       .where(eq(effectAttempts.id, prep.attemptId));
     expect(await claimCursorAttempt(prep.attemptId, "AMBIGUOUS")).toBeNull();
   });
+
+  it("does not reclaim an ambiguous attempt that only carries the authentication text", async () => {
+    const s = await seed();
+    const c = await readyContract(s, "c-text-only");
+    const prep = await prepareCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      contractId: c.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+      statement: "mandate",
+      inspectedFingerprint: c.fingerprint,
+      confirmed: true,
+    });
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
+    )[0]!;
+    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
+    await db
+      .update(effectAttempts)
+      .set({
+        status: "AMBIGUOUS",
+        resultJson: JSON.stringify({
+          ...live,
+          sendRequestedAt: new Date().toISOString(),
+          limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
+          terminalStatus: "unknown",
+        }),
+        updatedAt: new Date(),
+      })
+      .where(eq(effectAttempts.id, prep.attemptId));
+    expect(await claimPreEffectResume(prep.attemptId)).toBeNull();
+    const reconciled = await reconcileCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(reconciled.live.preEffectRefusal ?? null).toBeNull();
+    expect(reconciled.status).toBe("AMBIGUOUS");
+  });
+
+  it("resumes one qualified pre-effect attempt and refuses the concurrent claim", async () => {
+    const s = await seed();
+    const c = await readyContract(s, "c-pre-effect-resume");
+    const prep = await prepareCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      contractId: c.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+      statement: "mandate",
+      inspectedFingerprint: c.fingerprint,
+      confirmed: true,
+    });
+    const before = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
+    )[0]!;
+    const contract = (
+      await db.select().from(technicalContracts).where(eq(technicalContracts.id, c.contractId)).limit(1)
+    )[0]!;
+    const plan = JSON.parse(before.planJson) as {
+      effectProviderMode: string;
+      workspaceCwd: string;
+      qualificationRef?: string | null;
+    };
+    const fingerprint = transmissionFingerprint(
+      projectCursorTransmission({
+        contractMarkdown: projectIntegralContract({
+          contractId: contract.id,
+          contractKey: contract.contractKey,
+          version: contract.version,
+          fingerprint: contract.fingerprint,
+          status: contract.status,
+          interventionId: contract.interventionId,
+          correctsContractId: contract.correctsContractId,
+          originAttemptId: contract.originAttemptId,
+          body: technicalContractFromRow(contract).body,
+        }),
+        attemptId: prep.attemptId,
+        pilotId: s.pilotId,
+        projectId: s.projectId,
+        mode: plan.effectProviderMode,
+        workspaceCwd: plan.workspaceCwd,
+        decisionId: before.decisionId,
+        qualificationRef: plan.qualificationRef ?? null,
+      }),
+    );
+    const originalSend = "2026-11-30T16:57:02.255Z";
+    await db
+      .update(effectAttempts)
+      .set({
+        status: "AMBIGUOUS",
+        resultJson: JSON.stringify({
+          sendRequestedAt: originalSend,
+          providerInvokedAt: "2026-11-30T16:57:03.541Z",
+          transmissionFingerprint: fingerprint,
+          terminalStatus: "error",
+          limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
+          preEffectRefusal: {
+            phase: "before_agent",
+            code: "AUTHENTICATION_REJECTED",
+            source: "SDK_PHASE",
+            effectEstablished: false,
+            resumeOpen: true,
+            qualifiedAt: "2026-11-30T17:00:00.000Z",
+            evidence: ["SDK_PHASE"],
+            resumeConsumedAt: null,
+          },
+          observations: [
+            {
+              key: "historical-failure",
+              kind: "failure",
+              source: "STUDIO",
+              observedAt: "2026-11-30T16:57:04.277Z",
+              summary: "Premier refus conservé",
+              mode: "STUDIO",
+            },
+          ],
+        }),
+        updatedAt: new Date(),
+      })
+      .where(eq(effectAttempts.id, prep.attemptId));
+
+    const [first, second] = await Promise.all([
+      claimPreEffectResume(prep.attemptId),
+      claimPreEffectResume(prep.attemptId),
+    ]);
+    const winners = [first, second].filter(Boolean);
+    expect(winners).toHaveLength(1);
+    expect(winners[0]?.sendRequestedAt).toBe(originalSend);
+
+    const claimed = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
+    )[0]!;
+    expect(claimed.status).toBe("DISPATCHED");
+    expect(claimed.decisionId).toBe(before.decisionId);
+    const claimedLive = JSON.parse(claimed.resultJson) as {
+      sendRequestedAt: string;
+      providerInvokedAt: string;
+      preEffectRefusal: { resumeOpen: boolean };
+      observations: Array<{ key: string }>;
+    };
+    expect(claimedLive.sendRequestedAt).toBe(originalSend);
+    expect(claimedLive.providerInvokedAt).toBe("2026-11-30T16:57:03.541Z");
+    expect(claimedLive.preEffectRefusal.resumeOpen).toBe(false);
+    expect(claimedLive.observations.some((item) => item.key === "historical-failure")).toBe(true);
+  });
+
+  it("dispatches a qualified resume once and keeps the original decision", async () => {
+    const s = await seed();
+    const c = await readyContract(s, "c-resume-dispatch");
+    const prep = await prepareCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      contractId: c.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    const authorized = await authorizeCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+      statement: "mandate",
+      inspectedFingerprint: c.fingerprint,
+      confirmed: true,
+    });
+    const before = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
+    )[0]!;
+    const contract = (
+      await db.select().from(technicalContracts).where(eq(technicalContracts.id, c.contractId)).limit(1)
+    )[0]!;
+    const plan = JSON.parse(before.planJson) as {
+      effectProviderMode: string;
+      workspaceCwd: string;
+      qualificationRef?: string | null;
+    };
+    const fingerprint = transmissionFingerprint(
+      projectCursorTransmission({
+        contractMarkdown: projectIntegralContract({
+          contractId: contract.id,
+          contractKey: contract.contractKey,
+          version: contract.version,
+          fingerprint: contract.fingerprint,
+          status: contract.status,
+          interventionId: contract.interventionId,
+          correctsContractId: contract.correctsContractId,
+          originAttemptId: contract.originAttemptId,
+          body: technicalContractFromRow(contract).body,
+        }),
+        attemptId: prep.attemptId,
+        pilotId: s.pilotId,
+        projectId: s.projectId,
+        mode: plan.effectProviderMode,
+        workspaceCwd: plan.workspaceCwd,
+        decisionId: before.decisionId,
+        qualificationRef: plan.qualificationRef ?? null,
+      }),
+    );
+    await db
+      .update(effectAttempts)
+      .set({
+        status: "AMBIGUOUS",
+        resultJson: JSON.stringify({
+          sendRequestedAt: "2026-11-30T16:57:02.255Z",
+          providerInvokedAt: "2026-11-30T16:57:03.541Z",
+          transmissionFingerprint: fingerprint,
+          terminalStatus: "error",
+          preEffectRefusal: {
+            phase: "before_agent",
+            code: "CONFIGURATION_INVALID",
+            source: "SDK_PHASE",
+            effectEstablished: false,
+            resumeOpen: true,
+            qualifiedAt: "2026-11-30T17:00:00.000Z",
+            evidence: ["SDK_PHASE"],
+            resumeConsumedAt: null,
+          },
+        }),
+        updatedAt: new Date(),
+      })
+      .where(eq(effectAttempts.id, prep.attemptId));
+    const resumed = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(resumed.status).toBe("COMPLETED");
+    const after = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
+    )[0]!;
+    expect(after.decisionId).toBe(authorized.decisionId);
+    expect(JSON.parse(after.resultJson).sendRequestedAt).toBe("2026-11-30T16:57:02.255Z");
+    const again = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(again.status).toBe("COMPLETED");
+    expect("idempotent" in again && again.idempotent).toBe(true);
+  });
+
+  it("records a historical correlation only when the empty store is observed", async () => {
+    const s = await seed();
+    const c = await readyContract(s, "c-historical");
+    const prep = await prepareCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      contractId: c.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+      statement: "mandate",
+      inspectedFingerprint: c.fingerprint,
+      confirmed: true,
+    });
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
+    )[0]!;
+    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
+    await db
+      .update(effectAttempts)
+      .set({
+        status: "AMBIGUOUS",
+        resultJson: JSON.stringify({
+          ...live,
+          sendRequestedAt: "2026-11-30T16:57:02.255Z",
+          providerInvokedAt: "2026-11-30T16:57:03.541Z",
+          terminalStatus: "unknown",
+          limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
+          observations: [
+            {
+              key: "old-substitute",
+              kind: "transmission",
+              source: "STUDIO",
+              observedAt: "2026-11-30T16:57:03.527Z",
+              summary: "Le contrat intégral est persisté avant l'appel.",
+              mode: "SUBSTITUTE",
+            },
+          ],
+        }),
+        updatedAt: new Date(),
+      })
+      .where(eq(effectAttempts.id, prep.attemptId));
+    __setLocalSdkStoreReaderForTests(async () => ({ exists: true, agents: 0, runs: 0, events: 0 }));
+    const reconciled = await reconcileCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(reconciled.status).toBe("AMBIGUOUS");
+    expect(reconciled.live.preEffectRefusal?.source).toBe("HISTORICAL_STORE_CORRELATION");
+    expect(reconciled.live.preEffectRefusal?.resumeOpen).toBe(true);
+    expect(reconciled.live.sendRequestedAt).toBe("2026-11-30T16:57:02.255Z");
+    expect(reconciled.live.observations?.some((item) => item.mode === "SUBSTITUTE")).toBe(true);
+    expect(reconciled.live.agentId ?? null).toBeNull();
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/cursor-pre-effect.test.ts b/projects/sfia-studio-next/web/tests/unit/cursor-pre-effect.test.ts
new file mode 100644
index 00000000..8035c558
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/cursor-pre-effect.test.ts
@@ -0,0 +1,147 @@
+import { describe, expect, it } from "vitest";
+import { attemptSituation } from "@/domains/execution/attempt-observation";
+import { preEffectResumeOpen } from "@/components/figma/realization-presentation";
+import {
+  CursorPhaseError,
+  historicalPreEffectCorrelation,
+  phaseErrorForDispatchFailure,
+  startupRefusalFromPhase,
+} from "@/domains/execution/cursor-pre-effect";
+
+describe("pre-effect qualification", () => {
+  it("qualifies an authentication error only before an agent exists", () => {
+    const before = phaseErrorForDispatchFailure({
+      error: Object.assign(new Error("Invalid User API Key"), { name: "AuthenticationError" }),
+      agentId: null,
+      runId: null,
+    });
+    expect(before.phase).toBe("before_agent");
+    expect(before.effectMayHaveStarted).toBe(false);
+    expect(startupRefusalFromPhase(before)?.resumeOpen).toBe(true);
+    expect(startupRefusalFromPhase(before)?.source).toBe("SDK_PHASE");
+  });
+
+  it("does not qualify the same 401 once an agent or a send exists", () => {
+    const duringSend = phaseErrorForDispatchFailure({
+      error: Object.assign(new Error("Invalid User API Key"), { name: "AuthenticationError", status: 401 }),
+      agentId: "agent-1",
+      runId: null,
+    });
+    expect(duringSend.phase).toBe("send");
+    expect(duringSend.effectMayHaveStarted).toBe(true);
+    expect(startupRefusalFromPhase(duringSend)).toBeNull();
+  });
+
+  it("keeps an unclassified exception conservative", () => {
+    const unknown = phaseErrorForDispatchFailure({
+      error: new Error("socket hang up"),
+      agentId: null,
+      runId: null,
+    });
+    expect(unknown.code).toBe("INDETERMINATE");
+    expect(unknown.effectMayHaveStarted).toBe(true);
+    expect(startupRefusalFromPhase(unknown)).toBeNull();
+  });
+
+  it("does not qualify a historical attempt from the error text alone", () => {
+    expect(
+      historicalPreEffectCorrelation({
+        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
+        store: null,
+      }),
+    ).toBeNull();
+    expect(
+      historicalPreEffectCorrelation({
+        limits: ["Invalid User API Key"],
+        store: { exists: true, agents: 0, runs: 0, events: 0 },
+      }),
+    ).toBeNull();
+  });
+
+  it("correlates the historical refusal only with an existing empty store and no provider identity", () => {
+    const qualified = historicalPreEffectCorrelation({
+      limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
+      store: { exists: true, agents: 0, runs: 0, events: 0 },
+    });
+    expect(qualified?.source).toBe("HISTORICAL_STORE_CORRELATION");
+    expect(qualified?.effectEstablished).toBe(false);
+    expect(
+      historicalPreEffectCorrelation({
+        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
+        agentId: "agent-1",
+        store: { exists: true, agents: 0, runs: 0, events: 0 },
+      }),
+    ).toBeNull();
+    expect(
+      historicalPreEffectCorrelation({
+        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
+        store: { exists: true, agents: 1, runs: 0, events: 0 },
+      }),
+    ).toBeNull();
+    expect(
+      historicalPreEffectCorrelation({
+        limits: ["DISPATCH_SEND_FAILED", "something else"],
+        store: { exists: true, agents: 0, runs: 0, events: 0 },
+      }),
+    ).toBeNull();
+  });
+
+  it("does not treat a phase error thrown after send as a startup refusal", () => {
+    const lost = new CursorPhaseError({
+      message: "ACK perdu",
+      phase: "after_send",
+      effectMayHaveStarted: true,
+      code: "SEND_UNQUALIFIED",
+      agentId: "agent-1",
+      runId: "run-1",
+    });
+    expect(startupRefusalFromPhase(lost)).toBeNull();
+  });
+
+  it("presents the startup refusal without announcing a takeover", () => {
+    expect(
+      attemptSituation({
+        status: "AMBIGUOUS",
+        terminalStatus: "unknown",
+        preEffectRefusal: { resumeOpen: true, code: "AUTHENTICATION_REJECTED" },
+      }),
+    ).toBe(
+      "La réalisation n'a pas démarré. L'authentification auprès de Cursor a été refusée. Votre autorisation reste enregistrée.",
+    );
+    expect(
+      preEffectResumeOpen({
+        status: "AMBIGUOUS",
+        live: {
+          preEffectRefusal: {
+            effectEstablished: false,
+            resumeOpen: true,
+            phase: "before_agent",
+            source: "HISTORICAL_STORE_CORRELATION",
+          },
+        },
+      }),
+    ).toBe(true);
+    expect(
+      preEffectResumeOpen({
+        status: "AMBIGUOUS",
+        live: {
+          agentId: "agent-1",
+          preEffectRefusal: {
+            effectEstablished: false,
+            resumeOpen: true,
+            phase: "before_agent",
+            source: "SDK_PHASE",
+          },
+        },
+      }),
+    ).toBe(false);
+    expect(
+      preEffectResumeOpen({
+        status: "AMBIGUOUS",
+        live: {
+          preEffectRefusal: { effectEstablished: false, resumeOpen: true, phase: "before_agent" },
+        },
+      }),
+    ).toBe(false);
+  });
+});
```
