# Review Pack Light — livraison RECETTE du Journal

Date : 05/12/2026, 11:32 CET.
Cycle 11, livraison interne RECETTE, sans release.
Verdict : RECETTE DELIVERED WITH RESERVES — READY FOR MORRIS TEST.
N03 reste BLOCKED. N03-02 reste ON HOLD. RECETTE n'est pas reçue.

## Git

HEAD documentaire précédent `f64f216d8b55d58d32937a8bc2ca3380e198bb9e`, parent du code reçu `8381029883d8db4973434b32eb27ca1a71ff5426`.
Delta publié `bcb9365d02b58df22ba9091cb183ff5eb10c8108`.
Message : `fix(next): align document resolution and historical supersession`.
Arbre dépôt `e3172561b1e0797760833d79f843c04eadd6063b`.
Arbre web `cc12b43a5a74d50a9c835ad9039656dffe9ec88e`.
Arbre web/src `c1fc160df79f270c3e3c3fcdc72faa29ba1a2414`.
Remote vérifié.
https://github.com/mcleland147/sfia-workspace/tree/bcb9365d02b58df22ba9091cb183ff5eb10c8108/projects/sfia-studio-next

Le commit `f64f216d` est uniquement documentaire. Le code servi est `bcb9365d`, pas `83810298`.

## Contrôle Equipéo, lecture seule

Résolution, tour `tcmd_0256ab1f-811d-4e01-9d54-8c531d49b9b0`, message `msg_80efab62-84bc-4059-97a1-a4e9b23a019a`, 09:58:53 UTC.

- Relation `krel:acq_1032a85f:acq_539aafad` passée RESOLVED par `sev_7a41c425f2712028b2cff486`.
- Source citée : ce message du Pilote. Qualification FACTUAL.
- `acq_539aafad` est SUPERSEDED. `acq_1032a85f` reste CURRENT. Nouvel acquis `acq_da92ad41` CURRENT.
- Synthèse du sous-sujet en révision 5.
- Point `opn_f7ab9003` RESOLVED. Aucune décision ni contrat créés.

Consolidation, tour `tcmd_b6be924f-9326-4f6d-a3e0-4a4e2e4c2877`, message `msg_6e32b124-f687-415c-97ed-a5684bc48d74`, 10:04:38 UTC.

L'échec est l'intention `preciser-role-validation`. Elle voulait remplacer `acq_6007c1e2`, acquis du 03/12 dont le `project_id` est nul, sur le sujet parent. `capitalizeAcquis` a refusé `SUPERSEDES_FOREIGN_OR_UNKNOWN`. Comme l'épistémique était `established`, le motif persisté a été remplacé par `FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE`. L'acquis n'a pas été écrit : il est toujours CURRENT. Ce n'était pas un refus de promotion FACT réussi. Les quatre autres effets sont AVAILABLE. Aucune décision ni contrat.

## Corrections

`admitConstitutiveResolutionSource` : un identifiant de document retient seulement la révision AVAILABLE au numéro le plus élevé, puis les mêmes contrôles qu'une révision citée. Une tête produite par Nora n'est pas remplacée par une révision plus ancienne. Une provenance inconnue reste refusée. Le résultat admis est l'identifiant de cette révision.

`capitalizeAcquis` : un acquis sans `project_id` peut être remplacé si la préparation est déjà liée au projet. Un autre projet reste refusé. Le motif FACT n'est posé que lorsque l'écriture en hypothèse a réussi.

Aucun nouveau registre. Aucune migration. Equipéo n'a pas été rejoué.

## Tests

17 tests PASS : cycle de vie des relations, dont la tête documentaire dérivée refusée et le remplacement d'un acquis sans projet ; cohérence sémantique ; admission D4/D7.

Non exécutés : navigateur, C4/C5, campagne Procura.

## Runtimes

DEV http://127.0.0.1:3100, PID 49725, build `yXK9mZxCEnv10DppuYQrI`, SHA `bcb9365d`, PG 5433 / `sfia_next_dev`, schéma 031, `0.0.0-dev`, login 200.
Le build reçu `lES-9GAY23NbNuye9uBQm` est conservé localement pour retour.

RECETTE http://127.0.0.1:3200, PID 50055, même build et même SHA, cwd du candidat, PG 5434 / `sfia_next_recette_ml4`, login 200.
Ancien processus 33403 arrêté. Son build `XMT3gYy4lti5CIgYu3bWO` reste dans le worktree `131f4eac`. Dump local pris avant le basculement.

## Procura, après livraison

Projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256` : 2 documents, 8 acquis CURRENT, sous-sujet Règles de validation 3 acquis CURRENT et synthèse révision 1, point `opn_a4880065` OPEN, contrat `tctr_916d77f8` DRAFT v1, 0 relation persistée. Identique au contrôle d'avant bascule.

## Réserves

Le delta n'a pas la réception fonctionnelle de `83810298`. Morris vérifie en RECETTE. Le refus FACT légitime, lorsqu'une hypothèse est vraiment enregistrée, est conservé. N03 n'est pas repris.
