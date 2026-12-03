# Review Pack — Consolidation cognitive du contexte initial

Date et heure : 2026-12-03 02:59 Europe/Paris.
Cycle : 8 — Delivery / implémentation. Profil CRITICAL. Typologie INC.
Mandat : macro-lot correctif, consolidation cognitive du contexte initial et transition vers le projet. GO Morris 03/12/2026.
Périmètre : projects/sfia-studio-next. Baseline SFIA v2.6. Méthode SEF v0.2. Jalon R5. Parcours N01. Capacités E2E01 / ML1 / ML2 / ML5.
Version : 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 1. Git Truth Check

Initial :
- origin/main : a7942d3ffb3374069dc6a2c6b813c68cf29c601b
- arbre web de main : 1d12ea55efeb59f5599e0473a39ed33ca1f7815e
- branche créée : fix/next-initial-context-consolidation, worktree /Users/morris/Projects/sfia-wt-next-context-20261203, depuis a7942d3f
- la branche n'existait pas avant ce cycle
- fix/next-public-web-search n'a pas été reprise
- main historique local non déplacé
- aucun reset, clean, stash, rebase

Final :
- HEAD local et distant : 92544383b0fb8ce94082b91628a1337344e3ed49
- arbre web : 6b652ce47f48e7e18d23d0eaa5bb9161bef8828e
- parent de travail : 022290669dd1e9c61bb525769581173adc48521c puis le correctif de lint
- diff origin/main...HEAD : 18 fichiers, +1381 / -39
- push fast-forward, branche nouvelle, aucun force push
- aucun workflow run sur cette branche (gh run list vide)
- workflows observés : push uniquement sur main

## 2. Qualification SFIA

Repository mcleland147/sfia-workspace. Review Pack FULL. Review Handoff publish-in-cycle.
Profil Critical justifié par la mutation de connaissances durables, la continuité D2/D3/D4/D5, l'orchestration cognitive, la provenance et la reprise. Ce profil n'est pas un GO de hardening général.

## 3. Sources consultées

Code servi au départ : a7942d3f, arbre web 1d12ea55.
Diagnostic accepté : handoff f3010b98bc3c9685f72db1bfc0fba53198c354fd, blob c2f9ce2855bcfcded2f810536dd6ac76243a5541.
Branche documentaire non modifiée : docs/next-integrated-qualification @ 21fad6921f0c11f1f65e682e2624c2fd83b09df5.
Contrats lus dans le worktree de delivery : création de projet, qualification initiale, capitalisation D4, projection de continuité, fenêtre SAS, libellés, spinner.
Politique cognitive effective du run LIVE : ml5-cog-policy-v5-provisional-v0.2-20261126, Luna medium.

## 4. Arbitrage Morris du 03/12/2026

L'étape 2 est une consolidation cognitive obligatoire, globale et autonome. Nora relit le fil, les connaissances déjà capitalisées et l'aperçu, puis structure, synthétise et persiste. Une copie de questions, une concaténation d'acquis ou un GET réussi ne terminent pas l'étape.

La proposition déterministe du diagnostic précédent est écartée.

## 5. Causes reprises

- Le sas capitalise des propositions d4.record_knowledge. Sans proposition, aucune écriture D4. Les questions d'aperçu restent dans la projection D2.
- writeSubjectSummary ne fait rien sans projectId. Les synthèses du sas ne sont donc pas écrites.
- createProjectCommand ne consolide pas.
- La qualification de trajectoire ne consommait pas le Journal consolidé.
- contextPreloadVerdict marquait l'étape 2 terminée sur un GET réussi.
- focus-halo.svg était un disque plein. Sa rotation était invisible.
- Le sous-titre de clarification imposait une question à la fois, à tort.
- NEEDS_CONFIRMATION était affiché « À préciser » même quand le champ était rempli.
- La trajectoire PROPOSED affichait « Proposition non retenue ».

## 6. Conception retenue

L'opération trajectory_qualification_operations reste le propriétaire durable de la transition. Aucune table, aucun moteur parallèle, aucun job générique.

Après le claim, et avant buildCognitiveForecast, consolidateInitialProjectContext :
- charge le fil user/assistant, l'aperçu, les sujets, acquis, synthèses, points ouverts, titres de documents et décisions existantes ;
- appelle generateNoraReply avec la politique analyse / medium, sans outil d'écriture pendant l'appel ;
- n'écrit que si le mode observé est openai-agents-sdk-live et le statut COMPLETE ;
- persiste uniquement par maybeCapitalizeFromExchange, donc par les propriétaires D4 existants ;
- relit le Journal et place ce bref dans le contexte de la trajectoire ;
- enregistre le résultat dans result_json.contextConsolidation.

confirmed exige : fournisseur réel, couverture complète, au moins une écriture durable.
partial : fournisseur simulé, fil tronqué, aucune proposition ou aucune écriture.
failed : fournisseur indisponible.
Un résultat confirmed ou partial déjà durable n'est pas relancé. Une opération terminale n'est pas retraitée.

Le verrou SQL du claim est relâché avant l'appel fournisseur. Aucun GET n'écrit.

Alternative écartée : copier les questions et concaténer les acquis. Refusée par Morris.
Alternative écartée : nouvelle table de jobs. Non nécessaire. Le result_json existant porte l'état.
Si une migration avait été indispensable, le cycle se serait arrêté. Elle ne l'était pas.

## 7. Responsabilités

D2 crée et rattache le projet. D3 produit les propositions. D4 valide et conserve sujets, synthèses, acquis et points ouverts. D5 qualifie la trajectoire à partir du bref consolidé et n'écrit pas le Journal. D6 n'est pas alimentée par l'analyse. Studio contrôle les droits, la déduplication, l'idempotence et les projections.

## 8. Contrats

Entrée : projet créé, préparation liée, fil, projection, Journal existant, operationId.
Sortie : contextConsolidation.status, coverage, providerMode, reason, writes, usage si le fournisseur le rapporte, contextBrief relu depuis le Journal.
La fenêtre lit contextConsolidation. Un GET ready ne termine plus l'étape pendant que la qualification est en cours. L'étape 3 reste pending tant que l'étape 2 est running. Le projet n'est pas bloqué.

Identité d'écriture : generationId consol:<operationId>. Les synthèses rejouent par cette clé. Les acquis identiques et les points ouverts identiques sont réutilisés.

Couverture : budget 24000 caractères. Au-delà, le milieu est omis, coverage=limited, et l'étape ne peut pas être confirmed.

## 9. Preuve de mobilisation réelle

Projet DEV isolé : proj_d9e6dee4-9473-4cdf-8400-d3428f3240b2
Préparation : prep_08541625-83e6-4c4b-9b90-fea96561c69c
Pilote : pilot_5050be2b-7963-4bdc-8acb-25645ce3df3f
Opération : iqop_b2b5ff8a-3fe4-41dc-aeb9-2d398f3c1bb3

Trois appels observés sur le chemin nominal, base sfia_next_dev, port 5433 :
- consolidation : gpt-6-luna, effort medium, politique v0.2, 16644 ms, couverture complete, 7 messages, 0 omis
- usage consolidation rapporté : input 9284, output 2521, total 11805. Coût non calculé.
- trajectoire : gpt-6-luna, effort medium
- récit : gpt-6-luna, effort low
Les jetons des deux derniers appels ne sont pas stockés sur l'opération. Ils ne sont pas inventés.

Statut enregistré : confirmed / live / DURABLE_WRITES_CONFIRMED.
Écritures comptées : subjects 2, summaries 2, acquis 0, openPoints 3, durable 8.
Relecture : 2 sujets, 1 acquis CURRENT, 3 points OPEN, 2 révisions de synthèse.
Rejeu de l'opération terminale : 2 ms, même statut. Aucune seconde consolidation.
Décisions humaines : 0. Cycle ouvert : aucun. Statut trajectoire : PROPOSED, un pas CONCEPTION_FONCTIONNELLE.

Le fournisseur simulé des tests unitaires et PostgreSQL n'est pas cette preuve.

## 10. Résultat durable du scénario LIVE

Avant :
- sujet conservé subj_320ddd94-06f4-4404-8428-cdd10e9f13fa, « Organisation des sites »
- acquis HYPOTHESIS : « Le service couvre trois sites et douze techniciens. »
- aucune synthèse, aucun point ouvert

Après :
- le même sujet devient enfant de subj_005a99cc-256c-4fd1-8cd9-505cd5182717, « Suivi des interventions multisites »
- synthèse du parent : le projet vise le parcours de la demande à la clôture, le responsable suit l'avancement, le technicien clôture avec un compte rendu, environ deux cents demandes par mois arrivent par mail et téléphone, et ces éléments sont rapportés par le Pilote sans source indépendante
- synthèse de l'enfant : Rivage, Belvédère et Aurore-Centre, douze techniciens, files séparées, question tranchée et explicitement non rouverte, même réserve épistémique
- l'acquis initial reste HYPOTHESIS et n'est pas promu FACT
- points ouverts : indicateurs du responsable, qui peut saisir une demande, règle commune urgence et impact
- la question tranchée d'une file commune n'est pas un point ouvert

Limite de ce run : aucun acquis nouveau. Les faits absents de la capitalisation initiale ont été repris dans les synthèses et les points ouverts, pas dans une nouvelle ligne d'acquis. Le test PostgreSQL déterministe prouve que le même chemin peut écrire un acquis nouveau. Il ne prouve pas le jugement de Nora.

## 11. Trajectoire

Le pas proposé : CONCEPTION_FONCTIONNELLE, rationale « définir le parcours fonctionnel des demandes, de leur saisie à leur clôture avec compte rendu ». Cette formulation dépend du contexte consolidé, pas du seul nom.
Le test PostgreSQL a vérifié qu'un appel de trajectoire reçoit un snippet contenant le sujet consolidé « Parcours de traitement ».
Aucune décision de trajectoire n'a été acceptée à la place du Pilote.

## 12. Spinner

Asset servi par http://127.0.0.1:3100/figma/sas06/focus-halo.svg : arc ouvert, pas un disque.
Sur la page DEV, avec la feuille servie : animation fig-sas-progress-spin, playState running, transform passé de l'identité à une rotation réelle, 294 cellules d'encre différentes entre deux échantillons à 450 ms.
data-terminal=1 : animationName none.
prefers-reduced-motion de cette session : false. La règle CSS reduced-motion reste dans tokens.css et le test unitaire la vérifie.
Capture : arc violet ouvert sur fond sombre, trou visible. La rotation de cette forme est perceptible, contrairement à l'ancien disque.

## 13. Libellés

- Clarification : « Nora reformule ce qu'elle comprend et vous aide à préciser les éléments utiles pour démarrer. »
- Champ rempli non confirmé : « Proposé, non confirmé ». Champ vide : « À préciser ». Le statut NEEDS_CONFIRMATION n'est pas modifié. La création n'exige pas la confirmation de chaque champ.
- Trajectoire PROPOSED : « Proposition en attente de décision du Pilote. Aucun cycle n'est ouvert. »
Ces trois libellés n'ont pas été revus dans une session authentifiée. La page de login DEV n'offre que GitHub. Le bouton n'a pas été utilisé.

## 14. Tests

Unitaires, sans base : initial-context-consolidation 6/6, project-projection-sync et sas-presentation passés dans le même passage initial. Le test de forme animée compare deux masques de l'arc et exige plus de 40 pixels différents.
PostgreSQL déterministe, base sfia_next_e2e du conteneur DEV, pas sfia_next_dev et pas RECETTE : 1/1. Sujet existant conservé, enfant rattaché, synthèse écrite, acquis nouveau, point ouvert, question résolue absente, zéro HumanDecision, snippet de trajectoire dépendant, second passage sans doublon.
Le double de ce test annonce mode live pour exercer le chemin d'écriture. Ce n'est pas une preuve LIVE.
Navigateur authentifié du parcours sas, fenêtre, Journal, Travail et Trajectoire : NOT OBSERVED, login GitHub non utilisé.
Spinner servi : BROWSER PROVEN, voir section 12.
LIVE Nora : OBSERVED, voir sections 9 et 10.

## 15. Reprise

Le rejeu de l'opération LIVE déjà terminale n'a pas rappelé Nora.
Le test PostgreSQL a rejoué processInitialQualification et conservé les comptes.
La même opération, pas une commande propre à Intervenio, est le mécanisme prévu pour une reconsolidation ultérieure. Elle n'a pas été exécutée sur le projet RECETTE proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0.

## 16. Critères

- CA-CONTEXT-01 : IMPLEMENTED, LIVE OBSERVED. L'étape 2 appelle Nora après la création.
- CA-CONTEXT-02 : LIVE OBSERVED. Sept messages, couverture complete.
- CA-CONTEXT-03 : LIVE OBSERVED dans les synthèses. Les noms de sites, le volume, les canaux et les files séparées n'étaient pas dans l'acquis initial.
- CA-CONTEXT-04 : LIVE OBSERVED. Parent et enfant, identifiant initial conservé.
- CA-CONTEXT-05 : LIVE OBSERVED. Deux synthèses rédigées, avec réserve de source.
- CA-CONTEXT-06 : PARTIEL sur le run LIVE. Aucun acquis nouveau. L'acquis existant reste HYPOTHESIS. Le chemin d'écriture d'un acquis est prouvé par le test PostgreSQL déterministe.
- CA-CONTEXT-07 : LIVE OBSERVED. Trois points ouverts rattachés.
- CA-CONTEXT-08 : LIVE OBSERVED. La file commune tranchée n'est pas rouverte.
- CA-CONTEXT-09 : LIVE OBSERVED. Même sujet, même acquis.
- CA-CONTEXT-10 : LIVE OBSERVED. Zéro HumanDecision.
- CA-CONTEXT-11 : données durables cohérentes en base. Surfaces authentifiées NOT OBSERVED.
- CA-CONTEXT-12 : dépendance prouvée par le test PostgreSQL. Le rationale LIVE reprend le parcours consolidé. Le prompt exact du second appel n'est pas archivé.
- CA-CONTEXT-13 : IMPLEMENTED. confirmed seulement après écriture durable. Le popup authentifié n'a pas été vu.
- CA-CONTEXT-14 : IMPLEMENTED. Le projet LIVE existe et reste adressable. Navigation authentifiée NOT OBSERVED.
- CA-CONTEXT-15 : rejeu terminal LIVE en 2 ms. Doublons absents du test PostgreSQL.
- CA-CONTEXT-16 : BROWSER PROVEN sur l'asset et la classe servis.
- CA-CONTEXT-17 : IMPLEMENTED. Non revu en session authentifiée.
- CA-CONTEXT-18 : le test PostgreSQL publie une issue de trajectoire sans décision ni cycle. Le parcours UI nominal n'a pas été rejoué.
- CA-CONTEXT-19 : LIVE OBSERVED sur un projet synthétique DEV.
- CA-CONTEXT-20 : le mécanisme n'est pas spécifique à Intervenio. Intervenio RECETTE n'a pas été modifié.

## 17. Anomalies

Les cinq anomalies restent ouvertes jusqu'au retest RECETTE.
N01-OBS-01 : correctif implémenté et observé en LIVE DEV, pas reçu en RECETTE.
N01-OBS-02 : spinner servi prouvé. Oracle navigateur du parcours complet non rejoué.
N01-OBS-03, 04, 05 : libellés implémentés, non revus en session authentifiée.
N01 : ACCEPTED BY MORRIS WITH RESERVES. N02 : SUSPENDED PENDING CORRECTIONS.

## 18. Identité DEV

URL : http://127.0.0.1:3100
Processus : 94041, cwd du worktree de delivery.
Build : nfBUUv3DnytIXS2Pk6SJl
Source : 92544383b0fb8ce94082b91628a1337344e3ed49
Arbre web : 6b652ce47f48e7e18d23d0eaa5bb9161bef8828e
Lane DEV. Cursor SCRIPTED. GitHub SCRIPTED. startupHold historical.
RECETTE : http://127.0.0.1:3200, processus 76712, non redémarré.
Schéma : 031, aucune migration.
Ancien build DEV F2GKiDdPSqTZ-XkS-yErF remplacé uniquement sur le port 3100.

RUNTIME DEV SOURCE SNAPSHOT — REMOTE VERIFIED
BUILD IDENTITY VERIFIED pour le build nfBUUv3DnytIXS2Pk6SJl servi par le processus dont le cwd est le worktree au commit publié.

## 19. Git Review Index

Branche : fix/next-initial-context-consolidation
Commit : 92544383b0fb8ce94082b91628a1337344e3ed49
https://github.com/mcleland147/sfia-workspace/commit/92544383b0fb8ce94082b91628a1337344e3ed49

Fichier créé, blob a6a0522d9043d6e6aea7ff9410aafdde96dec07a :
projects/sfia-studio-next/web/src/domains/preparation/initial-context-consolidation.ts

Autres créations du même commit :
- web/scripts/dev-initial-context-live.ts
- web/tests/unit/initial-context-consolidation.test.ts
- web/tests/integration/initial-context-consolidation.pg.test.ts

Modifications : qualification initiale, types, service de connaissance (déduplication des points ouverts), projection de continuité, popup, asset, trois libellés, tests d'animation, conception de création, as-built E1, delivery history.

## 20. Bloc pour le dossier de qualification canonique

Ne pas pousser docs/next-integrated-qualification dans ce mandat.

Diagnostic validé : l'étape 2 ne faisait pas de consolidation cognitive. Les synthèses et les points ouverts D4 n'étaient pas produits. Le GET terminait l'étape. Le spinner était un disque. Trois libellés étaient inexacts.

Proposition écartée : copie déterministe des questions et concaténation des acquis.

Arbitrage Morris : consolidation cognitive obligatoire.

Implémenté : appel Nora après création, persistance D4, trajectoire dépendante, états honnêtes, arc visible, libellés corrigés.

Prouvé en DEV : un projet synthétique, Luna medium, synthèses et points ouverts durables, aucune décision, reprise sans second appel. Spinner servi mesuré.

Non prouvé : parcours authentifié, réception RECETTE, reconsolidation d'Intervenio.

Statut des anomalies : ouvertes. Gate restant : revue ChatGPT, puis GO Morris distinct pour RECETTE, puis consolidation d'Intervenio, puis retest N01. N02 reste suspendu.

## 21. Réserves

- Le run LIVE n'a pas créé d'acquis supplémentaire.
- Les surfaces Journal, Travail, Projet et Trajectoire n'ont pas été ouvertes dans le navigateur.
- Les trois libellés n'ont pas été vus en session.
- Le coût monétaire n'est pas calculé.
- Intervenio RECETTE est inchangé et non reconsolidé.
- Aucune promotion, aucune PR, aucun merge.

## 22. Verdict

INITIAL PROJECT CONTEXT CONSOLIDATION — READY FOR REVIEW WITH RESERVES

La preuve cognitive principale existe et a produit un Journal durable exploitable. Les réserves ci-dessus empêchent de présenter le parcours authentifié et la réception RECETTE comme faits. N01 n'est pas clos. N02 n'est pas repris. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

Prochaine capacité : revue ChatGPT du delivery et des sources DEV, puis arbitrage Morris pour une mise à disposition RECETTE distincte.


## 23. Contenus complets des fichiers créés

### projects/sfia-studio-next/web/src/domains/preparation/initial-context-consolidation.ts

```
/**
 * Initial project-context consolidation.
 *
 * Nora re-reads the preparation thread and the knowledge already capitalised,
 * then proposes typed D4 records. Studio validates and persists them through
 * the existing knowledge owner. A successful provider response without a
 * confirmed durable write is not a completed consolidation.
 *
 * No second journal, no keyword subject picker, no HumanDecision.
 */

import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversations,
  documents,
  humanDecisions,
  messages,
} from "@/db/schema";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { extractKnowledgeProposals } from "@/domains/conversation/semantic-qualification";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { maybeCapitalizeFromExchange } from "@/domains/knowledge/service";

export type ContextConsolidationStatus =
  | "pending"
  | "running"
  | "confirmed"
  | "partial"
  | "failed";

export type ContextConsolidationRecord = {
  status: ContextConsolidationStatus;
  coverage: "complete" | "limited" | "none";
  providerMode: "live" | "substituted" | "unavailable";
  reason: string;
  writes: {
    subjects: number;
    summaries: number;
    acquis: number;
    openPoints: number;
    durable: number;
  };
  proposalCount: number;
  messageCount: number;
  omittedMessages: number;
  modelRequested: string | null;
  effortRequested: string | null;
  durationMs: number | null;
  usage: {
    inputTokens: number | null;
    outputTokens: number | null;
    totalTokens: number | null;
  } | null;
  contextBrief: string;
  humanDecisionCreated: false;
};

const THREAD_BUDGET = 24_000;

export function selectPreparationThread(
  rows: Array<{ id: string; role: string; content: string; ordinal: number }>,
): {
  text: string;
  coverage: "complete" | "limited" | "none";
  omitted: number;
  anchorMessageId: string | null;
} {
  const usable = rows.filter((row) => row.role === "user" || row.role === "assistant");
  if (usable.length === 0) {
    return { text: "", coverage: "none", omitted: 0, anchorMessageId: null };
  }
  const rendered = usable.map((row) => ({
    ...row,
    line: `[${row.role} #${row.ordinal}] ${row.content.trim().slice(0, 4000)}`,
  }));
  const total = rendered.reduce((sum, row) => sum + row.line.length + 1, 0);
  const anchorMessageId = [...rendered].reverse().find((row) => row.role === "user")?.id ?? rendered[rendered.length - 1].id;
  if (total <= THREAD_BUDGET) {
    return {
      text: rendered.map((row) => row.line).join("\n"),
      coverage: "complete",
      omitted: 0,
      anchorMessageId,
    };
  }
  const headBudget = Math.floor(THREAD_BUDGET * 0.35);
  const tailBudget = THREAD_BUDGET - headBudget;
  const head: typeof rendered = [];
  const tail: typeof rendered = [];
  let headSize = 0;
  let tailSize = 0;
  for (const row of rendered) {
    if (headSize + row.line.length + 1 > headBudget) break;
    head.push(row);
    headSize += row.line.length + 1;
  }
  for (let i = rendered.length - 1; i >= 0; i -= 1) {
    const row = rendered[i];
    if (head.some((kept) => kept.id === row.id)) break;
    if (tailSize + row.line.length + 1 > tailBudget) break;
    tail.unshift(row);
    tailSize += row.line.length + 1;
  }
  const kept = new Set([...head, ...tail].map((row) => row.id));
  const omitted = rendered.filter((row) => !kept.has(row.id)).length;
  const text = [
    ...head.map((row) => row.line),
    omitted > 0 ? `[couverture limitée : ${omitted} message(s) intermédiaire(s) non repris dans cette analyse]` : "",
    ...tail.map((row) => row.line),
  ]
    .filter(Boolean)
    .join("\n");
  return { text, coverage: "limited", omitted, anchorMessageId };
}

export function consolidationTrajectorySnippet(brief: string | null | undefined): string {
  const text = brief?.trim() ?? "";
  if (text.length < 40) {
    return "Contexte consolidé: indisponible — ne pas présenter la trajectoire comme fondée sur un journal consolidé.";
  }
  return `Contexte consolidé (résultat durable de l'étape 2, à utiliser pour qualifier la trajectoire):\n${text.slice(0, 4000)}`;
}

export function resolveConsolidationStatus(input: {
  providerMode: "live" | "substituted" | "unavailable";
  coverage: "complete" | "limited" | "none";
  proposalCount: number;
  durableWrites: number;
}): { status: Exclude<ContextConsolidationStatus, "pending" | "running">; reason: string } {
  if (input.providerMode === "unavailable") {
    return { status: "failed", reason: "PROVIDER_UNAVAILABLE" };
  }
  if (input.providerMode === "substituted") {
    return { status: "partial", reason: "SUBSTITUTED_PROVIDER" };
  }
  if (input.coverage === "none") {
    return { status: "partial", reason: "NO_PREPARATION_THREAD" };
  }
  if (input.proposalCount === 0) {
    return { status: "partial", reason: "NO_QUALIFIED_PROPOSALS" };
  }
  if (input.durableWrites === 0) {
    return { status: "partial", reason: "NO_DURABLE_WRITES" };
  }
  if (input.coverage === "limited") {
    return { status: "partial", reason: "COVERAGE_LIMITED" };
  }
  return { status: "confirmed", reason: "DURABLE_WRITES_CONFIRMED" };
}

function emptyWrites(): ContextConsolidationRecord["writes"] {
  return { subjects: 0, summaries: 0, acquis: 0, openPoints: 0, durable: 0 };
}

function blankRecord(
  status: ContextConsolidationStatus,
  reason: string,
  coverage: ContextConsolidationRecord["coverage"] = "none",
): ContextConsolidationRecord {
  return {
    status,
    coverage,
    providerMode: status === "failed" ? "unavailable" : "substituted",
    reason,
    writes: emptyWrites(),
    proposalCount: 0,
    messageCount: 0,
    omittedMessages: 0,
    modelRequested: null,
    effortRequested: null,
    durationMs: null,
    usage: null,
    contextBrief: "",
    humanDecisionCreated: false,
  };
}

async function knowledgeBrief(
  pilotId: string,
  projectId: string,
): Promise<string> {
  const knowledge = await listProjectKnowledge(pilotId, projectId);
  const lines: string[] = [];
  for (const subject of knowledge.subjects) {
    const summary = knowledge.summariesBySubjectId[subject.id];
    lines.push(
      `Sujet ${subject.id}${subject.parentSubjectId ? ` (parent ${subject.parentSubjectId})` : ""}: ${subject.title}`,
    );
    if (summary?.summaryMarkdown) {
      lines.push(`Synthèse: ${summary.summaryMarkdown.trim().slice(0, 700)}`);
    }
  }
  for (const acquis of knowledge.acquis) {
    if (acquis.status !== "CURRENT") continue;
    lines.push(
      `Acquis ${acquis.id} [${acquis.kind}] sujet ${acquis.subjectId ?? "aucun"}: ${acquis.statement.trim().slice(0, 320)}`,
    );
  }
  for (const point of knowledge.openPoints) {
    if (point.status !== "OPEN") continue;
    lines.push(
      `Point ouvert ${point.id} sujet ${point.subjectId ?? "aucun"}: ${point.statement.trim().slice(0, 320)}`,
    );
  }
  return lines.join("\n").slice(0, 6000);
}

export async function consolidateInitialProjectContext(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  projectName: string;
  intention: string;
  desiredOutcome: string;
  initialScope: string;
  openQuestions: string[];
  previewSummary: string;
  operationId: string;
}): Promise<ContextConsolidationRecord> {
  const conversation = (
    await db
      .select({ id: conversations.id })
      .from(conversations)
      .where(
        and(
          eq(conversations.preparationId, input.preparationId),
          eq(conversations.ownerPilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  const threadRows = conversation
    ? await db
        .select({
          id: messages.id,
          role: messages.role,
          content: messages.content,
          ordinal: messages.ordinal,
        })
        .from(messages)
        .where(eq(messages.conversationId, conversation.id))
        .orderBy(asc(messages.ordinal))
    : [];
  const thread = selectPreparationThread(threadRows);
  const knowledge = await listProjectKnowledge(input.pilotId, input.projectId);
  const documentRows = await db
    .select({ title: documents.title })
    .from(documents)
    .where(
      and(eq(documents.preparationId, input.preparationId), eq(documents.ownerPilotId, input.pilotId)),
    )
    .limit(12);
  const decisionRows = await db
    .select({ id: humanDecisions.id, statement: humanDecisions.statement, state: humanDecisions.state })
    .from(humanDecisions)
    .where(and(eq(humanDecisions.projectId, input.projectId), eq(humanDecisions.pilotId, input.pilotId)))
    .limit(8);

  const subjectLines = knowledge.subjects.map((subject) => {
    const summary = knowledge.summariesBySubjectId[subject.id];
    return [
      `- ${subject.id} | ${subject.title}`,
      subject.parentSubjectId ? `  parent: ${subject.parentSubjectId}` : null,
      summary?.summaryMarkdown ? `  synthèse actuelle: ${summary.summaryMarkdown.trim().slice(0, 500)}` : "  synthèse actuelle: aucune",
    ]
      .filter(Boolean)
      .join("\n");
  });
  const acquisLines = knowledge.acquis
    .filter((row) => row.status === "CURRENT")
    .map(
      (row) =>
        `- ${row.id} | ${row.kind} | sujet ${row.subjectId ?? "aucun"} | ${row.statement.trim().slice(0, 400)}`,
    );
  const openLines = knowledge.openPoints
    .filter((row) => row.status === "OPEN")
    .map((row) => `- ${row.id} | sujet ${row.subjectId ?? "aucun"} | ${row.statement.trim().slice(0, 400)}`);

  const policy = buildCognitivePolicy(
    `Consolidation du contexte ${input.projectName}`,
    undefined,
    { profileHint: "analyse", effortHint: "medium" },
  );
  const slimPolicy = {
    ...policy,
    toolAllowlist: [] as typeof policy.toolAllowlist,
    budgets: {
      ...policy.budgets,
      maxProviderCalls: Math.min(policy.budgets.maxProviderCalls, 2),
      maxD4ToolCalls: 0,
      maxGitToolCalls: 0,
      maxD4CharsReturned: 0,
    },
  };

  const started = Date.now();
  let reply: Awaited<ReturnType<typeof generateNoraReply>>;
  try {
    reply = await generateNoraReply({
      userText: [
        `Le projet « ${input.projectName} » vient d'être créé.`,
        "Consolide son contexte initial. Relis le fil, l'aperçu et les connaissances déjà capitalisées, puis construis une représentation cohérente.",
        "Émets des intents QUALIFIED d4.record_knowledge, et seulement ceux-là :",
        "- SUBJECT : statement = synthèse rédigée du sujet, distincte du titre. subjectTitle = titre court. subjectId si tu enrichis un sujet existant. parentSubjectId si tu le rattaches à un sujet existant.",
        "- ACQUIS : information établie par les sources, rattachée par subjectId ou subjectTitle. Une déclaration du Pilote reste une hypothèse tant qu'aucune source indépendante ne la vérifie.",
        "- OPEN_POINT : question encore ouverte à la fin de la préparation. Ne rouvre pas une question déjà résolue. resolvesOpenPointId seulement si une source du fil résout un point existant.",
        "Le nombre de sujets n'est pas imposé. N'invente aucune décision humaine et n'ouvre aucun cycle.",
        "N'assemble pas une synthèse en juxtaposant les acquis. Si une information manque, conserve-la comme point ouvert.",
        thread.coverage === "limited"
          ? "La couverture du fil est limitée : les messages signalés comme omis ne font pas partie de ton analyse. Ne présente pas cette consolidation comme complète."
          : "Le fil fourni est celui qui doit être analysé.",
      ].join("\n"),
      contextSnippets: [
        `Identité: ${input.projectName}`,
        `Intention: ${input.intention || "(non précisée)"}`,
        `Résultat envisagé: ${input.desiredOutcome || "(non précisé)"}`,
        `Périmètre initial: ${input.initialScope || "(non précisé)"}`,
        input.previewSummary ? `Aperçu final: ${input.previewSummary.slice(0, 2000)}` : "Aperçu final: (vide)",
        input.openQuestions.length
          ? `Questions présentes dans l'aperçu, à réévaluer et non à recopier mécaniquement:\n- ${input.openQuestions.slice(0, 12).join("\n- ")}`
          : "Questions présentes dans l'aperçu: aucune",
        subjectLines.length ? `Sujets déjà capitalisés:\n${subjectLines.join("\n")}` : "Sujets déjà capitalisés: aucun",
        acquisLines.length ? `Acquis déjà capitalisés:\n${acquisLines.join("\n")}` : "Acquis déjà capitalisés: aucun",
        openLines.length ? `Points ouverts D4 déjà capitalisés:\n${openLines.join("\n")}` : "Points ouverts D4 déjà capitalisés: aucun",
        documentRows.length
          ? `Documents rattachés: ${documentRows.map((row) => row.title).join(" · ")}`
          : "Documents rattachés: aucun",
        decisionRows.length
          ? `Décisions humaines admissibles:\n- ${decisionRows.map((row) => `${row.state}: ${row.statement.trim().slice(0, 240)}`).join("\n- ")}`
          : "Décisions humaines admissibles: aucune. N'en crée pas.",
        thread.text ? `Fil de préparation:\n${thread.text}` : "Fil de préparation: vide",
      ],
      policyOverride: slimPolicy,
    });
  } catch {
    return {
      ...blankRecord("failed", "PROVIDER_UNAVAILABLE", thread.coverage),
      messageCount: threadRows.length,
      omittedMessages: thread.omitted,
      durationMs: Date.now() - started,
    };
  }

  const providerMode =
    reply.mode === "openai-agents-sdk-live" && reply.status === "COMPLETE"
      ? "live"
      : reply.mode === "deterministic-fixture" || reply.mode === "provider-simulated"
        ? "substituted"
        : "unavailable";
  const proposals = providerMode === "live" ? extractKnowledgeProposals(reply.qualification) : [];
  const writes = emptyWrites();
  if (providerMode === "live" && proposals.length > 0 && thread.anchorMessageId) {
    const capitalised = await maybeCapitalizeFromExchange(input.pilotId, input.preparationId, {
      userText: "Consolidation initiale du contexte projet",
      assistantText: (reply.content || "").slice(0, 2000),
      generationId: `consol:${input.operationId}`,
      userMessageId: thread.anchorMessageId,
      proposals,
    });
    if (capitalised.humanDecisionCreated) {
      return {
        ...blankRecord("failed", "HUMAN_DECISION_FORBIDDEN", thread.coverage),
        providerMode,
        proposalCount: proposals.length,
        messageCount: threadRows.length,
        omittedMessages: thread.omitted,
        modelRequested: reply.modelRequested,
        effortRequested: reply.effortRequested,
        durationMs: Date.now() - started,
      };
    }
    for (const row of capitalised.capitalisations) {
      if (row.status !== "AVAILABLE") continue;
      writes.durable += 1;
      if (row.kind === "subject") writes.subjects += 1;
      else if (row.kind === "subject_summary") writes.summaries += 1;
      else if (row.kind === "acquis") writes.acquis += 1;
      else if (row.kind === "open_point") writes.openPoints += 1;
    }
  }

  const decision = resolveConsolidationStatus({
    providerMode,
    coverage: thread.coverage,
    proposalCount: proposals.length,
    durableWrites: writes.durable,
  });
  const brief =
    writes.durable > 0 || knowledge.subjects.length > 0 || knowledge.acquis.length > 0
      ? await knowledgeBrief(input.pilotId, input.projectId)
      : "";
  return {
    status: decision.status,
    coverage: thread.coverage,
    providerMode,
    reason: decision.reason,
    writes,
    proposalCount: proposals.length,
    messageCount: threadRows.length,
    omittedMessages: thread.omitted,
    modelRequested: reply.modelRequested ?? null,
    effortRequested: reply.effortRequested ?? null,
    durationMs: Date.now() - started,
    usage: reply.usage
      ? {
          inputTokens: reply.usage.inputTokens,
          outputTokens: reply.usage.outputTokens,
          totalTokens: reply.usage.totalTokens,
        }
      : null,
    contextBrief: brief,
    humanDecisionCreated: false,
  };
}
```

### projects/sfia-studio-next/web/scripts/dev-initial-context-live.ts

```
/**
 * Bounded DEV live proof for the initial context consolidation.
 * Refuses every database other than the local DEV database.
 * Prints project identifiers and durable results, never credentials or the provider prompt.
 *
 * Run only with SFIA_CONTEXT_CONSOLIDATION_LIVE=1.
 */
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversations, humanDecisions, messages, preparations, pilots } from "@/db/schema";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import {
  ensureInitialQualification,
  processInitialQualification,
} from "@/domains/pilotage/initial-qualification";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { capitalizeAcquis, ensureSubject } from "@/domains/knowledge/service";
import { newId } from "@/lib/ids";

function assertDevTarget(): void {
  if (process.env.SFIA_CONTEXT_CONSOLIDATION_LIVE !== "1") {
    throw new Error("LIVE_FLAG_REQUIRED");
  }
  if (process.env.STUDIO_FORCE_NORA_FIXTURE === "1" || process.env.STUDIO_NORA_SIMULATED_PROVIDER === "1") {
    throw new Error("SUBSTITUTED_PROVIDER_FORBIDDEN");
  }
  if (!process.env.OPENAI_API_KEY) throw new Error("PROVIDER_KEY_ABSENT");
  const raw = process.env.DATABASE_URL;
  if (!raw) throw new Error("DATABASE_URL_ABSENT");
  const url = new URL(raw);
  if (url.hostname !== "127.0.0.1" || url.port !== "5433" || url.pathname !== "/sfia_next_dev") {
    throw new Error(`DATABASE_TARGET_REFUSED ${url.hostname}:${url.port}${url.pathname}`);
  }
  process.env.STUDIO_LANE = "DEV";
}

async function main(): Promise<void> {
  assertDevTarget();
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: "Pilote consolidation live",
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  const preparationId = prep.id;
  const conversation = (
    await db
      .select({ id: conversations.id })
      .from(conversations)
      .where(eq(conversations.preparationId, preparationId))
      .limit(1)
  )[0];
  if (!conversation) throw new Error("CONVERSATION_ABSENT");
  const thread = [
    "Je veux centraliser les interventions de maintenance technique. Nous avons trois sites, Rivage, Belvédère et Aurore-Centre, douze techniciens, et environ deux cents demandes par mois, aujourd'hui reçues par mail et par téléphone.",
    "Je retiens une organisation multisite et un volume déjà significatif. Le canal actuel est dispersé.",
    "Chaque site garde son historique. Le responsable de site voit mal l'avancement, et les techniciens ne signalent pas toujours la clôture. Il n'existe pas de règle commune pour l'urgence et l'impact.",
    "Souhaitez-vous une seule file de demandes pour les trois sites ?",
    "Non. Cette question est tranchée : chaque site conserve sa file. Il ne faut pas la rouvrir. Il reste à définir comment combiner l'urgence et l'impact, qui peut saisir une demande, et quels indicateurs le responsable de site doit voir.",
    "Je retiens des files séparées. La saisie, les indicateurs et la règle d'urgence restent ouverts.",
    "L'objectif est que le responsable suive l'avancement et que le technicien clôture avec un compte rendu. Le premier résultat utile serait le parcours de traitement, de la demande jusqu'à la clôture.",
  ];
  for (let i = 0; i < thread.length; i += 1) {
    await db.insert(messages).values({
      id: newId("msg"),
      conversationId: conversation.id,
      role: i % 2 === 0 ? "user" : "assistant",
      content: thread[i],
      status: "COMPLETE",
      ordinal: i + 1,
    });
  }
  await db
    .update(preparations)
    .set({
      previewName: "Interventions multisites live",
      previewSummary:
        "Centraliser les interventions techniques de trois sites. Les files restent séparées. La règle d'urgence et d'impact, la saisie et les indicateurs restent à préciser.",
      projectionJson: {
        schemaVersion: 1,
        preparationId,
        revision: 1,
        updatedFromTurnKey: "live-thread",
        observedAt: new Date().toISOString(),
        name: {
          value: "Interventions multisites live",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        intention: {
          value: "Centraliser le suivi des interventions techniques multisites.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        desiredOutcome: {
          value: "Un parcours de la demande jusqu'à la clôture, avec un compte rendu.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        initialScope: {
          value: "Trois sites, douze techniciens, demandes par mail et téléphone.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        openQuestions: [
          {
            value: "Comment combiner l'urgence et l'impact ?",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "live" },
            isCurrent: true,
          },
        ],
        assessment: "BASE_SUFFICIENTE",
      },
    })
    .where(eq(preparations.id, preparationId));

  const seeded = await ensureSubject(pilotId, preparationId, "Organisation des sites");
  if (seeded.status !== "AVAILABLE") throw new Error(`SEED_SUBJECT_${seeded.status}`);
  const seededAcquis = await capitalizeAcquis(pilotId, preparationId, {
    statement: "Le service couvre trois sites et douze techniciens.",
    kind: "HYPOTHESIS",
    subjectId: seeded.subjectId,
    provenance: { sourceKind: "message", epistemic: "hypothesized" },
  });
  if (seededAcquis.status !== "AVAILABLE") throw new Error(`SEED_ACQUIS_${seededAcquis.status}`);

  const created = await createProjectCommand({
    pilotId,
    preparationId,
    expectedCreationRevision: prep.creationRevision,
    projectName: "Interventions multisites live",
    previewSummary:
      "Centraliser les interventions techniques de trois sites. Les files restent séparées.",
    idempotencyKey: `live-consol-${preparationId}`,
    expectInitialQualification: true,
  });
  if (created.status !== "CREATED") throw new Error(`CREATE_${created.status}`);

  const before = await listProjectKnowledge(pilotId, created.projectId);
  await ensureInitialQualification({ projectId: created.projectId, preparationId, pilotId });
  const started = Date.now();
  const projection = await processInitialQualification(created.projectId, { pilotId });
  const elapsedMs = Date.now() - started;
  const after = await listProjectKnowledge(pilotId, created.projectId);
  const replayStarted = Date.now();
  const replay = await processInitialQualification(created.projectId, { pilotId });
  const replayMs = Date.now() - replayStarted;
  const decisions = await db
    .select({ id: humanDecisions.id })
    .from(humanDecisions)
    .where(eq(humanDecisions.projectId, created.projectId));

  const report = {
    pilotId,
    preparationId,
    projectId: created.projectId,
    elapsedMs,
    replayMs,
    qualificationStatus: projection?.status ?? null,
    contextConsolidation: projection?.contextConsolidation ?? null,
    replayStatus: replay?.status ?? null,
    operationId: projection?.operationId ?? null,
    before: {
      subjects: before.subjects.map((subject) => ({ id: subject.id, title: subject.title })),
      acquis: before.acquis.filter((row) => row.status === "CURRENT").map((row) => row.statement),
      openPoints: before.openPoints.filter((row) => row.status === "OPEN").map((row) => row.statement),
      summaries: Object.values(before.summariesBySubjectId).filter(Boolean).length,
    },
    after: {
      subjects: after.subjects.map((subject) => ({
        id: subject.id,
        title: subject.title,
        parentSubjectId: subject.parentSubjectId,
        summary: after.summariesBySubjectId[subject.id]?.summaryMarkdown ?? null,
      })),
      acquis: after.acquis
        .filter((row) => row.status === "CURRENT")
        .map((row) => ({ id: row.id, kind: row.kind, subjectId: row.subjectId, statement: row.statement })),
      openPoints: after.openPoints
        .filter((row) => row.status === "OPEN")
        .map((row) => ({ id: row.id, subjectId: row.subjectId, statement: row.statement })),
    },
    humanDecisions: decisions.length,
    forecastSteps: projection?.forecastSteps ?? null,
  };
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (projection?.contextConsolidation !== "confirmed") {
    process.exitCode = 2;
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "LIVE_FAILED";
  process.stderr.write(`${message}\n`);
  process.exit(1);
});
```

### projects/sfia-studio-next/web/tests/unit/initial-context-consolidation.test.ts

```
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  consolidationTrajectorySnippet,
  resolveConsolidationStatus,
  selectPreparationThread,
} from "@/domains/preparation/initial-context-consolidation";
import { preparationAnnouncement } from "@/lib/project-projection-sync";

describe("initial context consolidation", () => {
  it("keeps a nominal preparation thread complete", () => {
    const selected = selectPreparationThread([
      { id: "m1", role: "user", content: "Trois sites et douze techniciens.", ordinal: 1 },
      { id: "m2", role: "assistant", content: "Je retiens l'organisation multisite.", ordinal: 2 },
      { id: "m3", role: "system", content: "interne", ordinal: 3 },
    ]);
    expect(selected.coverage).toBe("complete");
    expect(selected.omitted).toBe(0);
    expect(selected.text).toContain("Trois sites");
    expect(selected.text).not.toContain("interne");
    expect(selected.anchorMessageId).toBe("m1");
  });

  it("marks an oversized thread as limited instead of complete", () => {
    const rows = Array.from({ length: 12 }, (_, index) => ({
      id: `m${index}`,
      role: index % 2 === 0 ? "user" : "assistant",
      content: `message ${index} ${"détail métier ".repeat(300)}`,
      ordinal: index + 1,
    }));
    const selected = selectPreparationThread(rows);
    expect(selected.coverage).toBe("limited");
    expect(selected.omitted).toBeGreaterThan(0);
    expect(selected.text).toContain("couverture limitée");
  });

  it("confirms consolidation only after a live durable write on a complete thread", () => {
    expect(
      resolveConsolidationStatus({
        providerMode: "live",
        coverage: "complete",
        proposalCount: 3,
        durableWrites: 2,
      }).status,
    ).toBe("confirmed");
    expect(
      resolveConsolidationStatus({
        providerMode: "live",
        coverage: "complete",
        proposalCount: 2,
        durableWrites: 0,
      }),
    ).toMatchObject({ status: "partial", reason: "NO_DURABLE_WRITES" });
    expect(
      resolveConsolidationStatus({
        providerMode: "substituted",
        coverage: "complete",
        proposalCount: 4,
        durableWrites: 4,
      }).status,
    ).toBe("partial");
    expect(
      resolveConsolidationStatus({
        providerMode: "live",
        coverage: "limited",
        proposalCount: 2,
        durableWrites: 2,
      }).reason,
    ).toBe("COVERAGE_LIMITED");
    expect(
      resolveConsolidationStatus({
        providerMode: "unavailable",
        coverage: "complete",
        proposalCount: 0,
        durableWrites: 0,
      }).status,
    ).toBe("failed");
  });

  it("makes trajectory context depend on a real consolidation brief", () => {
    expect(consolidationTrajectorySnippet("")).toContain("indisponible");
    expect(consolidationTrajectorySnippet("Sujet organisation multisite et volumétrie déjà consolidée.")).toContain(
      "étape 2",
    );
  });

  it("does not announce preparation complete while consolidation is partial", () => {
    const announced = preparationAnnouncement({
      context: "ready",
      qualificationStatus: "PROPOSED",
      dwellComplete: true,
      projectName: "Atelier",
      contextConsolidation: "partial",
    });
    expect(announced.announceComplete).toBe(false);
    expect(announced.title).toContain("partielle");
  });

  it("uses an asymmetric arc for the spinning indicator", () => {
    const svg = readFileSync(resolve(process.cwd(), "public/figma/sas06/focus-halo.svg"), "utf8");
    const css = readFileSync(resolve(process.cwd(), "src/components/figma/tokens.css"), "utf8");
    expect(svg).not.toContain("<circle");
    const match = /d="M([\d.]+) ([\d.]+) A[\d.]+ [\d.]+ 0 1 1 ([\d.]+) ([\d.]+)"/.exec(svg);
    expect(match).not.toBeNull();
    const startX = Number(match?.[1]);
    const startY = Number(match?.[2]);
    const endX = Number(match?.[3]);
    const endY = Number(match?.[4]);
    const gap = Math.hypot(endX - startX, endY - startY);
    expect(gap).toBeGreaterThan(12);

    const center = { x: 17.5, y: 17.5 };
    const radius = 13.3;
    const start = Math.atan2(startY - center.y, startX - center.x);
    const end = Math.atan2(endY - center.y, endX - center.x);
    let sweep = end - start;
    if (sweep < 0) sweep += Math.PI * 2;
    expect(sweep).toBeGreaterThan(Math.PI);
    expect(sweep).toBeLessThan(Math.PI * 2 - 0.4);

    function mask(rotation: number): string {
      const cells: string[] = [];
      for (let y = 0; y < 35; y += 1) {
        for (let x = 0; x < 35; x += 1) {
          const dx = x + 0.5 - center.x;
          const dy = y + 0.5 - center.y;
          const angle = Math.atan2(dy, dx) - rotation;
          let delta = angle - start;
          while (delta < 0) delta += Math.PI * 2;
          while (delta >= Math.PI * 2) delta -= Math.PI * 2;
          const onArc = delta <= sweep && Math.abs(Math.hypot(dx, dy) - radius) <= 1.8;
          cells.push(onArc ? "1" : "0");
        }
      }
      return cells.join("");
    }

    const still = mask(0);
    const turned = mask(Math.PI / 3);
    let different = 0;
    for (let i = 0; i < still.length; i += 1) if (still[i] !== turned[i]) different += 1;
    expect(different).toBeGreaterThan(40);
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain(".fig-sas-progress-ring-spin[data-terminal=\"1\"]");
  });
});
```

### projects/sfia-studio-next/web/tests/integration/initial-context-consolidation.pg.test.ts

```
/**
 * DETERMINISTIC persistence proof for initial context consolidation.
 * The provider is a test double. This file does not prove Nora's live judgement.
 */
import { beforeAll, describe, expect, it, vi } from "vitest";

const captured = vi.hoisted(() => ({
  snippets: [] as string[][],
  replies: [] as Array<Record<string, unknown>>,
}));

vi.mock("@/domains/conversation/nora-adapter", () => ({
  generateNoraReply: async (input: { userText?: string; contextSnippets?: string[] }) => {
    captured.snippets.push(input.contextSnippets ?? []);
    const text = input.userText ?? "";
    return text.includes("Consolide") ? captured.replies[0] : captured.replies[1];
  },
  mustUseNoraFixture: () => false,
}));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversations, humanDecisions, messages, preparations, pilots } from "@/db/schema";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import {
  ensureInitialQualification,
  processInitialQualification,
} from "@/domains/pilotage/initial-qualification";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { capitalizeAcquis, ensureSubject } from "@/domains/knowledge/service";
import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
import { newId } from "@/lib/ids";

function reply(qualification: ReturnType<typeof asNoraQualification>, content: string) {
  return {
    content,
    status: "COMPLETE",
    generationId: "gen_test",
    mode: "openai-agents-sdk-live",
    modelRequested: "test-double",
    modelApplied: null,
    effortRequested: "medium",
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    qualification,
    usage: null,
    policy: { policyVersion: "test", profile: "analyse", effortRequested: "medium" },
  };
}

describe("PG — initial context consolidation persistence", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    delete process.env.OPENAI_API_KEY;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    process.env.STUDIO_LANE = "DEV";
  });

  it("persists Nora proposals, feeds trajectory, and does not duplicate on replay", async () => {
    const pilotId = newId("pilot");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "Pilote consolidation",
      githubUserId: `gh-${pilotId}`,
    });
    const prep = await openOrCreatePreparation(pilotId);
    const preparationId = prep.id;
    const conversation = (
      await db
        .select({ id: conversations.id })
        .from(conversations)
        .where(eq(conversations.preparationId, preparationId))
        .limit(1)
    )[0];
    expect(conversation?.id).toBeTruthy();
    const thread = [
      "Nous avons trois sites, Rivage, Belvédère et Aurore-Centre, douze techniciens, et environ deux cents demandes par mois.",
      "Je retiens l'organisation multisite.",
      "Faut-il une file commune entre les sites ?",
      "Non. Cette question est tranchée : chaque site conserve sa file. Il reste à définir comment combiner l'urgence et l'impact.",
    ];
    for (let i = 0; i < thread.length; i += 1) {
      await db.insert(messages).values({
        id: newId("msg"),
        conversationId: conversation!.id,
        role: i % 2 === 0 ? "user" : "assistant",
        content: thread[i],
        status: "COMPLETE",
        ordinal: i + 1,
      });
    }
    await db
      .update(preparations)
      .set({
        previewName: "Interventions multisites",
        previewSummary:
          "Centraliser les interventions techniques. Les files restent séparées par site. Les règles d'urgence et d'impact restent ouvertes.",
        projectionJson: {
          schemaVersion: 1,
          preparationId,
          revision: 1,
          updatedFromTurnKey: "turn-test",
          observedAt: new Date().toISOString(),
          name: {
            value: "Interventions multisites",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "m1" },
            isCurrent: true,
          },
          intention: {
            value: "Centraliser le suivi des interventions techniques multisites.",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "m1" },
            isCurrent: true,
          },
          desiredOutcome: {
            value: "Un parcours de la demande jusqu'à la clôture.",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "m4" },
            isCurrent: true,
          },
          initialScope: {
            value: "Trois sites et douze techniciens.",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "m1" },
            isCurrent: true,
          },
          openQuestions: [
            {
              value: "Comment combiner l'urgence et l'impact ?",
              status: "NEEDS_CONFIRMATION",
              source: { kind: "PILOT_TURN", ref: "m4" },
              isCurrent: true,
            },
          ],
          assessment: "BASE_SUFFICIENTE",
        },
      })
      .where(eq(preparations.id, preparationId));

    const seeded = await ensureSubject(pilotId, preparationId, "Organisation des sites");
    expect(seeded.status).toBe("AVAILABLE");
    const seededId = "subjectId" in seeded ? seeded.subjectId : "";
    expect(seededId.startsWith("subj_")).toBe(true);
    const seededAcquis = await capitalizeAcquis(pilotId, preparationId, {
      statement: "Le service couvre trois sites et douze techniciens.",
      kind: "HYPOTHESIS",
      subjectId: seededId,
      provenance: { sourceKind: "message", sourceId: "msg_seed", epistemic: "hypothesized" },
    });
    expect(seededAcquis.status).toBe("AVAILABLE");

    captured.replies = [
      reply(
        asNoraQualification({
          status: "QUALIFIED",
          goal: "consolider le contexte initial",
          replyDraft: "Le contexte peut être organisé.",
          intents: [
            {
              id: "i-org",
              capabilityId: "d4.record_knowledge",
              mode: "REQUEST_EFFECT",
              summary: "Synthèse organisation",
              parameters: {
                knowledgeKind: "SUBJECT",
                subjectId: seededId,
                subjectTitle: "Organisation des sites",
                knowledgeStatement:
                  "L'organisation repose sur trois sites, Rivage, Belvédère et Aurore-Centre, avec douze techniciens et des files de demandes séparées.",
                epistemic: "hypothesized",
              },
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
            {
              id: "i-path",
              capabilityId: "d4.record_knowledge",
              mode: "REQUEST_EFFECT",
              summary: "Parcours",
              parameters: {
                knowledgeKind: "SUBJECT",
                subjectTitle: "Parcours de traitement",
                parentSubjectId: seededId,
                knowledgeStatement:
                  "Le parcours va de la demande jusqu'à la clôture, avec un compte rendu du technicien et une visibilité pour le responsable de site.",
                epistemic: "hypothesized",
              },
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
            {
              id: "i-queue",
              capabilityId: "d4.record_knowledge",
              mode: "REQUEST_EFFECT",
              summary: "Files séparées",
              parameters: {
                knowledgeKind: "ACQUIS",
                subjectTitle: "Organisation des sites",
                knowledgeStatement: "Chaque site conserve sa propre file de demandes.",
                epistemic: "hypothesized",
              },
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
            {
              id: "i-open",
              capabilityId: "d4.record_knowledge",
              mode: "REQUEST_EFFECT",
              summary: "Règle ouverte",
              parameters: {
                knowledgeKind: "OPEN_POINT",
                subjectTitle: "Parcours de traitement",
                knowledgeStatement: "La combinaison de l'urgence et de l'impact reste à définir.",
                epistemic: "hypothesized",
                openPointTitle: "Urgence et impact",
              },
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
          ],
        }),
        "Consolidation structurée.",
      ),
      reply(
        asNoraQualification({
          status: "NEEDS_CLARIFICATION",
          goal: "qualifier la trajectoire",
          clarifications: ["Précise le premier résultat utile."],
          intents: [],
        }),
        "Clarification.",
      ),
    ];

    const created = await createProjectCommand({
      pilotId,
      preparationId,
      expectedCreationRevision: prep.creationRevision,
      projectName: "Interventions multisites",
      previewSummary:
        "Centraliser les interventions techniques. Les files restent séparées par site.",
      idempotencyKey: `consol-${preparationId}`,
      expectInitialQualification: true,
    });
    expect(created.status).toBe("CREATED");
    if (created.status !== "CREATED") return;
    await ensureInitialQualification({
      projectId: created.projectId,
      preparationId,
      pilotId,
    });
    const first = await processInitialQualification(created.projectId, { pilotId });
    expect(first?.contextConsolidation).toBe("confirmed");
    expect(first?.status === "CLARIFICATION" || first?.status === "PROPOSED").toBe(true);

    const knowledge = await listProjectKnowledge(pilotId, created.projectId);
    const titles = knowledge.subjects.map((subject) => subject.title);
    expect(titles).toContain("Organisation des sites");
    expect(titles).toContain("Parcours de traitement");
    const kept = knowledge.subjects.find((subject) => subject.id === seededId);
    expect(kept?.title).toBe("Organisation des sites");
    const child = knowledge.subjects.find((subject) => subject.title === "Parcours de traitement");
    expect(child?.parentSubjectId).toBe(seededId);
    expect(knowledge.summariesBySubjectId[seededId]?.summaryMarkdown).toContain("Rivage");
    expect(knowledge.acquis.some((row) => row.statement.includes("trois sites"))).toBe(true);
    expect(knowledge.acquis.some((row) => row.statement.includes("propre file"))).toBe(true);
    expect(knowledge.acquis.filter((row) => row.statement.includes("trois sites"))).toHaveLength(1);
    expect(
      knowledge.openPoints.some((row) => row.status === "OPEN" && row.statement.includes("urgence")),
    ).toBe(true);
    expect(knowledge.openPoints.some((row) => /file commune/i.test(row.statement))).toBe(false);
    const decisions = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, created.projectId));
    expect(decisions).toHaveLength(0);

    const forecastSnippets = captured.snippets.filter((rows) =>
      rows.some((row) => row.includes("Catalogue cycles") || row.includes("Contexte consolidé")),
    );
    expect(forecastSnippets.some((rows) => rows.some((row) => row.includes("Parcours de traitement")))).toBe(
      true,
    );

    const before = knowledge.subjects.length;
    const second = await processInitialQualification(created.projectId, { pilotId });
    expect(second?.operationId).toBe(first?.operationId);
    const after = await listProjectKnowledge(pilotId, created.projectId);
    expect(after.subjects).toHaveLength(before);
    expect(after.acquis).toHaveLength(knowledge.acquis.length);
    expect(after.openPoints).toHaveLength(knowledge.openPoints.length);
  });
});
```

END OF REVIEW PACK
