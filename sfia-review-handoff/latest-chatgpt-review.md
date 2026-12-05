# Review Pack FULL — isolation des productions documentaires invalides

Date et heure : 2026-12-05 16:48 CET.

## 1. GO Morris

Macro-lot : robustesse de la restitution cognitive et isolation des productions invalides. GO Morris du 05/12/2026. Cycle 8, Delivery, profil CRITICAL, typologie INC / CAPA. STOP avant la réception DEV Morris.

## 2. Qualification SFIA

Repository : mcleland147/sfia-workspace. Périmètre : projects/sfia-studio-next/. Méthode : SEF v0.2 VALIDATED BY MORRIS. Processus : SFIA v2.6. Fallback CKC : method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/02-fifteen-cycles-synthetic-map.md, blob aa574926dc6c597675f9fe9257f2820c2a11ed5e, statut method-candidate, sans autorité d'exécution.

Jalon : R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. V01–V12 DEFERRED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 3. Git Truth Check

Baseline main distante : c767ec60d52e0dedc6943fc278eb8dc25150f9cb. PR #699 MERGED. CI post-merge 47533254370, 5 jobs SUCCESS.

Branche créée depuis origin/main à ce SHA, worktree indépendant /Users/morris/Projects/sfia-wt-next-structured-output-20261205. La branche distante n'existait pas. Upstream initial retiré avant le push pour ne pas viser main. Aucun reset, rebase, force push ni suppression de branche.

Checkout principal /Users/morris/Projects/sfia-workspace non utilisé. RECETTE worktree /Users/morris/Projects/sfia-wt-next-recette-2fcf4c71 non modifié. Worktree des décisions humaines conservé comme rollback DEV.

Candidat :

- SHA : 8e11675115156b5dd0da6c2b31cecf67e18924be
- parent : c767ec60d52e0dedc6943fc278eb8dc25150f9cb
- arbre dépôt : 1a5b1b3ca198d7898005f24e786a0de55ce5a19f
- arbre Next : a0c044fa2867e02224f46e4f2b971b30a892beb8
- arbre web : d93b96ce0896a4c1155f3cf4b0a4c1140e9831be
- arbre web/src : 64637c8ce223f156dddf36e460cd1afd6fc64475
- distant vérifié : 8e11675115156b5dd0da6c2b31cecf67e18924be refs/heads/fix/next-structured-output-isolation
- ancêtre de c767ec60 : oui

URL du candidat : https://github.com/mcleland147/sfia-workspace/tree/8e11675115156b5dd0da6c2b31cecf67e18924be/projects/sfia-studio-next

URL du commit : https://github.com/mcleland147/sfia-workspace/commit/8e11675115156b5dd0da6c2b31cecf67e18924be

URL du diff depuis main : https://github.com/mcleland147/sfia-workspace/compare/c767ec60d52e0dedc6943fc278eb8dc25150f9cb...8e11675115156b5dd0da6c2b31cecf67e18924be

Aucune PR. Aucun merge. Aucun push de main.

## 4. Sources consultées

Diagnostic N04-01 : https://github.com/mcleland147/sfia-workspace/blob/1ffbb9806c18b43b65b4227c3217e2b47e944e52/sfia-review-handoff/latest-chatgpt-review.md

Clôture N03 : cf9d262fd567b3199bfeb95bbb8fe58edd99d9fe. PR #699. Protection transverse déjà dans main.

Code lu sur le worktree au SHA de base, puis modifié : semantic-qualification.ts, nora-adapter.ts, service.ts, nora-contract-bridge.ts (lecture, sélection déjà filtrée), run-nora-cognitive-turn.ts (repli de fence), document-act.ts (strip des fences, non modifié), pilotage-effect-restitution.ts (lecture, non modifié).

Documents produit mis à jour dans le même commit : roadmap, delivery-history, conducteur, contrat technique du Journal, registre ML5, dossier de qualification intégrée.

## 5. Cause et contrat

N04-01, Procura, tour tcmd_1a606cd8, message msg_b7fc7812, réponse msg_e710a409, travail cgw_493e9dde, tentative att_8dea85620f89d501, génération gen_ebc40e74. error_name_stable ModelBehaviorError, error_kind structured_output_invalid_type, zod_issue_path documentProposal.title, validation_rule_hint sdk_redacted:invalid_type. Fournisseur contacté, streaming non livré, qualification UNAVAILABLE, 0 outil, 0 effet. Le budget n'est pas la cause. La valeur du titre n'est pas conservée. Les tests ci-dessous sont des enveloppes synthétiques de la catégorie, pas le payload incident.

Contrat retenu : une proposition structurellement invalide est retirée, sans invention. La qualification restante est conservée si elle est admissible. Les intentions documentaires qui exigeaient cette proposition sont refusées. Les dépendants directs et transitifs sont bloqués par le mécanisme existant. Les invariants de graphe, d'autorité et de conflit de sources restent des rejets d'enveloppe.

## 6. Blast radius

Consommateurs examinés et verdict :

| Consommateur | Verdict |
| --- | --- |
| bindLiveStructuredOutputGuard | Réécrit le JSON avant le parseur SDK si la préparation a changé. En cas de rejet SDK d'une enveloppe localement valide, rend la qualification et attache le refus. Un seul appel du parseur d'origine. |
| validateNoraTurnQualification | Reste l'autorité. Les refus déjà présents ne sont plus écrasés. Le conflit documentSource / documentProposal reste un rejet. |
| documentaryMaterializeIntents, effectIntents, projectStudioEffects | Une intention refusée ne produit plus d'acte CREATE ou REVISE. |
| service.ts consolidation documentaire | Ne reconstruit pas une proposition quand le motif d'isolation est présent. |
| service.ts fence et durableProposal | La fence d'une production refusée est retirée du texte rendu et n'est pas réinjectée. |
| service.ts création / révision | Le chemin propriétaire n'est pas entré si l'acte documentaire est NONE. |
| run-nora-cognitive-turn documentProductionFromReply | Ne prend ni la proposition ni la fence comme production cognitive quand le motif d'isolation est présent. |
| nora-contract-bridge | Déjà exclut les intentions refusées. Non modifié. |
| service.ts sélection d7.prepare_cursor_contract | Utilise maintenant admittedIntentByCapability. Les paramètres d'une intention bloquée ne sont pas lus. |
| D6, connaissance | Les intentions indépendantes restent dans effectIntents et sont exécutées par les propriétaires existants. |
| D8 | Aucun nouveau dossier de preuve propriétaire. Note de qualification seulement. |

## 7. Conception retenue

DocumentProposalSchema reste le contrat canonique : title chaîne non vide, contentMarkdown chaîne non vide bornée, mergeMode optionnel APPEND, CORRECT ou SUPERSEDE. Le schéma fournisseur reste un ZodObject. Aucun ZodEffects ni preprocess.

isolateInvalidDocumentProposal :

- clé absente ou valeur undefined : rien ;
- null : suppression de la clé, motif nul, absence ordinaire ;
- parse réussi : proposition inchangée ;
- documentSource présent : la proposition invalide est laissée en place pour que le conflit ou le rejet d'enveloppe reste visible ;
- sinon : suppression entière, motif DOCUMENT_PROPOSAL_INVALID:chemin:code. Aucune conversion de nombre, objet, tableau ou booléen en titre. Aucun remplacement par replyDraft.

applyDocumentProposalIsolation écrit le motif sur la qualification exécutée (propriété studio documentProposalIsolation, absente du schéma fournisseur) et ajoute intentAdmissionRefusals pour d4.create_document et d4.revise_document en PREPARE ou REQUEST_EFFECT. expandAdmissionDependencyBlocks bloque ensuite les dépendants sans réécrire dependsOn.

## 8. Mécanismes réutilisés

detach du titre de préparation et de preparationAssessment. intentAdmissionRefusals. expandAdmissionDependencyBlocks. refusedIntentIds. documentaryMaterializeIntents. effectIntents. stripContractualDocumentFences. Les propriétaires D4, D5, D6 et D7 ne sont pas contournés.

## 9. Fichiers

Créés :

- projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts
- projects/sfia-studio-next/web/tests/integration/structured-output-isolation.pg.test.ts

Modifiés :

- web/src/domains/conversation/semantic-qualification.ts
- web/src/domains/conversation/nora-adapter.ts
- web/src/domains/conversation/service.ts
- web/src/domains/conversation/run-nora-cognitive-turn.ts
- governance/roadmap.md
- construction/delivery-history.md
- architecture-technique/conducteur-cognitif-et-production-nora.md
- architecture-technique/parcours-projet/contrat-technique-journal.md
- validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
- validation-qualite/qualification-integree/dossier-qualification-integree.md

Diff : 12 fichiers, +930 / −27. git diff --check : propre.

## 10. Contenu des créations

Les deux fichiers de test sont reproduits à la fin de ce pack. Ils sont aussi le contenu publié du commit.

## 11. Sections modifiées

semantic-qualification.ts : isolateInvalidDocumentProposal, prepareLiveStructuredOutput étendu, inspectLiveStructuredOutput porte le motif, fusion des refus existants, applyDocumentProposalIsolation, documentProposalIsolationReason, admittedIntentByCapability.

nora-adapter.ts : le garde-fou réécrit aussi une proposition retirée ou un null ; la récupération locale attache le refus ; le chemin de succès live appelle applyDocumentProposalIsolation et émet d3.nora.document_proposal_isolated avec zod_issue_path, validation_rule_hint et refuse_code, sans valeur brute. composeTechnicalBoundaryReply accepte la cause schema.

service.ts : ne consolide pas et retire la fence si le motif est présent ; ne pousse pas un refus documentaire comme échec de gouvernance ; documentSave NOT_EXECUTED / DOCUMENT_PROPOSAL_INVALID et une phrase explicite au Pilote ; la sélection D7 admise ignore l'intention bloquée.

run-nora-cognitive-turn.ts : documentProductionFromReply retourne la production antérieure, ou rien, si le motif d'isolation est présent.

## 12. Tests et preuves

Commande unitaire, 05/12/2026 : vitest tests/unit/structured-output-isolation.test.ts, ml5-structured-output-failure.test.ts, semantic-qualification.test.ts. 50 tests PASS.

Régression et intégration : structured-output-isolation.pg.test.ts, human-decision-formalization unit et PG, ml5-documentary-autonomy unit et PG, ml5-documentary-prepare, ml5-documentary-production-boundary. 31 tests PASS.

Le test PostgreSQL a écrit dans sfia_next_e2e via vitest-pg-target, port 5433. Il refuse 5434 et RECETTE. OBS du tour : document_act_qualification kind NONE, d4_attempted false, capitalisation_written 2, conversational_authority SUCCESS, turn_status COMPLETE.

tsc --noEmit : exit 2, 39 erreurs, toutes dans d'anciens tests, aucune dans src/. next build a contrôlé les types du produit et a réussi. next lint --quiet : 0 erreur. Le build de production affiche des avertissements de lint préexistants. git diff --check : propre.

## 13. Matrice

| Cas | Résultat |
| --- | --- |
| A01 proposition valide | Inchangée à travers le SDK. Aucun motif. |
| A02 titre accessoire de mauvais type | Réponse conservée, proposition absente, motif title, aucun refus d'intention. |
| A03 nombre, objet, tableau, booléen, null de titre | Détachés. Pas de titre inventé. |
| A04 contenu non chaîne | Détaché. Le corps n'est pas recopié. Création refusée. |
| A05 mergeMode append | Pas converti en APPEND. Proposition retirée. |
| A06 proposition chaîne, nombre ou tableau | Motif shape. |
| A07 omission et null | Aucun motif, aucun refus artificiel. |
| B01 B02 B03 | create, revise, prepare refusés. Acte documentaire NONE. |
| B04 B05 | publication et git bloqués par dépendance. |
| B06 B07 | connaissance et décision restent admissibles. |
| B08 | l'instruction lue est celle de l'intention D7 non bloquée. |
| B09 | fence présente, acte NONE, motif conservé. |
| C01 JSON invalide | Rejet. Pas de récupération. |
| C02 identifiants dupliqués | Rejet d'enveloppe après détachement. |
| C03 conflit de source | Proposition invalide non retirée. Conflit d'une proposition valide toujours DOCUMENT_SOURCE_AND_PROPOSAL_CONFLICT. |
| C04 opération de pilotage sur une création | Rejet d'autorité. Pas de récupération. |
| C05 | La cause schema ne dit pas « Limite technique de génération atteinte ». |
| Frontière SDK | Le parseur d'origine n'est appelé qu'une fois. La récupération locale attache le refus. |

## 14. Preuve intégrée de non-mutation

Projet fictif créé dans sfia_next_e2e. Qualification issue du garde-fou dont le parseur d'origine lève le message SDK redacted. La réponse contient la trajectoire et une fence « Titre reconstruit interdit ». Intentions : création documentaire, publication qui en dépend, sujet de connaissance indépendant, RECORD_DECISION indépendant.

Observé : listDocuments vide, table documents vide, révisions vides, technical_contracts vide, production_json du travail cognitif sans le titre interdit, message assistant sans ce titre et avec la phrase de refus. Sujet « Périmètre du premier incrément » présent. Une human_decision présente. documentSave status NOT_EXECUTED, reason DOCUMENT_PROPOSAL_INVALID.

Ce n'est pas le tour LIVE tcmd_1a606cd8.

## 15. Propagation des refus

Le motif suit la qualification jusqu'au service. Les intentions documentaires reçoivent DOCUMENT_PROPOSAL_INVALID:chemin:code:intentId. expandAdmissionDependencyBlocks ajoute ADMISSION_DEPENDENCY_BLOCKED pour les dépendants. Le service ne transforme pas le refus documentaire en « opération de gouvernance absente ». Les dépendants non documentaires conservent le refus de dépendance existant.

## 16. Fallbacks

Exclus quand le motif est présent : consolidation depuis conductor.production, réinjection de fence, extraction de fence comme production cognitive, titre « Document » de repli. Les mêmes chemins restent actifs pour une proposition valide ou une absence ordinaire.

## 17. Restitution

Réponse cognitive conservée. Si une intention documentaire a été refusée, le texte ajoute : « La production documentaire n'a pas été retenue : sa forme n'était pas recevable. Aucun document n'a été créé ou révisé. » documentSave n'est pas AVAILABLE. Une anomalie accessoire, sans intention documentaire, ne produit pas cette phrase. Une enveloppe non récupérable utilise la cause schema, pas la phrase de plafond, lorsque la catégorie est PROVIDER_SCHEMA_OR_OUTPUT. Le plafond réel de tours n'est pas modifié.

## 18. Observabilité

Événement d3.nora.document_proposal_isolated sur le chemin live réussi. Méta allowlistée : zod_issue_path, validation_rule_hint (le motif stable), refuse_code DOCUMENT_PROPOSAL_INVALID, qualification_status RECOVERED ou ISOLATED. Pas de JSON fournisseur, pas de valeur invalide, pas de stack.

## 19. Non-régression

D4 : les tests d'autonomie, de préparation et de frontière de production passent. L'intégration d'autonomie passe. D5 : pas de changement de cycle ni de graphe. D6 : 9 tests unitaires et 3 intégrations passent. D7 : la sélection mixte est couverte par B08 ; le pont existant filtre déjà les refus. D9 : l'intention git dépendante est bloquée dans B05 et aucun contrat n'est écrit dans l'intégration.

## 20. Manifeste DEV

- repository : mcleland147/sfia-workspace
- branche : fix/next-structured-output-isolation
- base : c767ec60d52e0dedc6943fc278eb8dc25150f9cb
- candidat : 8e11675115156b5dd0da6c2b31cecf67e18924be
- build : pTGE2Kd7fLAfb6s8PkrhO
- PID : 52992
- URL : http://127.0.0.1:3100
- version technique : 0.0.0-dev
- version produit : NOT AVAILABLE
- version candidate : NOT AVAILABLE
- release : N/A
- schéma : 031, aucune migration
- données : PostgreSQL 127.0.0.1:5433 / sfia_next_dev. Connexion observée du PID 52992 vers 5433. Aucune connexion de ce PID vers 5434.
- documents : /Users/morris/.config/sfia-studio-next/dev/documents, 0 fichier. Le répertoire RECETTE n'est pas utilisé.
- login DEV : HTTP 200
- capacités vérifiées : build de production, démarrage, login, isolation de port et de base
- preuves : tests de la section 12, build Next 15.5.29
- rollback : worktree /Users/morris/Projects/sfia-wt-next-human-decision-20261205, build cMsPvf6QUyfPzQ27z1VFz, ancien PID 9134 arrêté. Son arbre .next est intact.
- réception DEV : NON DÉCLARÉE

IMPLEMENTED. COVERAGE VERIFIED. DETERMINISTIC PROVEN pour les enveloppes synthétiques et l'intégration PostgreSQL. BEHAVIOR PROVEN : non, le parcours LIVE N04 n'a pas été rejoué.

## 21. Préservation RECETTE

PID 19349 toujours à l'écoute sur 127.0.0.1:3200. cwd inchangé : sfia-wt-next-recette-2fcf4c71. Build 0okhoVe3MrL9ZDTdYWAYr. Login HTTP 200. Aucune écriture. Procura, dossiers, décisions, cycle cyc_1bd6d05a et l'historique UNKNOWN ne sont pas touchés. Aucune donnée RECETTE copiée vers DEV.

## 22. Publication Git

Commit 8e116751, auteur mcleland147, message fix(next): isolate invalid documentary productions in structured output. Push ordinaire de la branche autorisée. HEAD distant égal au HEAD local. Filiation parent c767ec60. Le processus DEV a pour cwd le worktree de ce commit, git status propre. .next n'est pas versionné.

## 23. Réserves

N04-01 n'est pas rejoué. Le payload exact reste inconnu. RECETTE sert encore 2fcf4c71 : l'incident s'y reproduirait tant que ce correctif n'y est pas livré. La propriété documentProposalIsolation n'est pas dans le schéma Zod ; un reparse ultérieur la retire, alors que les intentAdmissionRefusals documentaires restent. Les 39 erreurs tsc de tests anciens restent. Les avertissements de lint préexistants restent. Cookies partagés entre 3100 et 3200 sur 127.0.0.1. Main local divergent non touché. C4/C5, modèle appliqué UNVERIFIED, délégation et Git LIVE, FinOps, couverture D7 non exhaustive : réserves antérieures. Pas de refonte D7.

## 24. Dette et sortie

Dette bornée : le motif accessoire hors intention documentaire vit sur la qualification du tour et dans l'OBS du chemin live, pas dans une nouvelle table. Sortie : la réception DEV Morris, puis un gate distinct pour RECETTE. Aucune PR automatique.

## 25. Fake / Real

Applicable. Frontières : SDK, fournisseur, qualification, admission, D4/D5/D6/D7/D9, PostgreSQL. Entrée : incident observé en lecture seule. Preuves de ce cycle : synthétiques, garde-fou SDK, PostgreSQL de test, build DEV. Aucun nouvel appel LIVE. Aucune dépense fournisseur de test. Le gate REAL Morris n'est pas autorisé par ce mandat.

## 26. Garde-fous

Pas de second moteur de qualification. Pas de relaxation du schéma fournisseur. Pas d'invention documentaire. Pas de contournement des propriétaires. Motif conservé jusqu'au service. Pas de reconstruction par fence ou consolidation. Protections D6 inchangées dans leur contrat. Budgets et modèle inchangés. Pas de retry fournisseur. Pas de migration. RECETTE non écrite. Pas de PR, pas de merge, pas de push main, pas de release.

## 27. Verdict

STRUCTURED OUTPUT ISOLATION — IMPLEMENTED — TARGETED COVERAGE VERIFIED — DOCUMENTARY EFFECT INTEGRITY VERIFIED — DEV DELIVERED — FULL SOURCE PUBLISHED — READY FOR CHATGPT REVIEW AND MORRIS DEV TEST — WITH RESERVES.

N04 n'est pas déclaré corrigé sur le parcours LIVE. N01 ACCEPTED WITH MINOR RESERVES. N02 ACCEPTED WITH RESERVES. N03 ACCEPTED WITH RESERVES. N04-01 BLOCKED PENDING RECEPTION. N04-02 EXERCÉ — NON QUALIFIÉ. N04-03 NOT RUN. N04-04 NOT RUN. STOP avant réception DEV Morris.

## 28. Instruction pour la revue

Lire le commit 8e116751 en entier, en particulier l'isolation, le garde-fou, la persistance du motif, l'admission, le graphe, les consommateurs D4, les replis et la sélection D7. Lire ce handoff en entier. Distinguer les enveloppes synthétiques de la reprise réelle de N04-01. Pas de mandat RECETTE, de PR ni de merge automatique.

## Annexe — tests créés

Les fichiers suivent, tels que publiés.

### tests/unit/structured-output-isolation.test.ts

```ts
/**
 * Isolation of an invalid documentary production.
 * Synthetic envelopes only — not the N04-01 provider payload.
 * The guard under test is bindLiveStructuredOutputGuard.
 */
import { describe, expect, it } from "vitest";
import { Agent, run, setTracingDisabled } from "@openai/agents";
import {
  bindLiveStructuredOutputGuard,
  composeTechnicalBoundaryReply,
  SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
} from "@/domains/conversation/nora-adapter";
import {
  admittedIntentByCapability,
  applyDocumentProposalIsolation,
  documentaryMaterializeIntents,
  documentProposalIsolationReason,
  effectIntents,
  NoraTurnQualificationLiveOutputSchema,
  projectStudioEffects,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
  type NoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";

setTracingDisabled(true);

const REPLY = "La trajectoire tient en trois étapes : cadrer, construire, vérifier.";

function envelope(extra: Record<string, unknown> = {}) {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED",
    goal: "Trajectoire jusqu'au MVP",
    replyDraft: REPLY,
    cognitiveWorkRelation: "MATERIAL_CHANGE",
    workDisposition: "COMPLETE",
    investigationSufficiency: "SUFFICIENT",
    ...extra,
  };
}

function intent(
  id: string,
  capabilityId: string,
  extra: Record<string, unknown> = {},
) {
  return {
    id,
    capabilityId,
    mode: "REQUEST_EFFECT",
    summary: id,
    parameters: {},
    constraints: [],
    dependsOn: [],
    sourceEvidence: [],
    ...extra,
  };
}

function modelReturning(text: string) {
  return {
    async getResponse() {
      return {
        usage: {
          requests: 1,
          inputTokens: 20,
          outputTokens: 20,
          totalTokens: 40,
          inputTokensDetails: [],
          outputTokensDetails: [],
        },
        output: [
          {
            type: "message",
            role: "assistant",
            status: "completed",
            content: [{ type: "output_text", text }],
          },
        ],
      };
    },
    async *getStreamedResponse() {
      yield* [];
    },
  };
}

async function runSdk(raw: unknown) {
  const text = typeof raw === "string" ? raw : JSON.stringify(raw);
  const agent = new Agent({
    name: "Nora",
    instructions: "Réponds par l'objet de qualification.",
    model: modelReturning(text) as never,
    outputType: NoraTurnQualificationLiveOutputSchema,
    tools: [],
  });
  const capture = bindLiveStructuredOutputGuard(agent);
  try {
    const result = await run(agent, "message pilote", { maxTurns: 2 });
    return { ok: true as const, result, capture, error: null };
  } catch (error) {
    return { ok: false as const, result: null, capture, error };
  }
}

function recoverFromRejection(raw: unknown) {
  const text = JSON.stringify(raw);
  const agent = {
    processFinalOutput(_output: string): unknown {
      throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
    },
  };
  const capture = bindLiveStructuredOutputGuard(agent);
  try {
    const value = agent.processFinalOutput(text) as NoraTurnQualification;
    return { ok: true as const, value, capture, error: null };
  } catch (error) {
    return { ok: false as const, value: null, capture, error };
  }
}

function isolate(raw: unknown) {
  const recovered = recoverFromRejection(raw);
  expect(recovered.ok, recovered.error instanceof Error ? recovered.error.message : "guard").toBe(
    true,
  );
  if (!recovered.ok || !recovered.value) throw new Error("expected recovery");
  return recovered;
}

describe("structured output documentary isolation", () => {
  it("A01 keeps a valid proposal unchanged through the SDK guard", async () => {
    const proposal = {
      title: "Trajectoire MVP",
      contentMarkdown: "Étapes, dépendances et résultats attendus.",
      mergeMode: "SUPERSEDE" as const,
    };
    const outcome = await runSdk(envelope({ documentProposal: proposal }));
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.documentProposalDetachReason).toBeNull();
    expect(outcome.capture.recoveredLocallyValid).toBe(false);
    const output = outcome.result?.finalOutput as {
      documentProposal?: typeof proposal;
      replyDraft?: string;
    };
    expect(output.documentProposal).toEqual(proposal);
    expect(output.replyDraft).toBe(REPLY);
  });

  it("A02 keeps the cognitive reply when an accessory title has the wrong type", async () => {
    const outcome = await runSdk(
      envelope({ documentProposal: { title: 12, contentMarkdown: "Corps non retenu." } }),
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.documentProposalDetachReason).toMatch(
      /^DOCUMENT_PROPOSAL_INVALID:title:/,
    );
    expect(outcome.capture.path).toBe("title");
    const output = outcome.result?.finalOutput as NoraTurnQualification;
    expect(output.replyDraft).toBe(REPLY);
    expect(output.documentProposal).toBeUndefined();
    const isolated = applyDocumentProposalIsolation(
      output,
      outcome.capture.documentProposalDetachReason,
    );
    expect(isolated.intentAdmissionRefusals ?? []).toEqual([]);
    expect(documentProposalIsolationReason(isolated)).toMatch(/^DOCUMENT_PROPOSAL_INVALID:title:/);
    expect(JSON.stringify(isolated)).not.toContain("Corps non retenu");
  });

  it("A03 detaches every invalid title shape and does not invent a title", () => {
    for (const title of [12, { text: "x" }, ["x"], true, null]) {
      const recovered = isolate(
        envelope({ documentProposal: { title, contentMarkdown: "Corps." } }),
      );
      expect(recovered.capture.documentProposalDetachReason).toMatch(
        /^DOCUMENT_PROPOSAL_INVALID:title:/,
      );
      expect(recovered.value?.documentProposal).toBeUndefined();
      expect(recovered.value?.replyDraft).toBe(REPLY);
    }
  });

  it("A04 refuses an invalid documentary body without rebuilding it", () => {
    const recovered = isolate(
      envelope({
        documentProposal: { title: "Titre", contentMarkdown: { body: "secret" } },
        intents: [intent("create", "d4.create_document")],
      }),
    );
    expect(recovered.capture.documentProposalDetachReason).toMatch(
      /^DOCUMENT_PROPOSAL_INVALID:contentMarkdown:/,
    );
    expect(recovered.value?.documentProposal).toBeUndefined();
    expect(JSON.stringify(recovered.value)).not.toContain("secret");
    expect(documentaryMaterializeIntents(recovered.value!)).toEqual([]);
  });

  it("A05 does not coerce an invalid merge mode", () => {
    const recovered = isolate(
      envelope({
        documentProposal: {
          title: "Titre",
          contentMarkdown: "Corps admissible.",
          mergeMode: "append",
        },
      }),
    );
    expect(recovered.capture.documentProposalDetachReason).toMatch(
      /^DOCUMENT_PROPOSAL_INVALID:mergeMode:/,
    );
    expect(recovered.value?.documentProposal).toBeUndefined();
  });

  it("A06 detaches a proposal that is not an object", () => {
    for (const documentProposal of ["pas un objet", 4, ["titre"]]) {
      const recovered = isolate(envelope({ documentProposal }));
      expect(recovered.capture.documentProposalDetachReason).toMatch(
        /^DOCUMENT_PROPOSAL_INVALID:shape:/,
      );
      expect(recovered.value?.documentProposal).toBeUndefined();
      expect(recovered.value?.replyDraft).toBe(REPLY);
    }
  });

  it("A07 treats null and omission as ordinary absence", () => {
    const absent = isolate(envelope());
    expect(absent.capture.documentProposalDetachReason).toBeNull();
    expect(absent.value?.intentAdmissionRefusals ?? []).toEqual([]);
    const nulled = isolate(envelope({ documentProposal: null }));
    expect(nulled.capture.documentProposalDetachReason).toBeNull();
    expect(nulled.value?.documentProposal).toBeUndefined();
    expect(nulled.value?.replyDraft).toBe(REPLY);
    expect(documentaryMaterializeIntents(nulled.value!)).toEqual([]);
  });

  it("B01 B02 B03 refuse create, revise and prepare without a usable proposal", () => {
    const cases = [
      ["create", "d4.create_document", "REQUEST_EFFECT"],
      ["revise", "d4.revise_document", "REQUEST_EFFECT"],
      ["prepare", "d4.create_document", "PREPARE"],
    ] as const;
    for (const [id, capabilityId, mode] of cases) {
      const recovered = isolate(
        envelope({
          documentProposal: { title: false, contentMarkdown: "Corps." },
          intents: [intent(id, capabilityId, { mode })],
        }),
      );
      expect(recovered.value?.intentAdmissionRefusals?.map((row) => row.intentId)).toContain(id);
      expect(documentaryMaterializeIntents(recovered.value!)).toEqual([]);
      expect(projectStudioEffects(recovered.value!).documentAct.kind).toBe("NONE");
    }
  });

  it("B04 B05 block a direct dependent and a transitive dependent", () => {
    const recovered = isolate(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [
          intent("create", "d4.create_document"),
          intent("publish", "d7.prepare_publication", { dependsOn: ["create"] }),
          intent("git", "d9.git_integration", { dependsOn: ["publish"] }),
        ],
      }),
    );
    const reasons = new Map(
      (recovered.value?.intentAdmissionRefusals ?? []).map((row) => [row.intentId, row.reason]),
    );
    expect(reasons.get("create")).toMatch(/^DOCUMENT_PROPOSAL_INVALID:/);
    expect(reasons.get("publish")).toMatch(/^ADMISSION_DEPENDENCY_BLOCKED:publish:depends_on:create/);
    expect(reasons.get("git")).toMatch(/^ADMISSION_DEPENDENCY_BLOCKED:git:depends_on:publish/);
    expect(effectIntents(recovered.value!).map((item) => item.id)).toEqual([]);
  });

  it("B06 B07 keep an independent knowledge record and an independent decision", () => {
    const recovered = isolate(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [
          intent("create", "d4.create_document"),
          intent("know", "d4.record_knowledge", {
            parameters: {
              knowledgeKind: "SUBJECT",
              knowledgeStatement: "Le périmètre du MVP reste à confirmer avec le pilote.",
              subjectTitle: "Périmètre",
              epistemic: "hypothesized",
            },
          }),
          intent("decide", "d6.human_decision", {
            parameters: {
              pilotageOperation: "RECORD_DECISION",
              statement: "Le pilote confirme le périmètre du premier incrément.",
            },
          }),
        ],
      }),
    );
    expect(effectIntents(recovered.value!).map((item) => item.id).sort()).toEqual([
      "decide",
      "know",
    ]);
  });

  it("B08 does not read the parameters of a blocked contract intent", () => {
    const recovered = isolate(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [
          intent("create", "d4.create_document"),
          intent("blocked", "d7.prepare_cursor_contract", {
            mode: "PREPARE",
            dependsOn: ["create"],
            parameters: { productionInstruction: "Instruction de l'intention bloquée." },
          }),
          intent("admitted", "d7.prepare_cursor_contract", {
            mode: "PREPARE",
            parameters: { productionInstruction: "Instruction de l'intention admise." },
          }),
        ],
      }),
    );
    const selected = admittedIntentByCapability(recovered.value!, "d7.prepare_cursor_contract");
    expect(selected?.id).toBe("admitted");
    expect(selected?.parameters.productionInstruction).toBe("Instruction de l'intention admise.");
  });

  it("B09 does not resurrect a refused proposal from the reply fence", () => {
    const recovered = isolate(
      envelope({
        replyDraft: `${REPLY}\n\n\`\`\`sfia-document\n# Titre reconstruit interdit\n\nCorps.\n\`\`\``,
        documentProposal: { title: { bad: true }, contentMarkdown: "Corps." },
        intents: [intent("create", "d4.create_document")],
      }),
    );
    expect(recovered.value?.documentProposal).toBeUndefined();
    expect(projectStudioEffects(recovered.value!).documentAct.kind).toBe("NONE");
    expect(documentProposalIsolationReason(recovered.value!)).toMatch(
      /^DOCUMENT_PROPOSAL_INVALID:/,
    );
  });

  it("C01 C02 C04 keep structural failures as whole-envelope rejections", () => {
    const agent = {
      processFinalOutput(_output: string): unknown {
        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
      },
    };
    const capture = bindLiveStructuredOutputGuard(agent);
    expect(() => agent.processFinalOutput("{")).toThrow(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
    expect(capture.jsonValid).toBe(false);

    const duplicate = recoverFromRejection(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [intent("same", "d4.create_document"), intent("same", "d4.record_knowledge")],
      }),
    );
    expect(duplicate.ok).toBe(false);
    expect(duplicate.capture.recoveredLocallyValid).toBe(false);

    const authority = recoverFromRejection(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [
          intent("create", "d4.create_document", {
            parameters: { pilotageOperation: "RECORD_DECISION" },
          }),
        ],
      }),
    );
    expect(authority.ok).toBe(false);
    expect(authority.capture.recoveredLocallyValid).toBe(false);
  });

  it("C03 does not hide a document source and proposal conflict", () => {
    const raw = envelope({
      documentSource: { kind: "PRIOR_ASSISTANT_MESSAGE", assistantMessageId: "msg_prior" },
      documentProposal: { title: 1, contentMarkdown: "Corps concurrent." },
    });
    const recovered = recoverFromRejection(raw);
    expect(recovered.ok).toBe(false);
    expect(recovered.capture.documentProposalDetachReason).toBeNull();
    expect(recovered.capture.locallyValid).toBe(false);
    const direct = validateNoraTurnQualification({
      ...envelope(),
      documentSource: { kind: "PRIOR_ASSISTANT_MESSAGE", assistantMessageId: "msg_prior" },
      documentProposal: {
        title: "Titre concurrent",
        contentMarkdown: "Corps concurrent.",
      },
    });
    expect(direct.ok).toBe(false);
    if (!direct.ok) expect(direct.reason).toBe("DOCUMENT_SOURCE_AND_PROPOSAL_CONFLICT");
  });

  it("C05 names an unrecoverable structured output without calling it a generation ceiling", () => {
    const boundary = composeTechnicalBoundaryReply([], [], "schema");
    expect(boundary.content).toContain("sortie structurée");
    expect(boundary.content).not.toMatch(/Limite technique de génération atteinte/i);
    expect(boundary.qualification.status).toBe("UNAVAILABLE");
  });

  it("does not call the provider again when the SDK rejects a locally valid output", () => {
    let calls = 0;
    const agent = {
      processFinalOutput(_output: string): unknown {
        calls += 1;
        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
      },
    };
    bindLiveStructuredOutputGuard(agent);
    const value = agent.processFinalOutput(
      JSON.stringify(
        envelope({ documentProposal: { title: 9, contentMarkdown: "Corps." } }),
      ),
    ) as NoraTurnQualification;
    expect(calls).toBe(1);
    expect(value.replyDraft).toBe(REPLY);
    expect(value.documentProposal).toBeUndefined();
  });
});
```

### tests/integration/structured-output-isolation.pg.test.ts

```ts
/**
 * Integrated proof: an invalid documentary production does not mutate D4,
 * while an independent knowledge record and an independent decision do.
 * Synthetic qualification. Not the N04-01 payload. Database: sfia_next_e2e only.
 */
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  cognitiveWorks,
  documentRevisions,
  documents,
  humanDecisions,
  knowledgeSubjects,
  preparations,
  technicalContracts,
} from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import {
  bindLiveStructuredOutputGuard,
  SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
} from "@/domains/conversation/nora-adapter";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import {
  applyDocumentProposalIsolation,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import { listDocuments } from "@/domains/document/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

const REPLY = "La trajectoire tient en trois étapes : cadrer, construire, vérifier.";
const FORBIDDEN = "Titre reconstruit interdit";

function syntheticEnvelope() {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED",
    goal: "Trajectoire jusqu'au MVP",
    replyDraft: `${REPLY}\n\n\`\`\`sfia-document\n# ${FORBIDDEN}\n\nCorps qui ne doit pas être conservé.\n\`\`\``,
    cognitiveWorkRelation: "MATERIAL_CHANGE",
    workDisposition: "COMPLETE",
    investigationSufficiency: "SUFFICIENT",
    documentProposal: { title: { bad: true }, contentMarkdown: "Corps qui ne doit pas être conservé." },
    intents: [
      {
        id: "create",
        capabilityId: "d4.create_document",
        mode: "REQUEST_EFFECT",
        summary: "Créer le document de trajectoire",
        parameters: {},
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
      {
        id: "publish",
        capabilityId: "d7.prepare_publication",
        mode: "REQUEST_EFFECT",
        summary: "Publier le document refusé",
        parameters: { publicationPath: "docs/trajectoire.md" },
        constraints: [],
        dependsOn: ["create"],
        sourceEvidence: [],
      },
      {
        id: "know",
        capabilityId: "d4.record_knowledge",
        mode: "REQUEST_EFFECT",
        summary: "Retenir le périmètre",
        parameters: {
          knowledgeKind: "SUBJECT",
          knowledgeStatement: "Le périmètre du premier incrément reste à confirmer avec le pilote.",
          subjectTitle: "Périmètre du premier incrément",
          epistemic: "hypothesized",
        },
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
      {
        id: "decide",
        capabilityId: "d6.human_decision",
        mode: "REQUEST_EFFECT",
        summary: "Décision de périmètre",
        parameters: {
          pilotageOperation: "RECORD_DECISION",
          statement: "Le pilote confirme que le premier incrément exclut le catalogue.",
          objectRef: "perimetre-premier-increment",
        },
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
    ],
  };
}

function qualificationFromGuard() {
  const agent = {
    processFinalOutput(_output: string): unknown {
      throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
    },
  };
  const capture = bindLiveStructuredOutputGuard(agent);
  const returned = agent.processFinalOutput(JSON.stringify(syntheticEnvelope()));
  const validated = validateNoraTurnQualification(returned);
  if (!validated.ok) throw new Error(validated.reason);
  const qualification = applyDocumentProposalIsolation(
    validated.value,
    capture.documentProposalDetachReason,
  );
  expect(capture.sdkRedacted).toBe(true);
  expect(capture.recoveredLocallyValid).toBe(true);
  expect(qualification.documentProposal).toBeUndefined();
  return qualification;
}

describe("structured output isolation (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing isolation tests outside sfia_next_e2e");
    }
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE");
    }
    process.env.STUDIO_LANE = "DEV";
    delete process.env.OPENAI_API_KEY;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_E2E;
  });

  it("does not write a document and still executes the independent effects", async () => {
    const qualification = qualificationFromGuard();
    const pilotId = newId("pilot");
    const { pilots } = await import("@/db/schema");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "Pilote isolation",
      githubUserId: `gh-${pilotId}`,
    });
    const prep = await openOrCreatePreparation(pilotId);
    const name = `Isolation ${newId("nm").slice(-6)}`;
    await updatePreview(pilotId, prep.id, name, "Projet fictif d'isolation");
    const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
    const created = await createProjectCommand({
      pilotId,
      preparationId: prep.id,
      expectedCreationRevision: row.creationRevision,
      projectName: name,
      previewSummary: "Projet fictif d'isolation",
      idempotencyKey: newId("idem"),
    });
    if (created.status !== "CREATED" || !("projectId" in created)) {
      throw new Error(created.status);
    }

    const turn = await postUserMessageAndNora(pilotId, prep.id, "Propose une trajectoire jusqu'au MVP.", {
      clientTurnKey: newId("ctk"),
      generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
        const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
        return {
          content: qualification.replyDraft,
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
          qualification,
        };
      },
    });

    expect(turn.documentSave?.status).toBe("NOT_EXECUTED");
    expect(turn.documentSave?.reason).toBe("DOCUMENT_PROPOSAL_INVALID");
    expect(await listDocuments(pilotId, prep.id)).toEqual([]);
    const storedDocs = await db
      .select({ id: documents.id })
      .from(documents)
      .where(eq(documents.preparationId, prep.id));
    expect(storedDocs).toEqual([]);
    const revisions = await db
      .select({ id: documentRevisions.id })
      .from(documentRevisions)
      .innerJoin(documents, eq(documents.id, documentRevisions.documentId))
      .where(eq(documents.preparationId, prep.id));
    expect(revisions).toEqual([]);
    const contracts = await db
      .select({ id: technicalContracts.id })
      .from(technicalContracts)
      .where(eq(technicalContracts.projectId, created.projectId));
    expect(contracts).toEqual([]);

    const subjects = await db
      .select({ title: knowledgeSubjects.title })
      .from(knowledgeSubjects)
      .where(eq(knowledgeSubjects.projectId, created.projectId));
    expect(subjects.map((row) => row.title)).toContain("Périmètre du premier incrément");
    const decisions = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, created.projectId));
    expect(decisions).toHaveLength(1);

    const messages = await listMessages(pilotId, prep.id);
    const assistant = messages.filter((message) => message.role === "assistant").map((message) => message.content).join("\n");
    expect(assistant).toContain(REPLY);
    expect(assistant).toContain("n'a pas été retenue");
    expect(assistant).not.toContain(FORBIDDEN);

    const works = await db
      .select({ productionJson: cognitiveWorks.productionJson })
      .from(cognitiveWorks)
      .where(eq(cognitiveWorks.preparationId, prep.id));
    expect(works.map((work) => work.productionJson).join("\n")).not.toContain(FORBIDDEN);
  });
});
```
