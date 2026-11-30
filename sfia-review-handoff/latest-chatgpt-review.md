# C5 — Qualification opérationnelle LIVE/REAL

Date : 2026-11-30 16:53 CET
Cycle : 8 — Delivery projet, continuation
Profil : Critical
Typologie : INC / Qualification
SEF : D3
Environnement : DEV
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## 1. Décision Morris du 30 novembre 2026

Morris accepte explicitement le risque de périmètre des credentials GitHub actuellement utilisés par Cursor. La configuration existante est conservée. Aucun token fine-grained, aucune modification de permission, aucune protection de branche supplémentaire et aucun nouveau confinement ne sont demandés. Chantiers360 reste un bac à sable sacrifiable. Cette acceptation n'est pas un mandat d'intervention sur un autre dépôt.

Réserve tracée :

GITHUB CREDENTIAL SCOPE RISK ACCEPTED BY MORRIS — BOUNDED C5 QUALIFICATION.

Cette réserve n'est pas redemandée.

## 2. Git Truth

Dépôt : mcleland147/sfia-workspace
Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
Branche : sfia/next-ml5-integrated-delivery-20261123
HEAD : e7fb0c3c2d9bc56a91f29fc7d8fc9feeca3a897f
Tree : 617677770aacdb610a05dd1cb1b4867bf3799c11
origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
Branche documentaire : docs/next-openai-studio-convergence-20261126
HEAD documentaire : e5dbdca36f89b42e51c13647076af041dd817df2
Handoff précédent : 69d96cb68cc057eaaea5b687c63f162b27f6858f
Blob précédent : ce63d198faf752feff607998d0122f9810c29c30

État local : aligné sur la branche distante. Aucune modification suivie. Aucun index. Aucune PR produit. Les répertoires temporaires historiques restent non suivis. Aucune divergence matérielle.

DIFF N/A — aucun fichier source créé ou modifié. Le code produit reste gelé à e7fb0c3c.

## 3. Sources lues

Depuis origin/main :

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md, blob 3315bbae4757ad42255d16cba47d9e32be2a7842
- prompts/templates/sfia-cycle-execution-template.md, blob f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1
- method/sfia-fast-track/core/sfia-rules-and-guardrails.md, blob 675de2df07602d8f88d51ee03ddddd4ca4ebd2ea
- method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md, blob 673545f945e0ba1e9e57647c0c316bbc46c1a402

Gouvernance au HEAD produit :

- governance/environnements-recette-et-promotions.md, blob 14b61f0d1265cf85fcca09b028dd09bd8c71597f
- governance/product-versioning.md, blob 8bc93e0fafac0f981c446e978a37f5f93d183875
- governance/SEF.md, governance/roadmap.md, governance/product-naming-conventions.md

Branche documentaire e5dbdca3 :

- construction/convergence-realisation-gouvernee-et-resultats.md, blob c40619ea3eb037abb5ce6bdd8cafce8e28a093be, §5.10 à §5.16
- construction/suivi-realisation-gouvernee-et-resultats-ml5.md, blob 7bf9389babed67932cac9931a6896511bcc79bb4, §7.8

Handoff précédent relu : blob ce63d198. Les cinq raccordements R01 à R05 restent acceptés et ne sont pas rouverts.

Propriétaires techniques relus à e7fb0c3c : cursor-authority.ts, cursor-attempt-service.ts, cursor-sdk-adapter.ts, cursor-live-supervisor.ts, triple-restitution.ts. Parcours utilisés pour la préparation : création de projet, rattachement de dépôt, lecture de référence Git, pont de contrat, qualification READY serveur, résolution de workspace et préparation de tentative.

## 4. ENV-01

DEV : http://127.0.0.1:3100, PID 83629, build PESqKaGr0D4duvByAOLJC, source e7fb0c3c, PostgreSQL 5433. GET /login : 200. Mode effectif du processus : Cursor SCRIPTED, GitHub SCRIPTED, lane DEV. CURSOR_API_KEY absente.

RECETTE : http://127.0.0.1:3200, PID 68594, build jPuqiNPLoh9eKUdBF_ttz, source 61976b98, PostgreSQL 5434. GET /login : 200. Inchangée.

Schéma 031 inchangé. SDK 1.4.2 inchangé. Version 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 5. Bac à sable

Dépôt : mcleland147/chantiers360
Repository ID : 1275908888
Visibilité : PUBLIC
Clone : /private/tmp/sfia-c5-chantiers360-qualification
Remote : https://github.com/mcleland147/chantiers360.git
HEAD local avant et après préparation : 8c398c494dd918272aab5b2653777c6c21d2e76e
Branche locale : qualification/c5-holding
HEAD distant de main : 8c398c494dd918272aab5b2653777c6c21d2e76e
État : propre. Aucun fichier publié. Le répertoire de travail gouverné est vide et n'est pas suivi par Git.

Identité Cursor observée dans le magasin SDK : m.cleland@live.fr. La clé n'est pas affichée. CURSOR_API_KEY reste absente. Le compte GitHub local est mcleland147. L'application Studio DEV n'autorise que mcleland147/chantiers360. Ces deux périmètres ne se confondent pas. Le périmètre plus large des credentials de l'agent reste la réserve acceptée.

## 6. Projet, contrat et tentative

Préparés par les services du produit, dans la base DEV, sans injection du contrat, de la décision humaine, de la tentative ou d'une restitution.

Pilote : Pilot A (DEV), pilot_b8d7e5a2-8075-4050-ab97-3969b29235d9
Projet : Qualification Cursor — Chantiers360
Identifiant projet : proj_31db2993-dbff-47fb-9f8e-0dc02ac64035
Préparation : prep_874d21b6-ffb7-4913-b587-5151306bcd63
Dépôt rattaché : mcleland147/chantiers360, arepo_60b78cda-7450-47fd-accd-3525c2e53a62
Référence lue : main, 8c398c494dd918272aab5b2653777c6c21d2e76e

Contrat : tctr_a2196875-7488-49d6-afb3-479224197300
Clé : rctr_cgw_f6016c5a-f67a-4e5d-8468-e276a97642b6
Version : 1
Statut : READY
Empreinte : ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0
Référence de qualification : e5543f404e7b38b3222764829c997d50e66bcefe5354c8d31aff62cf76d31774

Périmètre Git figé : mcleland147/chantiers360, effet mutate, opérations create_branch, commit et push. Branche de travail non imposée. Chemins de la note, du compte rendu et du manifeste non imposés. Base observée portée par baseRef. baseSha reste nul, selon le fonctionnement actuel du contrat.

Mission : produire et publier une courte note technique Markdown de qualification de réalisation gouvernée. Contenu synthétique, sans secret, sans donnée métier et sans chemin personnel.

Tentative unique : efx_33074063-69f2-4a12-bbbe-f31074948a46
Statut : PREPARED
Décision humaine : absente
Mode figé : LIVE
Modèle figé : composer-2.5
Workspace racine : /private/tmp/sfia-c5-chantiers360-qualification
Workspace gouverné : /private/tmp/sfia-c5-chantiers360-qualification/27550354a2f5ad3d/806f952b48d182ac/default
Identité figée : m.cleland@live.fr

Le gel de la tentative contient le dépôt, le projet, le contrat, l'empreinte, le workspace et l'identité. Aucune seconde tentative n'existe.

## 7. Configuration effective

Processus DEV actuellement servi : Cursor SCRIPTED, GitHub SCRIPTED, lane DEV, gate fermé, SDK non armé. Ce processus ne peut pas engager la tentative LIVE.

Configuration prévue après GO REAL, pour ce seul processus DEV :

- lane DEV
- Nora SCRIPTED
- Cursor LIVE
- GitHub REAL
- dépôt mcleland147/chantiers360
- projet, contrat et tentative ci-dessus
- workspace ci-dessus
- identité m.cleland@live.fr
- SFIA_C5_QUALIFICATION_SDK armé seulement après le GO
- CURSOR_API_KEY absente
- une seule tentative

Durée maximale proposée : 15 minutes. C'est une borne d'observation opérationnelle. Le SDK ne fournit pas cette limite.

Coût : aucun prix n'est configuré et aucun plafond financier n'est inventé. L'usage observable sera relevé seulement si le fournisseur le restitue après l'exécution.

Gate actuel : fermé sur le processus servi. La tentative est préparée et gelée. Le SDK n'est pas armé. Aucun Agent.create et aucun Agent.send n'ont été appelés.

## 8. Ce qui n'a pas été fait

Le GO REAL pour cette tentative exacte n'est pas encore donné. Le Oui du Pilote n'a pas été fabriqué et n'a pas été enregistré. Aucune exécution, aucune supervision, aucune publication Git et aucune restitution n'ont eu lieu. Le bac à sable distant est inchangé. RECETTE est inchangée.

## 9. Preuves et réserves

Entrée : 78 tests déterministes réussis au cycle précédent, cinq raccordements construits, aucune preuve SDK LIVE. Aucune nouvelle campagne de tests n'a été lancée.

Réserves conservées : idempotence en cas d'accusé perdu, annulation réelle, reprise après crash, confinement général et qualification globale ML5. Le périmètre des credentials est accepté pour cette qualification bornée. Il ne qualifie aucun autre dépôt.

La préparation READY utilise la qualification serveur du produit. Elle ne remplace pas l'inspection ni le Oui du Pilote.

## 10. Review Handoff

Décision : required
Mode : publish-in-cycle
Push : oui, L3 borné
Source : .tmp-sfia-review/chatgpt-review.md
Branche : sfia/review-handoff
Fichier : sfia-review-handoff/latest-chatgpt-review.md
Commit distant avant : 69d96cb68cc057eaaea5b687c63f162b27f6858f
Le commit et le blob produits par cette publication sont vérifiés dans le rapport Cursor après le push. Ce fichier ne peut pas contenir son propre SHA avant d'être commité.

## 11. Verdict

C5 — READY FOR BOUNDED REAL GO

C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
LOT 1 NOT ACCEPTED.
LOT 2 IN PROGRESS.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
NOT ADOPTED.

STOP avant lot 3.

Prochaine décision : GO REAL pour la tentative efx_33074063-69f2-4a12-bbbe-f31074948a46. Ce GO ne remplace pas le Oui du Pilote dans Studio.
