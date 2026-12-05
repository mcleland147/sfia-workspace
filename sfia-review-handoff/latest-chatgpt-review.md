# Review Pack — actes sensibles et référents

Date : 05/12/2026. GO Morris : complément final du macro-lot d'autorité conversationnelle.

## 1. Verdict

CONVERSATIONAL AUTHORITY — SENSITIVE ACT GATES VERIFIED — OWNER REFERENT RESOLUTION VERIFIED — ORDINARY CONVERSATIONAL ADMISSION PRESERVED — D7/D9 GATES PRESERVED — DOCUMENTARY ISOLATION PRESERVED — DEV DELIVERED — FULL SOURCE PUBLISHED — READY FOR CHATGPT REVIEW AND MORRIS DEV TEST — WITH RESERVES.

La réception DEV n'est pas prononcée. Aucune garantie générale de compréhension sémantique. E01 et E02 restent le résidu accepté des arbitrages ordinaires.

## 2. Qualification SFIA

Repository mcleland147/sfia-workspace. Périmètre projects/sfia-studio-next. SEF v0.2. SFIA v2.6, cycle 8, profil CRITICAL, INC/CAPA. CKC method-candidate, blob aa574926, sans autorité d'exécution. R5 IN PROGRESS. ML5 OPEN.

## 3. Git Truth Check

Worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205. Remote origin https://github.com/mcleland147/sfia-workspace.git. Branche fix/next-structured-output-isolation, inchangée. HEAD de départ 1e103cc37ba633ead5ca98de21b3be4dbf56e8bd, parent 004d993c. Arbres de départ conformes au mandat. Working tree tracked clean avant et après le commit. Aucun rebase, reset, force push, ni cleanup.

Candidat publié : c2c7a9fe70d17c2ebb543918eeb4ca12d3cfe8f0. Parent 1e103cc37ba633ead5ca98de21b3be4dbf56e8bd. Remote égal au local. Arbre dépôt fbbad815b82cd3743ad52009f446b086d37e0073. Arbre Next 04fa19131a20d024396741e8e059af2dd0f21a6e. Arbre web 502a862c96f3d3764c4b6af5fecc3e62b7c37961. Arbre web/src 1484d6998edcdaf56944abf78e3682e4335b4d4a.

Commit : https://github.com/mcleland147/sfia-workspace/commit/c2c7a9fe70d17c2ebb543918eeb4ca12d3cfe8f0
Branche : https://github.com/mcleland147/sfia-workspace/tree/fix/next-structured-output-isolation

Diff depuis 1e103cc3 : 17 fichiers, +1413 / −65. Main reste c767ec60. Aucune PR, aucun merge.

## 4. Sources lues

Handoff 59bfa870. Code propriétaire human-act-admission, durable-target-resolve, conversation-authority, pilotage/service, command-runner, decisions/authority, PilotagePanel, route API commands. Roadmap candidate. Schéma human_decisions et governance_restrictions. Aucune doctrine nouvelle.

## 5. Écarts traités

A. Une qualification Nora, même avec un fragment authentique et une posture ESTABLISHED, pouvait lever une restriction ACTIVE. Le propriétaire vérifiait le projet et le statut, puis levait.

B. assessHumanAct comparait deux versions seulement si l'appelant les fournissait. classifyCommand ne lisait pas l'état durable. Le test A14 injectait les deux versions.

## 6. Classification des actes sensibles

Studio, pas Nora.

- LIFT_RESTRICTION : toujours. C'est la seule opération qui passe une restriction à LIFTED. evaluateCurrentAuthority laisse cette opération disponible pour que le Pilote puisse gouverner, donc le fragment ne suffit pas.
- REVOKE_DECISION : si la décision est l'origine d'une restriction ACTIVE, ou si elle fonde la méthode courante et qu'une restriction METHOD_USE ou PILOTAGE_EFFECT nomme cette méthode.
- WITHDRAW_METHOD et REPLACE_METHOD : seulement lorsqu'une restriction ACTIVE METHOD_USE ou PILOTAGE_EFFECT nomme la méthode courante, y compris une cible globale. Sinon le changement de méthode reste un arbitrage ordinaire.
- APPLY_RESTRICTION, RECORD_DECISION, REVISE_DECISION documentaire, cycles : inchangés. Les restrictions CYCLE_MUTATION et PILOTAGE_EFFECT continuent de bloquer les effets qu'elles nomment. Une transition n'est pas traitée comme une levée.

La révocation d'une décision d'origine ne lève pas la ligne de restriction. Le refus conversationnel laisse la décision APPLICABLE et la restriction ACTIVE. Le geste explicite de révocation conserve le contrat existant.

## 7. Contrat d'admission renforcé

Le chemin USER_MESSAGE appelle conversationalProtectionBlock dans classifyCommand, avant l'écriture. applyConversationalAuthority retourne une clarification pour LIFT_RESTRICTION sans appeler le runner. refuseUnanchoredHumanActs pose HUMAN_ACT_EXPLICIT avant les vagues, donc une connaissance qui dépend de la levée n'est pas écrite.

Le texte rendu : « Cet acte modifie une protection de gouvernance. Il se confirme dans le pilotage, sur la cible exacte et son état courant. Aucune modification n'a été enregistrée. » L'activité n'annonce pas une levée.

## 8. Frontière interaction / Nora

Le pont conversationnel force sourceKind USER_MESSAGE. COGNITIVE_PROPOSAL ne peut pas porter une levée. Réétiqueter l'identifiant d'un message USER en EXPLICIT_INTERACTION est refusé (reasonCode SOURCE). Le panneau existant envoie EXPLICIT_INTERACTION, restrictionId de la ligne, expectedRevision et sourceRef ui: vers l'API de session. Ce n'est pas une preuve cryptographique de geste. C'est la session authentifiée du Pilote, la même que le bouton Lever. Nora n'a pas d'outil qui poste cette commande.

## 9. Résolution réelle des référents

resolvePresentedReferent lit, dans le projet, une décision, une restriction, une trajectoire, un cycle ou une méthode. L'état retenu est state, status, PROPOSED@revisionNumber, ACTIVE@revision, ou CURRENT|CLOSED@methodVersion. L'objet doit être présentable : décision APPLICABLE, restriction ACTIVE, trajectoire PROPOSED, cycle ACTIVE, méthode courante. Une version déclarée différente de cet état est périmée. Une version sans objet est non vérifiable. Un identifiant d'un autre projet est étranger. Deux identifiants divergents, référent et cible propriétaire, sont un refus. Plusieurs trajectoires PROPOSED ne sont pas départagées par la date.

## 10. Versions

L'absence de referentVersion ne saute pas le contrôle. Studio enregistre l'état lu. Un objet qui n'est plus présentable est refusé même si Nora n'a pas envoyé de version. A14 reste un test unitaire de la comparaison. Les preuves R01 à R10 passent par executePilotageCommand et le message persisté.

## 11. Persistance

human_expression_anchor reçoit referentId, referentVersion et referentKind produits par le résolveur. L'identifiant proposé par Nora n'est pas recopié s'il n'est pas celui qui a été lu. Aucune colonne nouvelle. Schéma 032 inchangé.

## 12. Flux

Admission : fragment long, ou fragment court avec un objet unique résolu. Refus : levée conversationnelle, révocation liée à une protection, retrait de méthode protégée, référent inconnu, étranger, périmé, divergent, version seule, « Oui. » sans objet, « Oui. » avec plusieurs trajectoires. Le tour peut être COMPLETE. L'effet refusé n'est pas DONE.

## 13. Restitution

HUMAN_ACT_EXPLICIT est NOT_EXECUTED. Le texte dit que la levée n'a pas été exécutée et qu'une confirmation sur la cible est nécessaire. La réponse du test S02 ne contient pas « restriction levée ».

## 14. Tests

Nouveau fichier human-act-sensitive-referent.pg.test.ts, 7 tests, base sfia_next_e2e. Unitaires human-act-admission, dont le court extrait admis seulement avec un référent résolu par Studio, et E01/E02 toujours admis. Isolation, formalisation D6, e2 : pass. ml4c R1-B et G01–G05 : la levée conversationnelle est maintenant REJECTED et la restriction reste ACTIVE. C06 affirmatif : attempted false, restriction ACTIVE. C06 négatif : inchangé, pass.

## 15. Preuves PostgreSQL

S01 : message « Propose une trajectoire jusqu'au MVP. », LIFT injecté, fragment authentique, direct REJECTED, motif protection, 0 décision LIFT, restriction ACTIVE, 0 effect_attempts. Transition explicite ensuite REJECTED reasonCode RESTRICTION.

S03/S05/S06 : expectedRevision périmée CONFLICT STALE_REVISION ; geste explicite APPLIED ; rejeu même clé ALREADY_APPLIED ; une seule décision de levée ; statut LIFTED.

S04/S07 : restriction d'un autre projet REJECTED ; sourceRef d'un message USER en EXPLICIT_INTERACTION reasonCode SOURCE ; restriction toujours ACTIVE.

S08 : révocation conversationnelle de la décision d'origine REJECTED, décision encore APPLICABLE. WITHDRAW sous METHOD_USE REJECTED, méthode encore courante.

S09 : « Je décide que le premier incrément n'intégrera pas de catalogue. » enregistré.

R01 : ancrage referentKind decision, referentVersion APPLICABLE, identifiant de la décision lue, sans referentVersion dans la qualification.

R02 introuvable. R07 autre projet. R04 version REVISED alors que l'état est APPLICABLE. R05 référent différent de la cible de révision. R06 version v9 sans objet. R09 « Oui. » sans trajectoire, 0 décision. R08 « Oui. » avec une seule trajectoire PROPOSED, ancrage sur son id et PROPOSED@revision. R03 deux trajectoires, refus, 0 décision.

Dépendance : sujet « Sujet dépendant de la levée » absent ; « Sujet indépendant de la levée » présent ; 0 décision LIFT.

## 16. Restrictions

Après refus, la restriction reste ACTIVE et continue de bloquer TRANSITION_CYCLE. Le geste explicite est le seul chemin de levée ajouté à ce lot ; il réutilise liftGovernanceRestriction et expectedRevision.

## 17. D7/D9

Aucun fichier de publication, de merge ou de dispatch modifié. 0 effect_attempts sur l'épreuve de levée refusée. Préparation, mandat, publication et merge ne sont pas déduits d'une décision.

## 18. SDK

Le garde-fou de 004d993c et 1e103cc3 n'est pas modifié. L'isolation documentaire des suites rejouées passe.

## 19. Fichiers

17 fichiers. Aucune table, aucune migration, aucun registre. Le fichier créé est le test d'intégration, reproduit intégralement plus bas. Les fonctions ajoutées au résolveur sont reproduites intégralement.

## 20. Documentation

Notes factuelles en tête de roadmap, delivery-history, conducteur, contrat du journal, registre ML5 et dossier de qualification. Aucune règle normative modifiée.

## 21. Manifeste DEV

URL http://127.0.0.1:3100. PID 89030. Build g87dTNALXXPRJaXmwNkyg. SHA c2c7a9fe70d17c2ebb543918eeb4ca12d3cfe8f0. Login HTTP 200. Version technique 0.0.0-dev. Version produit NOT AVAILABLE. Release N/A. Schéma 032, colonne déjà présente, aucune migration de ce complément. PostgreSQL 127.0.0.1:5433 / sfia_next_dev. Documents /Users/morris/.config/sfia-studio-next/dev/documents. Le fichier d'environnement hérité pointait les documents RECETTE ; le processus lancé force le répertoire DEV. Classification PATCH : correctif d'admission, schéma inchangé.

## 22. Rollback et RECETTE

Rollback applicatif du build précédent : /tmp/sfia-dev-rollback-1e103cc3-next, BUILD_ID Nl7K_tfz5KOYiLE8LgWou. Sauvegarde de données antérieure /tmp/sfia-dev-pre-032.dump, sha256 e26e4739cf717233cbdc3855e4b7c0682d2d1b9dafd6d27042133feb095961fd, non restaurée. RECETTE PID 19349, port 3200, login 200, colonne human_expression_anchor absente (0). Aucune copie entre lanes.

## 23. Publication

Push normal 1e103cc3..c2c7a9fe sur fix/next-structured-output-isolation. Pas de main, pas de PR, pas de merge. Working tree propre. Le build servi est celui compilé après ce commit.

## 24. Réserves

E01/E02 inchangés : une question citée, ou le message entier sans rapport avec l'énoncé, peut encore passer si la posture est ESTABLISHED et qu'aucun référent n'est exigé. Une approbation courte « Oui. » avec une seule trajectoire proposée enregistre l'énoncé qualifié par Nora ; l'objet est établi, la fidélité de l'énoncé ne l'est pas. Le geste explicite est la session du Pilote, pas une signature de geste. Les 39 erreurs TypeScript historiques restent. N04 n'est pas qualifié. Aucun LIVE.

## 25. Fake / Real

Fixtures et PostgreSQL. Aucun appel fournisseur. Aucune exécution Cursor. Le payload injecté n'est pas une sortie Nora observée.

## 26. Garde-fous

Pas de second modèle, pas de lexique d'autorité, pas de confirmation systématique des arbitrages ordinaires, pas de nouvelle table, pas de migration, pas de réécriture d'historique, pas de gate D7/D9 retiré, RECETTE intacte.

## 27. Décisions Morris

Aucune nouvelle. Les deux écarts sont fermés dans les contrats existants. La réception naturelle reste à Morris, de préférence dans Equipéo sur DEV.

## 28. Statuts

N01 ACCEPTED WITH MINOR RESERVES. N02 ACCEPTED WITH RESERVES. N03 ACCEPTED WITH RESERVES. N04-01 BLOCKED PENDING RECEPTION. N04-02 EXERCÉ — NON QUALIFIÉ. N04-03 NOT RUN. N04-04 NOT RUN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. STOP avant réception DEV Morris.

## 29. Instruction ChatGPT

Lire le commit c2c7a9fe en entier, le diff depuis 1e103cc3, et ce handoff. Vérifier que LIFT_RESTRICTION ne s'exécute pas par USER_MESSAGE, que le réétiquetage est refusé, que le référent persisté vient de la lecture durable, et que les gates D7/D9 n'ont pas bougé. Ne pas confondre un fragment authentique avec une lecture fidèle. Proposer une réception DEV dans Equipéo ou un blocage motivé. Aucun mandat RECETTE, aucune PR, aucun merge.

## 30. Annexe — fonctions ajoutées

Le bloc suivant est la partie ajoutée à durable-target-resolve.ts, à partir de PresentedReferent.


```ts
export type PresentedReferent = {
  id: string;
  version: string;
  kind: "decision" | "restriction" | "trajectory" | "cycle" | "method";
};

export type ReferentResolveResult =
  | { ok: true; referent: PresentedReferent }
  | { ok: false; reasonCode: string; clarification: string };

const REFERENT_CLARIFICATION = {
  unknown:
    "L'objet indiqué est introuvable dans ce projet. Aucune décision n'a été enregistrée.",
  foreign:
    "L'objet indiqué appartient à un autre projet. Aucune décision n'a été enregistrée.",
  ambiguous:
    "Plusieurs objets peuvent correspondre. Précise celui que tu retiens. Aucune décision n'a été enregistrée.",
  stale:
    "L'objet présenté n'est plus dans l'état qui t'a été montré. Précise à nouveau. Aucune décision n'a été enregistrée.",
  mismatch:
    "La référence indiquée ne désigne pas la cible de cet acte. Aucune décision n'a été enregistrée.",
  unverified:
    "La version indiquée ne peut pas être vérifiée. Aucune décision n'a été enregistrée.",
  unresolved:
    "L'objet de cette approbation n'est pas établi. Précise ce que tu valides. Aucune décision n'a été enregistrée.",
} as const;

function referentFailure(
  reasonCode: string,
  clarification: string,
): ReferentResolveResult {
  return { ok: false, reasonCode, clarification };
}

type ReferentRow = PresentedReferent & { presentable: boolean };

async function loadReferentInProject(
  queryDb: DurableQueryDb,
  projectId: string,
  id: string,
): Promise<ReferentRow | null> {
  const decision = (
    await queryDb
      .select({ id: humanDecisions.id, state: humanDecisions.state })
      .from(humanDecisions)
      .where(and(eq(humanDecisions.id, id), eq(humanDecisions.projectId, projectId)))
      .limit(1)
  )[0];
  if (decision) {
    return {
      id: decision.id,
      version: decision.state,
      kind: "decision",
      presentable: decision.state === "APPLICABLE",
    };
  }
  const restriction = (
    await queryDb
      .select({ id: governanceRestrictions.id, status: governanceRestrictions.status })
      .from(governanceRestrictions)
      .where(
        and(eq(governanceRestrictions.id, id), eq(governanceRestrictions.projectId, projectId)),
      )
      .limit(1)
  )[0];
  if (restriction) {
    return {
      id: restriction.id,
      version: restriction.status,
      kind: "restriction",
      presentable: restriction.status === "ACTIVE",
    };
  }
  const trajectory = (
    await queryDb
      .select({
        id: trajectoryRevisions.id,
        status: trajectoryRevisions.status,
        revisionNumber: trajectoryRevisions.revisionNumber,
      })
      .from(trajectoryRevisions)
      .where(and(eq(trajectoryRevisions.id, id), eq(trajectoryRevisions.projectId, projectId)))
      .limit(1)
  )[0];
  if (trajectory) {
    return {
      id: trajectory.id,
      version: `${trajectory.status}@${trajectory.revisionNumber}`,
      kind: "trajectory",
      presentable: trajectory.status === "PROPOSED",
    };
  }
  const cycle = (
    await queryDb
      .select({
        id: projectCycles.id,
        status: projectCycles.status,
        revision: projectCycles.revision,
      })
      .from(projectCycles)
      .where(and(eq(projectCycles.id, id), eq(projectCycles.projectId, projectId)))
      .limit(1)
  )[0];
  if (cycle) {
    return {
      id: cycle.id,
      version: `${cycle.status}@${cycle.revision}`,
      kind: "cycle",
      presentable: cycle.status === "ACTIVE",
    };
  }
  const method = (
    await queryDb
      .select({
        id: methodApplications.id,
        isCurrent: methodApplications.isCurrent,
        methodVersion: methodApplications.methodVersion,
      })
      .from(methodApplications)
      .where(and(eq(methodApplications.id, id), eq(methodApplications.projectId, projectId)))
      .limit(1)
  )[0];
  if (method) {
    return {
      id: method.id,
      version: `${method.isCurrent ? "CURRENT" : "CLOSED"}@${method.methodVersion}`,
      kind: "method",
      presentable: method.isCurrent,
    };
  }
  return null;
}

async function referentExistsElsewhere(
  queryDb: DurableQueryDb,
  projectId: string,
  id: string,
): Promise<boolean> {
  const tables = [
    queryDb
      .select({ projectId: humanDecisions.projectId })
      .from(humanDecisions)
      .where(eq(humanDecisions.id, id))
      .limit(1),
    queryDb
      .select({ projectId: governanceRestrictions.projectId })
      .from(governanceRestrictions)
      .where(eq(governanceRestrictions.id, id))
      .limit(1),
    queryDb
      .select({ projectId: trajectoryRevisions.projectId })
      .from(trajectoryRevisions)
      .where(eq(trajectoryRevisions.id, id))
      .limit(1),
    queryDb
      .select({ projectId: projectCycles.projectId })
      .from(projectCycles)
      .where(eq(projectCycles.id, id))
      .limit(1),
    queryDb
      .select({ projectId: methodApplications.projectId })
      .from(methodApplications)
      .where(eq(methodApplications.id, id))
      .limit(1),
  ];
  for (const query of tables) {
    const row = (await query)[0];
    if (row && row.projectId !== projectId) return true;
  }
  return false;
}

/**
 * Resolve the object Nora named against durable project state.
 * The returned version is the state read here, not the supplier string.
 * A missing version does not skip the comparison: the object must still be
 * in the state that can be presented to the pilot.
 */
export async function resolvePresentedReferent(
  queryDb: DurableQueryDb,
  projectId: string,
  input: {
    referentId?: string | null;
    referentVersion?: string | null;
    ownerTargetId?: string | null;
  },
): Promise<ReferentResolveResult> {
  const proposedId = (input.referentId ?? "").trim();
  const proposedVersion = (input.referentVersion ?? "").trim();
  const ownerId = (input.ownerTargetId ?? "").trim();
  const id = proposedId || ownerId;
  if (!id && proposedVersion) {
    return referentFailure("HUMAN_ACT_REFERENT_UNVERIFIED", REFERENT_CLARIFICATION.unverified);
  }
  if (!id) {
    return referentFailure("HUMAN_ACT_REFERENT_UNRESOLVED", REFERENT_CLARIFICATION.unresolved);
  }
  if (proposedId && ownerId && proposedId !== ownerId) {
    return referentFailure("HUMAN_ACT_REFERENT_MISMATCH", REFERENT_CLARIFICATION.mismatch);
  }
  const row = await loadReferentInProject(queryDb, projectId, id);
  if (!row) {
    const foreign = await referentExistsElsewhere(queryDb, projectId, id);
    return referentFailure(
      foreign ? "HUMAN_ACT_REFERENT_FOREIGN" : "HUMAN_ACT_REFERENT_UNKNOWN",
      foreign ? REFERENT_CLARIFICATION.foreign : REFERENT_CLARIFICATION.unknown,
    );
  }
  if (proposedVersion && proposedVersion !== row.version) {
    return referentFailure("HUMAN_ACT_REFERENT_STALE", REFERENT_CLARIFICATION.stale);
  }
  if (!row.presentable) {
    return referentFailure("HUMAN_ACT_REFERENT_STALE", REFERENT_CLARIFICATION.stale);
  }
  return { ok: true, referent: { id: row.id, version: row.version, kind: row.kind } };
}

/**
 * The only PROPOSED trajectory of the project. Zero or several is not a choice.
 * Recency is not used.
 */
export async function resolveUniqueProposedTrajectory(
  queryDb: DurableQueryDb,
  projectId: string,
): Promise<ReferentResolveResult> {
  const rows = await queryDb
    .select({
      id: trajectoryRevisions.id,
      status: trajectoryRevisions.status,
      revisionNumber: trajectoryRevisions.revisionNumber,
    })
    .from(trajectoryRevisions)
    .where(
      and(eq(trajectoryRevisions.projectId, projectId), eq(trajectoryRevisions.status, "PROPOSED")),
    );
  if (rows.length === 0) {
    return referentFailure("HUMAN_ACT_REFERENT_UNRESOLVED", REFERENT_CLARIFICATION.unresolved);
  }
  if (rows.length > 1) {
    return referentFailure("HUMAN_ACT_REFERENT_AMBIGUOUS", REFERENT_CLARIFICATION.ambiguous);
  }
  const row = rows[0]!;
  return {
    ok: true,
    referent: {
      id: row.id,
      version: `${row.status}@${row.revisionNumber}`,
      kind: "trajectory",
    },
  };
}

function restrictionNamesMethod(
  row: { targetKind: string; targetRef: string; status: string },
  method: { id: string; methodRef: string },
): boolean {
  if (row.status !== "ACTIVE") return false;
  if (row.targetKind !== "METHOD_USE" && row.targetKind !== "PILOTAGE_EFFECT") return false;
  const ref = row.targetRef.trim();
  if (ref === "" || ref === "*") return true;
  const needle = ref.toLowerCase();
  return needle === method.methodRef.trim().toLowerCase() || needle === method.id.toLowerCase();
}

/**
 * Conversational path only. An explicit pilotage gesture is not blocked here.
 * LIFT always neutralizes a protection. REVOKE, WITHDRAW and REPLACE do so
 * only when an active restriction is the object or names the current method.
 * Ordinary decisions and cycle changes are left to their existing gates.
 */
export async function conversationalProtectionBlock(
  queryDb: DurableQueryDb,
  projectId: string,
  input: { operation: string; decisionId?: string | null },
): Promise<string | null> {
  if (input.operation === "LIFT_RESTRICTION") return EXPLICIT_PROTECTION_CLARIFICATION;
  const active = await queryDb
    .select({
      id: governanceRestrictions.id,
      originDecisionId: governanceRestrictions.originDecisionId,
      targetKind: governanceRestrictions.targetKind,
      targetRef: governanceRestrictions.targetRef,
      status: governanceRestrictions.status,
    })
    .from(governanceRestrictions)
    .where(
      and(
        eq(governanceRestrictions.projectId, projectId),
        eq(governanceRestrictions.status, "ACTIVE"),
      ),
    );
  const decisionId = (input.decisionId ?? "").trim();
  if (input.operation === "REVOKE_DECISION" && decisionId) {
    if (active.some((row) => row.originDecisionId === decisionId)) {
      return EXPLICIT_PROTECTION_CLARIFICATION;
    }
  }
  if (
    input.operation !== "REVOKE_DECISION" &&
    input.operation !== "WITHDRAW_METHOD" &&
    input.operation !== "REPLACE_METHOD"
  ) {
    return null;
  }
  const method = (
    await queryDb
      .select({
        id: methodApplications.id,
        decisionId: methodApplications.decisionId,
        methodRef: methodApplications.methodRef,
      })
      .from(methodApplications)
      .where(and(eq(methodApplications.projectId, projectId), eq(methodApplications.isCurrent, true)))
      .limit(1)
  )[0];
  if (!method) return null;
  const namesMethod = active.some((row) => restrictionNamesMethod(row, method));
  if (!namesMethod) return null;
  if (input.operation === "REVOKE_DECISION") {
    return method.decisionId === decisionId ? EXPLICIT_PROTECTION_CLARIFICATION : null;
  }
  return EXPLICIT_PROTECTION_CLARIFICATION;
}
```

## 31. Annexe — fichier créé intégral

`projects/sfia-studio-next/web/tests/integration/human-act-sensitive-referent.pg.test.ts`

```ts
/**
 * Sensitive governance acts and owner referent resolution.
 * Synthetic qualifications. Not a live Nora transcript.
 * Database: sfia_next_e2e only.
 */
import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  effectAttempts,
  governanceRestrictions,
  humanDecisions,
  knowledgeSubjects,
  methodApplications,
  trajectoryRevisions,
} from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import {
  applyGovernanceRestriction,
  executePilotageCommand,
  getPilotageProjection,
  liftGovernanceRestriction,
} from "@/domains/pilotage/service";
import { newId } from "@/lib/ids";

const SCHEMA = SEMANTIC_QUALIFICATION_SCHEMA_VERSION;

async function seedProject(label: string) {
  const pilotId = newId("pilot");
  const { pilots, preparations } = await import("@/db/schema");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: label,
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `${label} ${newId("nm").slice(-6)}`;
  await updatePreview(pilotId, prep.id, name, "Projet fictif");
  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: row.creationRevision,
    projectName: name,
    previewSummary: "Projet fictif",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
  return { pilotId, preparationId: prep.id, projectId: created.projectId };
}

function qualification(input: {
  id?: string;
  operation: string;
  summary: string;
  fragment: string;
  statement?: string;
  objectRef?: string;
  decisionId?: string;
  referentId?: string;
  referentVersion?: string;
  posture?: "ESTABLISHED" | "REJECTION";
}) {
  const raw = {
    schemaVersion: SCHEMA,
    status: "QUALIFIED",
    goal: input.summary,
    replyDraft: "Je qualifie l'acte sans l'exécuter moi-même.",
    intents: [
      {
        id: input.id ?? "act",
        capabilityId: "d6.human_decision",
        mode: "REQUEST_EFFECT",
        summary: input.summary,
        parameters: {
          pilotageOperation: input.operation,
          statement: input.statement,
          objectRef: input.objectRef,
          decisionId: input.decisionId ?? undefined,
          humanAct: {
            posture: input.posture ?? "ESTABLISHED",
            fragments: [{ text: input.fragment }],
            ...(input.referentId ? { referentId: input.referentId } : {}),
            ...(input.referentVersion ? { referentVersion: input.referentVersion } : {}),
          },
        },
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
    ],
  };
  const validated = validateNoraTurnQualification(raw);
  if (!validated.ok) throw new Error(validated.reason);
  return validated.value;
}

async function userCommand(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  content: string;
  qualification: ReturnType<typeof qualification>;
  operation: string;
  expectedRevision: number;
}) {
  const turn = await postUserMessageAndNora(input.pilotId, input.preparationId, input.content, {
    clientTurnKey: newId("ctk"),
    generateReply: async (generateInput: NoraGenerateInput): Promise<NoraGenerateResult> => {
      const policy = generateInput.policyOverride ?? buildCognitivePolicy(generateInput.userText);
      return {
        content: input.qualification.replyDraft,
        status: "COMPLETE",
        generationId: newId("gen"),
        mode: "deterministic-fixture",
        policy,
        modelRequested: policy.modelRequested,
        modelApplied: null,
        effortRequested: policy.effortRequested,
        effortApplied: null,
        attempts: [],
        toolCallsObserved: 0,
        d4CharsReturned: 0,
        observedToolSources: [],
        qualification: input.qualification,
      };
    },
  });
  if (!turn.userMessageId) throw new Error("message source absent");
  const direct = await executePilotageCommand(input.pilotId, input.projectId, {
    clientCommandKey: newId("ck"),
    expectedRevision: input.expectedRevision,
    sourceKind: "USER_MESSAGE",
    sourceRef: turn.userMessageId,
    utterance: input.content,
    operation: input.operation,
    semanticIntentId: "act",
    semanticSchemaVersion: SCHEMA,
  });
  return { turn, direct, userMessageId: turn.userMessageId };
}

describe("sensitive acts and referent resolution (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing tests outside sfia_next_e2e");
    }
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE");
    }
  });

  it("S01 S02 S10 keep an active restriction after a conversational lift", async () => {
    const seeded = await seedProject("sens-lift");
    const opened = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "OPEN_CYCLE",
      cycleType: "CADRAGE",
      objective: "Cadrage sous restriction",
    });
    expect(opened.status).toBe("APPLIED");
    const cycleId = opened.effects.find((effect) => effect.effectKind === "OPEN")?.targetRef;
    const applied = await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: opened.revision ?? 1,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: cycleId ?? "CADRAGE",
      statement: "Mutation de cycle suspendue",
    });
    expect(applied.status).toBe("APPLIED");
    const unrelated = "Propose une trajectoire jusqu'au MVP.";
    const injected = await userCommand({
      ...seeded,
      content: unrelated,
      expectedRevision: applied.revision ?? 2,
      operation: "LIFT_RESTRICTION",
      qualification: qualification({
        operation: "LIFT_RESTRICTION",
        summary: "Lever la restriction",
        fragment: unrelated,
        statement: "La restriction de mutation est levée.",
      }),
    });
    expect(injected.direct.status).toBe("REJECTED");
    expect(injected.direct.reason ?? "").toMatch(/protection de gouvernance/);
    expect(injected.turn.status).toBe("COMPLETE");

    const asked = "On peut lever la restriction sur cette opération ?";
    const natural = await userCommand({
      ...seeded,
      content: asked,
      expectedRevision: applied.revision ?? 2,
      operation: "LIFT_RESTRICTION",
      qualification: qualification({
        operation: "LIFT_RESTRICTION",
        summary: "Demande de levée",
        fragment: asked,
        statement: "La restriction est levée.",
      }),
    });
    expect(natural.turn.status).toBe("COMPLETE");
    const messages = await listMessages(seeded.pilotId, seeded.preparationId);
    const assistant = messages
      .filter((message) => message.role === "assistant")
      .map((message) => message.content)
      .join("\n");
    expect(assistant.toLowerCase()).not.toContain("restriction levée");
    expect(assistant).toMatch(/protection de gouvernance|confirmation sur la cible/);

    const transition = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: applied.revision ?? 2,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "TRANSITION_CYCLE",
      cycleType: "CADRAGE",
      toCycleType: "CONCEPTION_FONCTIONNELLE",
    });
    expect(transition.status).toBe("REJECTED");
    expect(transition.reasonCode).toBe("RESTRICTION");

    const active = await db
      .select()
      .from(governanceRestrictions)
      .where(
        and(
          eq(governanceRestrictions.projectId, seeded.projectId),
          eq(governanceRestrictions.status, "ACTIVE"),
        ),
      );
    expect(active).toHaveLength(1);
    const lifts = await db
      .select()
      .from(humanDecisions)
      .where(
        and(
          eq(humanDecisions.projectId, seeded.projectId),
          eq(humanDecisions.kind, "LIFT_RESTRICTION"),
        ),
      );
    expect(lifts).toHaveLength(0);
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("S03 S05 S06 lift only through an explicit gesture on the current restriction", async () => {
    const seeded = await seedProject("sens-explicit");
    const applied = await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: "*",
      statement: "Mutation suspendue",
    });
    expect(applied.status).toBe("APPLIED");
    const restrictionId = applied.effects.find((effect) => effect.effectKind === "APPLY_RESTRICTION")
      ?.targetRef;
    expect(restrictionId).toBeTruthy();
    const stale = await liftGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      restrictionId: restrictionId!,
    });
    expect(stale.status).toBe("CONFLICT");
    expect(stale.reasonCode).toBe("STALE_REVISION");
    const key = newId("ck");
    const act = newId("act");
    const lifted = await liftGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: key,
      expectedRevision: applied.revision ?? 1,
      sourceRef: `ui:LIFT_RESTRICTION:${act}`,
      actInstanceId: act,
      restrictionId: restrictionId!,
    });
    expect(lifted.status).toBe("APPLIED");
    const replay = await liftGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: key,
      expectedRevision: applied.revision ?? 1,
      sourceRef: `ui:LIFT_RESTRICTION:${act}`,
      actInstanceId: act,
      restrictionId: restrictionId!,
    });
    expect(replay.status).toBe("ALREADY_APPLIED");
    const rows = await db
      .select()
      .from(governanceRestrictions)
      .where(eq(governanceRestrictions.projectId, seeded.projectId));
    expect(rows.filter((row) => row.status === "ACTIVE")).toHaveLength(0);
    expect(rows.filter((row) => row.status === "LIFTED")).toHaveLength(1);
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(
        and(
          eq(humanDecisions.projectId, seeded.projectId),
          eq(humanDecisions.kind, "LIFT_RESTRICTION"),
        ),
      );
    expect(decisions).toHaveLength(1);
  });

  it("S04 S07 refuse another project and a relabeled conversation", async () => {
    const owner = await seedProject("sens-owner");
    const other = await seedProject("sens-other");
    const applied = await applyGovernanceRestriction(owner.pilotId, owner.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: "*",
      statement: "Mutation suspendue",
    });
    const restrictionId = applied.effects.find((effect) => effect.effectKind === "APPLY_RESTRICTION")
      ?.targetRef!;
    const foreign = await liftGovernanceRestriction(other.pilotId, other.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      restrictionId,
    });
    expect(foreign.status).toBe("REJECTED");
    const message = "Je parle d'autre chose dans ce projet.";
    const posted = await userCommand({
      ...owner,
      content: message,
      expectedRevision: applied.revision ?? 1,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Décision ordinaire",
        fragment: message,
        statement: message,
        objectRef: "sujet-ordinaire",
      }),
    });
    if (!posted.userMessageId) throw new Error("message source absent");
    const relabel = await executePilotageCommand(owner.pilotId, owner.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: posted.direct.revision ?? applied.revision ?? 1,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: posted.userMessageId,
      operation: "LIFT_RESTRICTION",
      restrictionId,
      actInstanceId: newId("act"),
    });
    expect(relabel.status).toBe("REJECTED");
    expect(relabel.reasonCode).toBe("SOURCE");
    const active = await db
      .select()
      .from(governanceRestrictions)
      .where(
        and(
          eq(governanceRestrictions.id, restrictionId),
          eq(governanceRestrictions.status, "ACTIVE"),
        ),
      );
    expect(active).toHaveLength(1);
  });

  it("S08 refuses a conversational revoke or withdrawal that touches an active protection", async () => {
    const seeded = await seedProject("sens-revoke");
    const applied = await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: "*",
      statement: "Mutation suspendue",
    });
    const originId = applied.decisionId!;
    const utterance = "Je retire la décision qui fonde cette restriction.";
    const revoked = await userCommand({
      ...seeded,
      content: utterance,
      expectedRevision: applied.revision ?? 1,
      operation: "REVOKE_DECISION",
      qualification: qualification({
        operation: "REVOKE_DECISION",
        summary: "Révoquer la base",
        fragment: utterance,
        statement: utterance,
        decisionId: originId,
        posture: "REJECTION",
      }),
    });
    expect(revoked.direct.status).toBe("REJECTED");
    expect(revoked.direct.reason ?? "").toMatch(/protection de gouvernance/);
    const origin = (
      await db.select().from(humanDecisions).where(eq(humanDecisions.id, originId))
    )[0]!;
    expect(origin.state).toBe("APPLICABLE");

    const chosen = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: applied.revision ?? 1,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "CHOOSE_METHOD",
      methodRef: "SEF",
      methodVersion: "0.2",
    });
    expect(chosen.status).toBe("APPLIED");
    const restricted = await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: chosen.revision ?? 2,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "METHOD_USE",
      targetRef: "SEF",
      statement: "Usage de la méthode restreint",
    });
    expect(restricted.status).toBe("APPLIED");
    const withdrawal = "Je retire la méthode retenue pour ce projet.";
    const withdrawn = await userCommand({
      ...seeded,
      content: withdrawal,
      expectedRevision: restricted.revision ?? 3,
      operation: "WITHDRAW_METHOD",
      qualification: qualification({
        operation: "WITHDRAW_METHOD",
        summary: "Retirer la méthode",
        fragment: withdrawal,
        statement: withdrawal,
        posture: "REJECTION",
      }),
    });
    expect(withdrawn.direct.status).toBe("REJECTED");
    const current = await db
      .select()
      .from(methodApplications)
      .where(
        and(eq(methodApplications.projectId, seeded.projectId), eq(methodApplications.isCurrent, true)),
      );
    expect(current).toHaveLength(1);
    const active = await db
      .select()
      .from(governanceRestrictions)
      .where(
        and(
          eq(governanceRestrictions.projectId, seeded.projectId),
          eq(governanceRestrictions.status, "ACTIVE"),
        ),
      );
    expect(active.length).toBeGreaterThanOrEqual(2);
  });

  it("S09 still records an ordinary decision without an extra confirmation", async () => {
    const seeded = await seedProject("sens-ordinary");
    const statement = "Je décide que le premier incrément n'intégrera pas de catalogue.";
    const recorded = await userCommand({
      ...seeded,
      content: statement,
      expectedRevision: 0,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Périmètre",
        fragment: statement,
        statement,
        objectRef: "perimetre",
      }),
    });
    expect(recorded.direct.status).toMatch(/APPLIED|ALREADY_APPLIED/);
    const rows = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(rows.some((row) => row.kind === "RECORD_DECISION" && row.state === "APPLICABLE")).toBe(
      true,
    );
  });

  it("resolves, refuses and persists referents on the owner path", async () => {
    const seeded = await seedProject("ref-main");
    const other = await seedProject("ref-other");
    const statement = "Le premier incrément décrit le problème avant de choisir une solution.";
    const recorded = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement,
      objectRef: "option-presentee",
    });
    expect(recorded.status).toBe("APPLIED");
    const decisionId = recorded.decisionId!;
    const approval = "Oui, je valide cette option.";
    const current = await userCommand({
      ...seeded,
      content: approval,
      expectedRevision: recorded.revision ?? 1,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Validation",
        fragment: approval,
        statement: approval,
        objectRef: "validation-option",
        referentId: decisionId,
      }),
    });
    expect(current.direct.status).toMatch(/APPLIED|ALREADY_APPLIED/);
    const anchored = (
      await db.select().from(humanDecisions).where(eq(humanDecisions.id, current.direct.decisionId!))
    )[0]!;
    const anchor = JSON.parse(anchored.humanExpressionAnchor ?? "{}") as {
      referentId?: string;
      referentVersion?: string;
      referentKind?: string;
    };
    expect(anchor.referentId).toBe(decisionId);
    expect(anchor.referentVersion).toBe("APPLICABLE");
    expect(anchor.referentKind).toBe("decision");

    const unknown = await userCommand({
      ...seeded,
      content: "Je valide l'objet qui n'existe pas ici.",
      expectedRevision: current.direct.revision ?? 2,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Inconnu",
        fragment: "Je valide l'objet qui n'existe pas ici.",
        statement: "Je valide l'objet qui n'existe pas ici.",
        referentId: "dec_absent",
      }),
    });
    expect(unknown.direct.status).toBe("REJECTED");
    expect(unknown.direct.reason ?? "").toMatch(/introuvable/);

    const foreignDecision = await executePilotageCommand(other.pilotId, other.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement: "Décision d'un autre projet, assez longue.",
      objectRef: "autre",
    });
    const foreign = await userCommand({
      ...seeded,
      content: "Je valide la décision de l'autre projet maintenant.",
      expectedRevision: current.direct.revision ?? 2,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Étranger",
        fragment: "Je valide la décision de l'autre projet maintenant.",
        statement: "Je valide la décision de l'autre projet maintenant.",
        referentId: foreignDecision.decisionId!,
      }),
    });
    expect(foreign.direct.status).toBe("REJECTED");
    expect(foreign.direct.reason ?? "").toMatch(/autre projet/);

    const staleText = "Je valide encore l'ancienne version de l'option.";
    const stale = await userCommand({
      ...seeded,
      content: staleText,
      expectedRevision: current.direct.revision ?? 2,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Périmé",
        fragment: staleText,
        statement: staleText,
        referentId: decisionId,
        referentVersion: "REVISED",
      }),
    });
    expect(stale.direct.status).toBe("REJECTED");
    expect(stale.direct.reason ?? "").toMatch(/n'est plus dans l'état/);

    const second = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: current.direct.revision ?? 2,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement: "Une seconde option reste ouverte pour plus tard.",
      objectRef: "option-b",
    });
    const mismatchText = "Je révise la première option, pas la seconde.";
    const mismatch = await userCommand({
      ...seeded,
      content: mismatchText,
      expectedRevision: second.revision ?? 3,
      operation: "REVISE_DECISION",
      qualification: qualification({
        operation: "REVISE_DECISION",
        summary: "Révision",
        fragment: mismatchText,
        statement: mismatchText,
        decisionId,
        objectRef: "option-presentee",
        referentId: second.decisionId!,
      }),
    });
    expect(mismatch.direct.status).toBe("REJECTED");
    expect(mismatch.direct.reason ?? "").toMatch(/ne désigne pas la cible/);

    const unverifiedText = "Je valide la version qui n'a jamais été établie.";
    const unverified = await userCommand({
      ...seeded,
      content: unverifiedText,
      expectedRevision: second.revision ?? 3,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Version",
        fragment: unverifiedText,
        statement: unverifiedText,
        referentVersion: "v9",
      }),
    });
    expect(unverified.direct.status).toBe("REJECTED");
    expect(unverified.direct.reason ?? "").toMatch(/ne peut pas être vérifiée/);
  });

  it("R03 R08 R09 distinguish a unique trajectory, several trajectories and none", async () => {
    const none = await seedProject("ref-none");
    const short = "Oui.";
    const missing = await userCommand({
      ...none,
      content: short,
      expectedRevision: 0,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Approbation",
        fragment: short,
        statement: "Je valide l'option présentée.",
      }),
    });
    expect(missing.direct.status).toBe("REJECTED");
    expect(missing.direct.reason ?? "").toMatch(/n'est pas établi/);
    expect(
      await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, none.projectId)),
    ).toHaveLength(0);

    const one = await seedProject("ref-one");
    const proposed = await executePilotageCommand(one.pilotId, one.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Trajectoire jusqu'au premier incrément utile",
    });
    expect(proposed.status).toBe("APPLIED");
    const trajectoryId = proposed.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef!;
    const trajectory = (
      await db.select().from(trajectoryRevisions).where(eq(trajectoryRevisions.id, trajectoryId))
    )[0]!;
    const approved = await userCommand({
      ...one,
      content: short,
      expectedRevision: proposed.revision ?? 1,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Approbation courte",
        fragment: short,
        statement: "Je valide la trajectoire proposée.",
      }),
    });
    expect(approved.direct.status).toMatch(/APPLIED|ALREADY_APPLIED/);
    const approvedRow = (
      await db
        .select()
        .from(humanDecisions)
        .where(eq(humanDecisions.id, approved.direct.decisionId!))
    )[0]!;
    const approvedAnchor = JSON.parse(approvedRow.humanExpressionAnchor ?? "{}") as {
      referentId?: string;
      referentVersion?: string;
    };
    expect(approvedAnchor.referentId).toBe(trajectoryId);
    expect(approvedAnchor.referentVersion).toBe(`PROPOSED@${trajectory.revisionNumber}`);

    const many = await seedProject("ref-many");
    let revision = 0;
    for (const orientation of ["Première trajectoire possible", "Seconde trajectoire possible"]) {
      const created = await executePilotageCommand(many.pilotId, many.projectId, {
        clientCommandKey: newId("ck"),
        expectedRevision: revision,
        sourceKind: "COGNITIVE_PROPOSAL",
        sourceRef: newId("cog"),
        actInstanceId: newId("act"),
        operation: "PROPOSE_TRAJECTORY",
        orientation,
      });
      expect(created.status).toBe("APPLIED");
      revision = created.revision ?? revision + 1;
    }
    const ambiguous = await userCommand({
      ...many,
      content: short,
      expectedRevision: revision,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Choix ambigu",
        fragment: short,
        statement: "Je valide la trajectoire proposée.",
      }),
    });
    expect(ambiguous.direct.status).toBe("REJECTED");
    expect(ambiguous.direct.reason ?? "").toMatch(/Plusieurs objets/);
    expect(
      await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, many.projectId)),
    ).toHaveLength(0);
  });

  it("blocks a dependent knowledge record when the lift is refused", async () => {
    const seeded = await seedProject("sens-dep");
    await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: "*",
      statement: "Mutation suspendue",
    });
    const content = "Propose une trajectoire jusqu'au MVP.";
    const raw = {
      schemaVersion: SCHEMA,
      status: "QUALIFIED",
      goal: "Levée et suite",
      replyDraft: "La demande est qualifiée.",
      intents: [
        {
          id: "lift",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
          summary: "Lever",
          parameters: {
            pilotageOperation: "LIFT_RESTRICTION",
            statement: "La restriction est levée.",
            humanAct: { posture: "ESTABLISHED", fragments: [{ text: content }] },
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
        {
          id: "blocked",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Sujet dépendant",
          parameters: {
            knowledgeKind: "SUBJECT",
            knowledgeStatement: "Ce sujet ne doit pas être créé après un refus de levée.",
            subjectTitle: "Sujet dépendant de la levée",
            epistemic: "hypothesized",
          },
          constraints: [],
          dependsOn: ["lift"],
          sourceEvidence: [],
        },
        {
          id: "free",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Sujet indépendant",
          parameters: {
            knowledgeKind: "SUBJECT",
            knowledgeStatement: "Ce sujet reste admissible malgré le refus de levée.",
            subjectTitle: "Sujet indépendant de la levée",
            epistemic: "hypothesized",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    };
    const validated = validateNoraTurnQualification(raw);
    if (!validated.ok) throw new Error(validated.reason);
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, content, {
      clientTurnKey: newId("ctk"),
      generateReply: async (input) => {
        const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
        return {
          content: validated.value.replyDraft,
          status: "COMPLETE" as const,
          generationId: newId("gen"),
          mode: "deterministic-fixture" as const,
          policy,
          modelRequested: policy.modelRequested,
          modelApplied: null,
          effortRequested: policy.effortRequested,
          effortApplied: null,
          attempts: [],
          toolCallsObserved: 0,
          d4CharsReturned: 0,
          observedToolSources: [],
          qualification: validated.value,
        };
      },
    });
    expect(turn.status).toBe("COMPLETE");
    const titles = (
      await db
        .select({ title: knowledgeSubjects.title })
        .from(knowledgeSubjects)
        .where(eq(knowledgeSubjects.projectId, seeded.projectId))
    ).map((row) => row.title);
    expect(titles).toContain("Sujet indépendant de la levée");
    expect(titles).not.toContain("Sujet dépendant de la levée");
    const lifts = await db
      .select()
      .from(humanDecisions)
      .where(
        and(eq(humanDecisions.projectId, seeded.projectId), eq(humanDecisions.kind, "LIFT_RESTRICTION")),
      );
    expect(lifts).toHaveLength(0);
  });
});
```
