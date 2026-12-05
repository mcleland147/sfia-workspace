# Review pack FULL — admission des effets cognitifs Nora–Studio

Date : 2026-12-05, 05:24 Europe/Paris.
Cycle : 08 Delivery. Profil : Standard. Typologie : RUN — correctif.
Aucune PR, aucun merge, aucune RECETTE, aucun appel fournisseur, aucune reprise de N02.

## Objectif

Une production documentaire interne ne crée plus d'intervention ni de contrat Cursor. Studio n'admet un contrat que si Nora a qualifié une intention D7 applicable. Les champs structurés et l'outil typé fournissent le contenu. Ils ne l'autorisent pas.

## Git

Worktree : /Users/morris/Projects/sfia-wt-next-capability-admission-20261205
Branche : fix/next-capability-effect-admission
Base : origin/main 44130ac2236d207ab3f27d2b3f2ebbb3cc0aa372
HEAD : 005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9
Parent : 42b75ea134ebd2e49cb6c2e5c5cf3adeb5bb1ff6
Parent de 42b75ea1 : 44130ac2
Arbre dépôt : f3b391ae087d5963095e9a440731078b00f68642
Arbre web : fb1906e8360a7e638730ed884afce74835b5c851
Arbre web/src : 8eb4e08f72fe014f469fda471746f216da833542
Distant vérifié : origin/fix/next-capability-effect-admission = 005ae2a5
Lien arbre : https://github.com/mcleland147/sfia-workspace/tree/005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9
Lien web : https://github.com/mcleland147/sfia-workspace/tree/005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9/projects/sfia-studio-next/web

Les checkouts divergents et le worktree d'analyse f2615420 n'ont pas été modifiés. Aucun reset.

## Diagnostic de référence

Commit handoff 64d351d69aef4dc55696f19a46f511ce76941a39, blob d56388583e264ddc7de3691c22e9a6459babb19c.
Tour Procura tcmd_c5e340dd-d051-4466-843f-dda4555e68b0. Document doc_8918b034 conservé. Contrat tctr_916d77f8 et intervention riv_c191552d non supprimés.

## Architecture avant / après

Avant : wantsPrepare était vrai si une intention D7 existait, ou si productionInstruction et acceptanceCriteria étaient tous deux non vides. Le pont refaisait la même assimilation. Un tour D4 avec ces champs créait un DRAFT.

Après : contractPreparationAdmitted n'est vrai que pour d7.prepare_cursor_contract en PREPARE ou REQUEST_EFFECT, ou pour le brouillon correctif déjà porté par cette capacité. Le service et le pont utilisent cette fonction. Les champs et l'outil ne sont lus comme contenu qu'une fois l'intention admise. Un tour documentaire ne recopie plus ces champs dans l'investigation.

Le readiness, le fingerprint, les modes discuss / consult / investigate / unchanged_applicable et l'interdiction de dispatch sans mandat ne sont pas assouplis.

Module ajouté, hors de la liste initiale, parce que la page projet est un composant client : admitted-travail-focus.ts. Il ne décide pas l'admission. Il choisit quel effet déjà admis occupe la visionneuse. L'importer depuis document-act.ts faisait échouer le build en tirant la base dans le navigateur.

```ts
export function admittedTravailFocus(input: {
  contractAdmitted: boolean;
  documentAdmitted: boolean;
  pilotClosedViewer: boolean;
}): "document" | "contract" | "unchanged" {
  if (input.pilotClosedViewer) return "unchanged";
  if (input.documentAdmitted) return "document";
  if (input.contractAdmitted) return "contract";
  return "unchanged";
}
```

Fichier : projects/sfia-studio-next/web/src/domains/conversation/admitted-travail-focus.ts

## Transverse D1–D9

| Domaine | Intention requise | Écart de même nature |
|---|---|---|
| D1 | session et propriété, pas une production Nora | NOT OBSERVED |
| D2 | d2.create_project | NOT OBSERVED. proposedProjectName seul ne crée pas le projet |
| D3 | outils de lecture, sans effet durable | NOT OBSERVED |
| D4 | d4.create_document ou d4.revise_document, plus documentProposal | Corrigé pour ne plus induire D7. La capitalisation d4.record_knowledge reste une intention |
| D5 | d5.pilotage_command | NOT OBSERVED |
| D6 | d6.human_decision | NOT OBSERVED. Le tour documentaire de test ne crée pas de HumanDecision |
| D7 préparation | désormais l'intention applicable | DEMONSTRATED et corrigé |
| D7 publication / merge | intentions dédiées, distinctes du contrat | NOT OBSERVED comme déclencheur par les champs de contrat |
| D8 | qualification propriétaire, pas une acceptation | NOT OBSERVED sur ce chemin. Cinq tests C4/C5 échouent déjà sur l'arbre précédent |
| D9 | intention ou lecture Git bornée | NOT OBSERVED |

Aucun second moteur. Les intentions multiples légitimes restent admises séparément.

## Reproduction

Avant correction, le test QA-02 a persisté le document AVAILABLE et un contrat DRAFT v1, clé rctr_ de la préparation. C'est le défaut Procura.

Après correction, même entrée : document v1, zéro contrat, zéro intervention, zéro tentative, aucune activité nora.contract.prepare.

## Preuves

Commande : vitest run des fichiers cités, base réécrite en mémoire vers sfia_next_e2e sur 127.0.0.1:5433. RECETTE 5434 refusée.

- tests/unit/capability-effect-admission.test.ts : 3 passed
- tests/unit/ml5-c18-cognitive-output.test.ts : 7 passed
- tests/unit/ml5-nora-contract-bridge.test.ts : 8 passed
- tests/integration/capability-effect-admission.pg.test.ts : QA-02, QA-03, QA-04, QA-06, QA-09, QA-10, QA-12 passed
- ml5-c1-restitution-destination, ml5-contract-authority-requalification, studio-realization-analysis-finalization : passed après ajout de l'intention D7 dans les préparations de contrat qui n'en avaient pas
- ml5-c4-triple-restitution et un test ml5-c5-qualification-gate : 5 échecs identiques sur l'arbre 44130ac2, avant ce correctif. Ils concernent une qualification D8 autonome et une réponse d'arrêt, pas l'admission du contrat

ESLint des fichiers touchés : 0 erreur. next build : compilé, types vérifiés, avertissements préexistants. BUILD_ID 1fb1I78fmanHXQwKVuj3n.

Navigateur sur http://127.0.0.1:3100 : portefeuille chargé, 227 projets et 34 préparations, puis le projet Prototype situations fictives, surface Travail, fil historique intact. Aucun message envoyé. Les quatre cas de visionneuse ne sont pas rejoués en LIVE. Le choix document / contrat / fermeture est couvert par le test unitaire du module.

## Runtime DEV

URL : http://127.0.0.1:3100
PID : 9900, PPID 1, cwd du worktree candidat
Build : 1fb1I78fmanHXQwKVuj3n
SHA source : 005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9
Lane : DEV
Base : 127.0.0.1:5433 / sfia_next_dev
Version : 0.0.0-dev
Schéma : 031, tables realization_interventions et technical_contracts présentes, aucune migration
Login de test : déjà actif, conservé
Ancien DEV : PID 6349, build NNu9ZYGtysgWqqdjQd2XP, arrêté après sauvegarde de son environnement. Son arbre .next reste dans le worktree d'analyse.
RECETTE : PID 95894, build IDaNdVguUqQuRuQIiLmOF, port 3200, inchangée.

## Publication

DEV SOURCE PUBLISHED — REMOTE VERIFIED
Branche : fix/next-capability-effect-admission
SHA distant : 005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9
Relecture distante de contractPreparationAdmitted et de wantsPrepare. Consommateur non modifié : listIntegratedEffectIntents exige toujours une intention D4/D5/D6.
Pas de PR. main inchangé. Pas de force push.

## Réserves

LIVE NOT RUN. Le motif privé du modèle n'est toujours pas observable. L'identité du seul appel d'outil compté n'est pas persistée. Les cas navigateur document seul, contrat seul et les deux ensemble ne sont pas rejoués sur un tour. Cinq tests C4/C5 restent rouges sur la baseline. Le contrat et le document historiques de Procura restent en RECETTE.

## Verdict

READY WITH RESERVES — DEV FIX DELIVERED
N02 reste BLOCKED. N03 ON HOLD. NOT ADOPTED.
