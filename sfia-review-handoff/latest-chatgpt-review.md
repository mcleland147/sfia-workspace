# Review Pack — finalisation de la restructuration documentaire

- Date : 2026-12-02 07:46 CET
- Repository : mcleland147/sfia-workspace
- Worktree : /Users/morris/Projects/sfia-wt-next-docs-20261202
- Branche locale : docs/next-documentary-consolidation-20261202
- HEAD : d265611b19508401df2f53b9808bb6dc04ba4c82
- Passe précédente revue : sfia/review-handoff 87f4dc9be3dedfa52f23ab566b5300039c9f6584
- Blob de ce handoff précédent : fa6b86ca0fd6574fcbfcb01f2d834eb1fae95742
- Parent : 235dec992538bdf523ef2fff4936fce4de7f77a2
- Ce pack couvre uniquement la finalisation. Les 98 MOVE, 122 HOLD G2, 68 diffs et 1 148 destinations de la passe précédente restent ceux du handoff 87f4dc9b.

## GO Morris consommé

GO FINALISATION RESTRUCTURATION — mise à jour mécanique des références de gouvernance, 2026-12-02.
Autorisé : URL Markdown dans governance/roadmap.md et governance/decisions/** ; 35 MOVE différés ; 15 documents UX parents ; références documentaires des chemins déjà autorisés ; régularisation bornée des réserves R1, R2, R3 ; publication L3 du Review Handoff.
Non autorisé : texte de décision, dates, statuts, ancres, SHA Git historiques, SEF, cki, web, code, tests, CI, environnements, commit projet, push projet, étape 3.

## Qualification

R5 Construction. Macro-lot : consolidation et harmonisation du référentiel documentaire. Étape 2, finalisation. Cycle 8. Profil Standard. Typologie DOC. SEF v0.2. SFIA v2.6. ENV-01 N/A, blob 14b61f0d1265cf85fcca09b028dd09bd8c71597f. Versioning N/A, blob 8bc93e0fafac0f981c446e978a37f5f93d183875. NO RELEASE. STABLE NOT AVAILABLE. Fake/Real N/A.

## Git Truth

Entrée, vérifiée avant mutation :
- pwd -P et toplevel : /Users/morris/Projects/sfia-wt-next-docs-20261202
- origin : https://github.com/mcleland147/sfia-workspace.git
- branche : docs/next-documentary-consolidation-20261202, non publiée
- HEAD : d265611b19508401df2f53b9808bb6dc04ba4c82
- index : vide
- porcelain : 470 lignes, héritées de la passe précédente
- shallow : true, 35 frontières dans .git/shallow
- arbre web : d962f889d8c24a5df30264f94345d75241edc832, porcelain web : 0
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- origin/sfia/next-ml5-integrated-delivery-20261123 : d265611b19508401df2f53b9808bb6dc04ba4c82
- origin/docs/next-openai-studio-convergence-20261126 : d885b97e17f40b3aef63f3e93af4c7aac608de43
- origin/sfia/review-handoff : 87f4dc9be3dedfa52f23ab566b5300039c9f6584
- merge-base produit/documentaire : code 1
- 0f1d37c3 ancêtre du produit : code 0 ; ancêtre du documentaire : code 1
- grafts : fichier vide ; git replace -l : 0
- manifeste : a0dbaf2034feebcb3431779a63ca5b6edd590e5cf000ee33a4e142a3dacecd8f

Sortie :
- HEAD inchangé : d265611b19508401df2f53b9808bb6dc04ba4c82
- index vide
- branche locale toujours non publiée
- aucun commit projet
- porcelain : D=270, M=25, ??=291
- suppressions D : 270 = 98 MOVE produit + 122 G2 + 35 MOVE + 15 UX
- non suivis sous projects/sfia-studio-next : 290 = 270 destinations + 20 compléments
- arbre web : d962f889d8c24a5df30264f94345d75241edc832
- porcelain web : 0

## Sources

- Manifeste v1.1, SHA-256 a0dbaf2034feebcb3431779a63ca5b6edd590e5cf000ee33a4e142a3dacecd8f, empreinte canonique daf600f716d17f0c61ca13ce9396c66ae342d94c391c93830d20660af48654f9, FNV-1a 157d93cb
- Document de conception, blob source 9134e1f702eaff209d1609889764f0966ea17241, chemin local construction/chantiers-actifs/consolidation-harmonisation-referentiel-documentaire.md
- Template f4fdb488, routing 3315bbae, SEF ef85ba1e, ENV-01 14b61f0d, versioning 8bc93e0f
- Handoff 87f4dc9b, section MOVE differes, 35 chemins

## Cinquante déplacements

Tous les 50 étaient READY : destination absente, aucune collision, aucun consommateur dans web/, .github, scripts, method, prompts ou cki. Le GO lève le blocage des liens de gouvernance. Aucun HOLD résiduel sur ces 50.

| Source | Destination | Population |
| --- | --- | --- |
| construction/as-built-ensemble-06-journal-documents-20261120.md | construction/as-built/as-built-ensemble-06-journal-documents-20261120.md | MOVE différé |
| construction/convergence-fonctionnelle/as-built-qualification-semantique-mobilisation-gouvernee-20261112.md | construction/as-built/convergence-fonctionnelle/as-built-qualification-semantique-mobilisation-gouvernee-20261112.md | MOVE différé |
| construction/convergence-fonctionnelle/cadrage-correctif-continuite-pilote-nora-documents.md | conception-fonctionnelle/nora/cadrage-correctif-continuite-pilote-nora-documents.md | MOVE différé |
| construction/convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md | validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md | MOVE différé |
| construction/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md | validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md | MOVE différé |
| construction/convergence-fonctionnelle/conception-qualification-semantique-mobilisation-gouvernee.md | conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md | MOVE différé |
| construction/convergence-fonctionnelle/contrat-convergence-fonctionnelle-integree.md | conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md | MOVE différé |
| construction/convergence-fonctionnelle/contrat-technique-qualification-semantique-mobilisation-gouvernee.md | architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md | MOVE différé |
| construction/convergence-fonctionnelle/design-correctif-verite-effets-continuite.md | architecture-technique/nora/design-correctif-verite-effets-continuite.md | MOVE différé |
| construction/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md | validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md | MOVE différé |
| construction/convergence-fonctionnelle/qualification-cp2.md | validation-qualite/qualification-integree/convergence-fonctionnelle/qualification-cp2.md | MOVE différé |
| construction/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md | construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md | MOVE différé |
| construction/convergence-ux-ui-globale/registre-central-revues.md | validation-qualite/revues/convergence-ux-ui-globale/registre-central-revues.md | MOVE différé |
| construction/ensemble-06-recette-manifest-20261120.md | exploitation/manifestes/ensemble-06-recette-manifest-20261120.md | MOVE différé |
| construction/ml1-entree-et-continuite/inventaire-r2.csv | construction/historique-livraisons/ml1-entree-et-continuite/inventaire-r2.csv | MOVE différé |
| construction/ml1-entree-et-continuite/matrice-tracabilite.md | construction/historique-livraisons/ml1-entree-et-continuite/matrice-tracabilite.md | MOVE différé |
| construction/ml1-entree-et-continuite/qualification.md | construction/historique-livraisons/ml1-entree-et-continuite/qualification.md | MOVE différé |
| construction/ml1-entree-et-continuite/revue-coherence-technique.md | construction/historique-livraisons/ml1-entree-et-continuite/revue-coherence-technique.md | MOVE différé |
| construction/ml1-entree-et-continuite/specification-technique.md | construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md | MOVE différé |
| construction/ml2-production-et-capitalisation-nora/matrice-tracabilite.md | construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md | MOVE différé |
| construction/ml2-production-et-capitalisation-nora/specification-technique.md | construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md | MOVE différé |
| construction/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md | construction/historique-livraisons/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md | MOVE différé |
| construction/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md | construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md | MOVE différé |
| construction/ml4-integration-git/brief-ux-figma.md | construction/historique-livraisons/ml4-integration-git/brief-ux-figma.md | MOVE différé |
| construction/ml4-integration-git/contrat-acceptation.md | construction/historique-livraisons/ml4-integration-git/contrat-acceptation.md | MOVE différé |
| construction/ml4-integration-git/matrice-acceptation.md | construction/historique-livraisons/ml4-integration-git/matrice-acceptation.md | MOVE différé |
| construction/ml4-integration-git/qualification-impact-ml4-ml5.md | construction/historique-livraisons/ml4-integration-git/qualification-impact-ml4-ml5.md | MOVE différé |
| construction/ml4-integration-git/recette-ml4-r01-r14-anomalies.md | construction/historique-livraisons/ml4-integration-git/recette-ml4-r01-r14-anomalies.md | MOVE différé |
| construction/ml4-integration-git/revue-preparation-ml4.md | construction/historique-livraisons/ml4-integration-git/revue-preparation-ml4.md | MOVE différé |
| construction/ml4-integration-git/specification-technique.md | construction/historique-livraisons/ml4-integration-git/specification-technique.md | MOVE différé |
| construction/reconciliation-produit/README.md | construction/historique-livraisons/reconciliation-produit/README.md | MOVE différé |
| construction/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md | construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md | MOVE différé |
| validation-qualite/ensemble-06-recette-utilisateur-20261120.md | validation-qualite/recettes/ensemble-06-recette-utilisateur-20261120.md | MOVE différé |
| validation-qualite/ensemble-07-recette-utilisateur-20261121.md | validation-qualite/recettes/ensemble-07-recette-utilisateur-20261121.md | MOVE différé |
| validation-qualite/journal-v4-recette-utilisateur-20261119.md | validation-qualite/recettes/journal-v4-recette-utilisateur-20261119.md | MOVE différé |
| construction/convergence-ux-parcours-pilote-nora/as-built-g4-chat-first-reprise-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/as-built-g4-chat-first-reprise-2026-11-08.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/as-built-g4-construction-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/as-built-g4-construction-2026-11-08.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/as-built-g4-correctifs-b1-b4-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/as-built-g4-correctifs-b1-b4-2026-11-08.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/as-built-g4-figma-ux-transposition-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/as-built-g4-figma-ux-transposition-2026-11-08.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/env01-recette-manifest-g4-29535d07-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/env01-recette-manifest-g4-29535d07-2026-11-08.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/incident-postmerge-pilotage-ci-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/incident-postmerge-pilotage-ci-2026-11-08.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/l3-handoff-g4-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/l3-handoff-g4-2026-11-08.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/pr-readiness-g4-29535d07-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/pr-readiness-g4-29535d07-2026-11-08.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/qualification.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/revue-gates-g2-g3.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/revue-gates-g2-g3.md | UX parent |
| construction/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md | UX parent |

Exécution : 50/50 déplacés par git mv, puis index vidé par git restore --staged. HEAD inchangé.

## Bilan structurel cumulé

- MOVE structurels : 98 produit + 17 imports directs à la destination MOVE, déjà faits ; 35 ajoutés. 150/150 destinations MOVE occupées.
- HOLD déplacés : 122 G2 déjà faits ; 15 UX parents ajoutés. 137.
- HOLD conservés : 143. Ensemble 08 : 46. Evidence : 78. Qualification ML2 OpenAI : 19.
- Compléments : 20/20 présents. Variantes : 25/25 blobs accessibles par git cat-file.
- Actifs hors web : 522. Aucune perte, aucune collision de destination.
- Changements de chemin par rapport aux chemins source du manifeste : 98 + 17 + 122 + 35 + 15 = 287.

Répartition réelle hors web :
- 245 construction
- 158 validation-qualite
- 28 ux-ui
- 22 governance
- 21 conception-fonctionnelle
- 18 cki
- 14 architecture-technique
- 8 exploitation
- 6 cadrage
- 1 CHANGELOG.md
- 1 README.md
- total 522

## Mapping final des 522 actifs

blob_final est git hash-object du fichier présent. IDENTICAL signifie que les octets sont ceux du blob source du manifeste. Les corps inchangés ne sont pas recopiés : la ref produit d265611b ou documentaire d885b97e et le blob source les reconstruisent. Les fichiers REWRITTEN ont leur diff dans ce pack s'ils ont changé pendant cette passe, ou dans le handoff 87f4dc9b s'ils n'ont changé que pendant la passe précédente.

| Source | Chemin final | Blob source | Blob final | État |
| --- | --- | --- | --- | --- |
| CHANGELOG.md | CHANGELOG.md | 493308afe6c71d8e4fa68d6eb057bbbd4d294f93 | 493308afe6c71d8e4fa68d6eb057bbbd4d294f93 | IDENTICAL |
| README.md | README.md | bf238678d1f2173fb67ab6c6239f8472d7361cea | bf238678d1f2173fb67ab6c6239f8472d7361cea | IDENTICAL |
| architecture-technique/allocation-cognitive-recherche-web-et-finops.md | architecture-technique/allocation-cognitive-recherche-web-et-finops.md | 6835e9e3f501644669831965edcec6663a53fb6c | 74af30d2cf86cc3d5425285c74f5b715bdf785b4 | REWRITTEN |
| architecture-technique/cadrage-r4.md | architecture-technique/cadrage-r4.md | 4d54ced7f3ea5be4b81b138ea4d0fe4993335c22 | 981113d6f5600968f110a5b35794017839029660 | REWRITTEN |
| architecture-technique/conducteur-cognitif-et-production-nora.md | architecture-technique/conducteur-cognitif-et-production-nora.md | 2e35b2cc451e85fa029e24e0d7f160f55f98712b | 364384cb49f627006bdc14d880f0506ee2a738ab | REWRITTEN |
| architecture-technique/contrat-observabilite-transverse.md | architecture-technique/contrat-observabilite-transverse.md | ee4f56624282ad0d8eddf97342aeb83a9efee207 | 57a0ffb28b130e666a6cfe6ce4dec1600c2d4b80 | REWRITTEN |
| architecture-technique/e1-continuite-cognitive-as-built.md | architecture-technique/e1-continuite-cognitive-as-built.md | 9abfcb36c068b90b5fa4c00a44d9d12b0c0dc175 | 9abfcb36c068b90b5fa4c00a44d9d12b0c0dc175 | IDENTICAL |
| architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md | architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md | c9db527e6a71b85acfbccc1d1e07eeffa465a667 | c9db527e6a71b85acfbccc1d1e07eeffa465a667 | IDENTICAL |
| cadrage/conduite-intentions-continuite-cognitive-nora-studio.md | cadrage/conduite-intentions-continuite-cognitive-nora-studio.md | caba62b74bf45b068b18f96b3bd7798e021b7102 | caba62b74bf45b068b18f96b3bd7798e021b7102 | IDENTICAL |
| cadrage/vision-cible/README.md | cadrage/vision-cible/README.md | 3854bf75b321b7d5409807a0116267355764d8b5 | 3854bf75b321b7d5409807a0116267355764d8b5 | IDENTICAL |
| cadrage/vision-cible/assets/01-pilote-nora-capacites.png | cadrage/vision-cible/assets/01-pilote-nora-capacites.png | 5d3bd7592e8d9e46722167e93eaeb56e60f362ab | 5d3bd7592e8d9e46722167e93eaeb56e60f362ab | IDENTICAL |
| cadrage/vision-cible/assets/02-cockpit-architecture-conceptuelle.png | cadrage/vision-cible/assets/02-cockpit-architecture-conceptuelle.png | 93e0b6ff596f85067a15aaf081c129add390002e | 93e0b6ff596f85067a15aaf081c129add390002e | IDENTICAL |
| cadrage/vision-cible/assets/03-mission-execution-restitution.png | cadrage/vision-cible/assets/03-mission-execution-restitution.png | 226316f5ce09cc3c53e6d8ed274b8c80598a2706 | 226316f5ce09cc3c53e6d8ed274b8c80598a2706 | IDENTICAL |
| cadrage/vision-produit.md | cadrage/vision-produit.md | 8641209f2a2bfe06874939041605c2228a8bffb8 | 8641209f2a2bfe06874939041605c2228a8bffb8 | IDENTICAL |
| cki/01-cadrage.md | cki/01-cadrage.md | df6ef6bedafbaf4c3e1fe2dd962ebfa948dfae7d | df6ef6bedafbaf4c3e1fe2dd962ebfa948dfae7d | IDENTICAL |
| cki/02-conception-fonctionnelle.md | cki/02-conception-fonctionnelle.md | 6ccaa4649dcc7c68a2b51d3d6fbf239ef5bd39cc | 6ccaa4649dcc7c68a2b51d3d6fbf239ef5bd39cc | IDENTICAL |
| cki/03-architecture-fonctionnelle.md | cki/03-architecture-fonctionnelle.md | 351afce7501a2749d952b69e7bc386b9f7404ef0 | 351afce7501a2749d952b69e7bc386b9f7404ef0 | IDENTICAL |
| cki/04-ux-ui.md | cki/04-ux-ui.md | 9dc4b30fb5afccceb3338439a5f01fc014503089 | 9dc4b30fb5afccceb3338439a5f01fc014503089 | IDENTICAL |
| cki/05-backlog-user-stories.md | cki/05-backlog-user-stories.md | 3d2c5a5e30b5f1f2f210aac69cb74060cf4c7011 | 3d2c5a5e30b5f1f2f210aac69cb74060cf4c7011 | IDENTICAL |
| cki/06-architecture-technique.md | cki/06-architecture-technique.md | bb77b9cded392b46f536869b66708ae7c489ebce | bb77b9cded392b46f536869b66708ae7c489ebce | IDENTICAL |
| cki/07-integration-devops.md | cki/07-integration-devops.md | e2b62b57a45dc463f06bbdac6917823dbadb8fcc | e2b62b57a45dc463f06bbdac6917823dbadb8fcc | IDENTICAL |
| cki/08-delivery-implementation.md | cki/08-delivery-implementation.md | cd4f290516b8a1d0759f208fb8eef345d63450df | cd4f290516b8a1d0759f208fb8eef345d63450df | IDENTICAL |
| cki/09-qa-validation.md | cki/09-qa-validation.md | 5b045206c597945cbca5094038d3e7ac81873ee9 | 5b045206c597945cbca5094038d3e7ac81873ee9 | IDENTICAL |
| cki/10-securite-rssi.md | cki/10-securite-rssi.md | 34e191eee8efd059488f2a6949506761c0dab844 | 34e191eee8efd059488f2a6949506761c0dab844 | IDENTICAL |
| cki/11-deploiement-release.md | cki/11-deploiement-release.md | 0907f53a685b68188c86bd7621676da7adb13908 | 0907f53a685b68188c86bd7621676da7adb13908 | IDENTICAL |
| cki/12-observabilite-run-readiness.md | cki/12-observabilite-run-readiness.md | d1b5649e65dbfaaea6ccba1a97201a733dc91b29 | d1b5649e65dbfaaea6ccba1a97201a733dc91b29 | IDENTICAL |
| cki/13-pr-readiness.md | cki/13-pr-readiness.md | cd58cda417093fe771b54f2693b073aa890ab226 | cd58cda417093fe771b54f2693b073aa890ab226 | IDENTICAL |
| cki/14-post-merge.md | cki/14-post-merge.md | f0e94a1f11edea3c5f8a727963aa4ad2a1a69125 | f0e94a1f11edea3c5f8a727963aa4ad2a1a69125 | IDENTICAL |
| cki/15-capitalisation-rex.md | cki/15-capitalisation-rex.md | 8be239d229b1e1545fb55eb931f35b91a4dd5779 | 8be239d229b1e1545fb55eb931f35b91a4dd5779 | IDENTICAL |
| cki/README.md | cki/README.md | f59d754db8bfd771f00c90405b8df5ccbb5aa023 | f59d754db8bfd771f00c90405b8df5ccbb5aa023 | IDENTICAL |
| cki/manifest.v0.2.0.json | cki/manifest.v0.2.0.json | c331ec571ca2a2e4508976aab4041ae7c00cfbcf | c331ec571ca2a2e4508976aab4041ae7c00cfbcf | IDENTICAL |
| cki/relations-methodologiques-cki.md | cki/relations-methodologiques-cki.md | af4f94d90c0951bce6bbb6410314677ab19d079e | af4f94d90c0951bce6bbb6410314677ab19d079e | IDENTICAL |
| conception-fonctionnelle/README.md | conception-fonctionnelle/README.md | 874d4d52be567d56a62037095d3d62a63c663051 | de728200d21e867a3c40725a50fc0ff6610da7ed | REWRITTEN |
| conception-fonctionnelle/acces-et-portefeuille.md | conception-fonctionnelle/acces-et-portefeuille.md | adc5edf373c59e0834fb30f0c2a844cb4d768399 | adc5edf373c59e0834fb30f0c2a844cb4d768399 | IDENTICAL |
| conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md | conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md | e1c2461754e0b9173e07c2d1daf612bf7038688d | 35d46d2439a36afdbc2d4678f0e370b5785ba3ec | REWRITTEN |
| conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md | conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md | 4636d088cccec8e05470148f8566395fb262d3b1 | 4636d088cccec8e05470148f8566395fb262d3b1 | IDENTICAL |
| conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md | conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md | 6a20f1515b4579f2160e13f548eb11de3f9380fd | c0d08ba43adcbac9027c3f5c553b23ba7e775943 | REWRITTEN |
| conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md | conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md | 1a5f822f650442ba8325287dcfc65c81e9113e6e | 1a1c80036df66412b3b3fce521ebf74cb8d93c69 | REWRITTEN |
| conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md | conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md | 5d52aa625e73e2753253bea5cb448f8026403c17 | 5d52aa625e73e2753253bea5cb448f8026403c17 | IDENTICAL |
| conception-fonctionnelle/creation-de-projet-et-continuite-du-sas.md | conception-fonctionnelle/creation-de-projet-et-continuite-du-sas.md | 765c680284996e0373ce36aa8ffe13da215be845 | 0ac5d339091079f22f0d9bd348df4f76d3dd7731 | REWRITTEN |
| conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md | conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md | 064245c1bb901c3bc3b875a363f7bf40f85bb470 | 064245c1bb901c3bc3b875a363f7bf40f85bb470 | IDENTICAL |
| conception-fonctionnelle/integration-git-gouvernee.md | conception-fonctionnelle/integration-git-gouvernee.md | 664cbee23042d48af4e8213230b8be89530bfec1 | 04b510c2417b10add9c42c7ffd2b1e1b13168e10 | REWRITTEN |
| conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md | conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md | f511ec01e9ecfd9f5c4ec57f9534de9041d73ae3 | f511ec01e9ecfd9f5c4ec57f9534de9041d73ae3 | IDENTICAL |
| conception-fonctionnelle/realisation-operationnelle-gouvernee.md | conception-fonctionnelle/realisation-operationnelle-gouvernee.md | 1fefa7767dbc3ef6fddc36bdfb4a9bd5d6db4d0c | 1fefa7767dbc3ef6fddc36bdfb4a9bd5d6db4d0c | IDENTICAL |
| conception-fonctionnelle/resultats-et-preuves.md | conception-fonctionnelle/resultats-et-preuves.md | 2c30fb2fe6219c4e17b6720794fe60325563b86b | 2c30fb2fe6219c4e17b6720794fe60325563b86b | IDENTICAL |
| conception-fonctionnelle/revue-de-coherence-des-cki.md | conception-fonctionnelle/revue-de-coherence-des-cki.md | b06fe5c09a452b200144e2f4869cba502e8a35de | b06fe5c09a452b200144e2f4869cba502e8a35de | IDENTICAL |
| conception-fonctionnelle/revue-formelle-sortie-r2.md | conception-fonctionnelle/revue-formelle-sortie-r2.md | 8702ed4fbe0343b441053d75d71a28599de3c4a5 | 8702ed4fbe0343b441053d75d71a28599de3c4a5 | IDENTICAL |
| conception-fonctionnelle/trajectoire-cycles-et-guidance-cki.md | conception-fonctionnelle/trajectoire-cycles-et-guidance-cki.md | bdd180ff69c619db86b5d3eac8a4d54ee4dd8d0b | e9a1bb0aa606ca5882047a17ae8c5096910b824f | REWRITTEN |
| construction/README.md | construction/README.md | 3d0fb10d460f8e884a91755e95088b0b63b9d8bb | 648a67f5fa04292f579dc898a5bcc3a74fe3e393 | REWRITTEN |
| construction/allocation-cognitive-adaptative-et-finops.md | construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md | fb860c3eea08f1f17564de55c50a15e2e01d2451 | 4ca3efc8f8a72f4bf2b9729a9e814ea379d93e6e | REWRITTEN |
| construction/as-built-ensemble-05-travail-nora-20261117.md | construction/as-built/as-built-ensemble-05-travail-nora-20261117.md | 1a260170c042b348b70b45bbae38adb9ac9dcf15 | 1a260170c042b348b70b45bbae38adb9ac9dcf15 | IDENTICAL |
| construction/as-built-ensemble-06-journal-20261119.md | construction/as-built/as-built-ensemble-06-journal-20261119.md | 1a7bf3bc844e0482ac6f4edebc9416ea1c73be49 | 1a7bf3bc844e0482ac6f4edebc9416ea1c73be49 | IDENTICAL |
| construction/as-built-ensemble-06-journal-documents-20261120.md | construction/as-built/as-built-ensemble-06-journal-documents-20261120.md | 63fe670adb5a09c5a852e014df209c6457126a6f | 63fe670adb5a09c5a852e014df209c6457126a6f | IDENTICAL |
| construction/as-built-ml4d-sas-nora-convergence-20261116.md | construction/as-built/as-built-ml4d-sas-nora-convergence-20261116.md | 07c46cbad2c19acebc77b72ecfcb2688f3ccd001 | 07c46cbad2c19acebc77b72ecfcb2688f3ccd001 | IDENTICAL |
| construction/as-built-ml5-activite-live-hierarchisee-20261125.md | construction/as-built/as-built-ml5-activite-live-hierarchisee-20261125.md | 46d64bdefa9a8c016ba2ba21e3815bc6adaf547a | 46d64bdefa9a8c016ba2ba21e3815bc6adaf547a | IDENTICAL |
| construction/as-built-ml5-cognitive-consolidation-finale-20261126.md | construction/as-built/as-built-ml5-cognitive-consolidation-finale-20261126.md | accab927ed9abf384efebc4ebc333fba45ced32f | accab927ed9abf384efebc4ebc333fba45ced32f | IDENTICAL |
| construction/as-built-ml5-cognitive-foundation-conformance-20261126.md | construction/as-built/as-built-ml5-cognitive-foundation-conformance-20261126.md | 8b6876a07bfaee4648490fcbffa661d7d0ece92d | 8b6876a07bfaee4648490fcbffa661d7d0ece92d | IDENTICAL |
| construction/as-built-ml5-nora-capability-finalize-20261125.md | construction/as-built/as-built-ml5-nora-capability-finalize-20261125.md | b3719b604ebbed39191c9feda713cc585ab2f48b | b3719b604ebbed39191c9feda713cc585ab2f48b | IDENTICAL |
| construction/as-built-ml5-nora-studio-capability-interactions-20261125.md | construction/as-built/as-built-ml5-nora-studio-capability-interactions-20261125.md | 552a3b796c77e28ac95443697494930a7864eb11 | 552a3b796c77e28ac95443697494930a7864eb11 | IDENTICAL |
| construction/as-built-ml5-operational-recette-parity-20261124.md | construction/as-built/as-built-ml5-operational-recette-parity-20261124.md | d0ea0d75656e2d05da2b59ce60bc15baefa74ba5 | d0ea0d75656e2d05da2b59ce60bc15baefa74ba5 | IDENTICAL |
| construction/as-built-ml5-provider-native-bounds-20261126.md | construction/as-built/as-built-ml5-provider-native-bounds-20261126.md | 0e1319b0c4ced545e37b35eafa336d984430eacc | 0e1319b0c4ced545e37b35eafa336d984430eacc | IDENTICAL |
| construction/as-built-ux004-open-preparation-breadcrumb-20261116.md | construction/as-built/as-built-ux004-open-preparation-breadcrumb-20261116.md | e50bc4f072141e2409eac96acb3bfbef7e799ccd | e50bc4f072141e2409eac96acb3bfbef7e799ccd | IDENTICAL |
| construction/cahier-recette-integree-ml5-convergence-20261127.md | validation-qualite/recettes/cahier-recette-integree-ml5-convergence-20261127.md | a71acbb215a90669b7f0932d128143c9d34192d3 | 998b97d6434a6b1b9e419740a3d29d8e141f923f | REWRITTEN |
| construction/consolidation-harmonisation-referentiel-documentaire.md | construction/chantiers-actifs/consolidation-harmonisation-referentiel-documentaire.md | 9134e1f702eaff209d1609889764f0966ea17241 | cbc8983b97e3250deb568f1f5fa80334cfaccb6d | REWRITTEN |
| construction/contrat-acceptation-cognition-et-realisation-gouvernee.md | validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md | 2f09dcf9a3676aba77d828df28601dc879c7a971 | 1a6b63f8d26ff9834332d750b05a0a75980ab7e6 | REWRITTEN |
| construction/contrat-specification-macro-lot.md | construction/contrat-specification-macro-lot.md | c07c6e389a1c801e3cdf7c22fbdd799bd1d22038 | c07c6e389a1c801e3cdf7c22fbdd799bd1d22038 | IDENTICAL |
| construction/convergence-fonctionnelle/as-built-continuite-nora-documents.md | construction/as-built/convergence-fonctionnelle/as-built-continuite-nora-documents.md | 01d4efaedd926767038c77088c3a11541135c9e2 | 01d4efaedd926767038c77088c3a11541135c9e2 | IDENTICAL |
| construction/convergence-fonctionnelle/as-built-qualification-semantique-mobilisation-gouvernee-20261112.md | construction/as-built/convergence-fonctionnelle/as-built-qualification-semantique-mobilisation-gouvernee-20261112.md | 84957dce41efa32c0fd37e6bbb9632edad56b917 | 84957dce41efa32c0fd37e6bbb9632edad56b917 | IDENTICAL |
| construction/convergence-fonctionnelle/cadrage-correctif-continuite-pilote-nora-documents.md | conception-fonctionnelle/nora/cadrage-correctif-continuite-pilote-nora-documents.md | 14f3261e6817e2c74423442eb2239d92153898c8 | 9ac7a93f85e74afba2fdf3cd882ad35b69a60fbc | REWRITTEN |
| construction/convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md | validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md | 7dfc56bce33cc8a3d8e7a7c244555ad2a91a9353 | 7dfc56bce33cc8a3d8e7a7c244555ad2a91a9353 | IDENTICAL |
| construction/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md | validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md | 4a4cb3ce18e4ff67661f09ba75adc77ef643b833 | 4a4cb3ce18e4ff67661f09ba75adc77ef643b833 | IDENTICAL |
| construction/convergence-fonctionnelle/conception-qualification-semantique-mobilisation-gouvernee.md | conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md | 88f387aa3ae847a5098e6d0d620d8da9a36d71ee | 3314cba14c7025ceffcc901bbe41292d921a5ac6 | REWRITTEN |
| construction/convergence-fonctionnelle/contrat-convergence-fonctionnelle-integree.md | conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md | 8cfd6fd45d5157ab9eefa50bf3056c223b02a683 | fe546fec492b8bd470db2c7f8ece6c8b7284abf9 | REWRITTEN |
| construction/convergence-fonctionnelle/contrat-technique-qualification-semantique-mobilisation-gouvernee.md | architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md | 647bbca85c31453e7ff0d58684367c8e2edb8c9d | 8f5a1b56cfe15bf7bdd493b91338e9ff5117923b | REWRITTEN |
| construction/convergence-fonctionnelle/design-correctif-verite-effets-continuite.md | architecture-technique/nora/design-correctif-verite-effets-continuite.md | a14d43619871c2d35ca2a83e1609af92c620c7cd | 52a9194326926f840855f3c0e709f12a90850e21 | REWRITTEN |
| construction/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md | validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md | 8dcb24832a09e9b9ab88f32af6ac7ac62a08be58 | 2bfb0068c16b5a77c9b071a1b0287e0a8dddf3a3 | REWRITTEN |
| construction/convergence-fonctionnelle/qualification-cp2.md | validation-qualite/qualification-integree/convergence-fonctionnelle/qualification-cp2.md | 067657c1a2d3524020817bd777833a6ae7181423 | 16dc93a7e8f5459358efaa686fdde3271573f0c5 | REWRITTEN |
| construction/convergence-fonctionnelle/s04-cognitive-evaluation-baseline.md | validation-qualite/qualification-integree/convergence-fonctionnelle/s04-cognitive-evaluation-baseline.md | a6f3d4bf203792aea751be99b58f9d4128d8365c | a6f3d4bf203792aea751be99b58f9d4128d8365c | IDENTICAL |
| construction/convergence-openai-studio/as-built-macro-lot-1-20261126.md | construction/as-built/convergence-openai-studio/as-built-macro-lot-1-20261126.md | 7fb0bf539ff6aeb394468c2e5067786b35f50b4f | 7fb0bf539ff6aeb394468c2e5067786b35f50b4f | IDENTICAL |
| construction/convergence-openai-studio/as-built-macro-lot-2-20261127.md | construction/as-built/convergence-openai-studio/as-built-macro-lot-2-20261127.md | fb8f0b848f3905be74f0dad3435a02af804365d5 | 3b0b6941cdc8f4aafad7043f37b5cbe640fece67 | REWRITTEN |
| construction/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md | construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md | 364bf87e019b073d9c7234dc7c0dc84af502706f | 364bf87e019b073d9c7234dc7c0dc84af502706f | IDENTICAL |
| construction/convergence-openai-studio/bilan-integre-20261127.md | construction/as-built/convergence-openai-studio/bilan-integre-20261127.md | 5c0fee5cce9d3cd43504b77af497fc8f2c22322e | a06d330ddbd961dcd88b15d08a643374a024fa5f | REWRITTEN |
| construction/convergence-openai-studio/cadrage.md | construction/chantiers-actifs/convergence-openai-studio/cadrage.md | 9df4939012274cd697c5ec5b2ac8e02b9a9981a4 | 8530ab2457832fecbb6f1251b60ea261aee8757d | REWRITTEN |
| construction/convergence-openai-studio/cloture-macro-lot-1.md | construction/as-built/convergence-openai-studio/cloture-macro-lot-1.md | 2daa02c182f1505026509a3528c7d0b35182d084 | dda002c48a3275560e4fcd291920f2e3c4652a01 | REWRITTEN |
| construction/convergence-openai-studio/cognition-specialisee-et-intelligence-documentaire.md | conception-fonctionnelle/nora/convergence-openai-studio/cognition-specialisee-et-intelligence-documentaire.md | c37463d0014f676ba7f5b04c560ab548c40e132d | c37463d0014f676ba7f5b04c560ab548c40e132d | IDENTICAL |
| construction/convergence-openai-studio/contrat-fonctionnel.md | conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md | 42f50002067ceeebefac954e811a5c9aaf0021ec | 0b1ab0f40c9137f0c627a13d1418306f6101986e | REWRITTEN |
| construction/convergence-openai-studio/contrat-technique.md | architecture-technique/nora/convergence-openai-studio/contrat-technique.md | 17d2ad1c2051a90c169d1a20e69f40c01f8af8d6 | b6a9d43aa7fad3b41f93844100e680243cf1f100 | REWRITTEN |
| construction/convergence-openai-studio/d3-native-continuity-comparative-protocol-20261127.md | validation-qualite/qualification-integree/convergence-openai-studio/d3-native-continuity-comparative-protocol-20261127.md | 7a6d9c4d571e67591bad587415ab27b6aa0cbe76 | 7a6d9c4d571e67591bad587415ab27b6aa0cbe76 | IDENTICAL |
| construction/convergence-openai-studio/d3-native-continuity-comparative-result-20261127.md | validation-qualite/qualification-integree/convergence-openai-studio/d3-native-continuity-comparative-result-20261127.md | 0310fef764da26be3177bf6afb1426c630b3ac48 | 0310fef764da26be3177bf6afb1426c630b3ac48 | IDENTICAL |
| construction/convergence-openai-studio/dossier-g-web-public-a3-20261126.md | validation-qualite/qualification-integree/convergence-openai-studio/dossier-g-web-public-a3-20261126.md | 8faec5b7ab523e79e281f97fc8a2102df07ea490 | 8faec5b7ab523e79e281f97fc8a2102df07ea490 | IDENTICAL |
| construction/convergence-openai-studio/dossier-g-web-public-a3-20261127.md | validation-qualite/qualification-integree/convergence-openai-studio/dossier-g-web-public-a3-20261127.md | e54e14182cfff78da06978cf5f3972b5db94d1fe | e54e14182cfff78da06978cf5f3972b5db94d1fe | IDENTICAL |
| construction/convergence-openai-studio/dossier-gates-morris-consolide-ml1-20261127.md | validation-qualite/qualification-integree/convergence-openai-studio/dossier-gates-morris-consolide-ml1-20261127.md | 46538f33bbaa1fdac42748d546da70d9926809f7 | 46538f33bbaa1fdac42748d546da70d9926809f7 | IDENTICAL |
| construction/convergence-openai-studio/handoff-ml1-regularization-immutable.md | construction/as-built/convergence-openai-studio/handoff-ml1-regularization-immutable.md | c71206c12df3a761ad53e9cfc5f5d00ce131653d | c71206c12df3a761ad53e9cfc5f5d00ce131653d | IDENTICAL |
| construction/convergence-openai-studio/migration-candidate-provider-admin-snapshots.md | exploitation/procedures/convergence-openai-studio/migration-candidate-provider-admin-snapshots.md | 7eadd24d3a65944da5c23e0143892054863d6e4f | 7eadd24d3a65944da5c23e0143892054863d6e4f | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/architecture-selection-locked-20261127.md | construction/convergence-openai-studio/ml2-qualification/architecture-selection-locked-20261127.md | 4a06ff363eea1e3c95f87ebb0f11a401ed927235 | 4a06ff363eea1e3c95f87ebb0f11a401ed927235 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/blast-radius-inventory-final-delivery-20261127.md | construction/convergence-openai-studio/ml2-qualification/blast-radius-inventory-final-delivery-20261127.md | 822e4a27420c0ee5cd9cea6780d842cffd84c28e | 822e4a27420c0ee5cd9cea6780d842cffd84c28e | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/completeness-cartography-20261127.md | construction/convergence-openai-studio/ml2-qualification/completeness-cartography-20261127.md | a10bf6080e022872db9548986d1e9b655e8e22eb | a10bf6080e022872db9548986d1e9b655e8e22eb | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/corpus-decisions-labels.json | construction/convergence-openai-studio/ml2-qualification/corpus-decisions-labels.json | 7551ad583aa1ab6575ba8b2b9986aad9b9acd868 | 7551ad583aa1ab6575ba8b2b9986aad9b9acd868 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/corpus-pdf-vision-oracle.json | construction/convergence-openai-studio/ml2-qualification/corpus-pdf-vision-oracle.json | 7f2b00b915f1a7995a44a06674bcd5186a6312e8 | 7f2b00b915f1a7995a44a06674bcd5186a6312e8 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/corpus-retrieval-oracle.json | construction/convergence-openai-studio/ml2-qualification/corpus-retrieval-oracle.json | 28448764c1b2a34bbb759c27806f7b0bbaec2782 | 28448764c1b2a34bbb759c27806f7b0bbaec2782 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/finops-reconcile-audit-20261127.md | construction/convergence-openai-studio/ml2-qualification/finops-reconcile-audit-20261127.md | 0f88e176b7a730ab0a7780c7fecda745b8315601 | 0f88e176b7a730ab0a7780c7fecda745b8315601 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/gate-b-frontier-reconciliation-20261127.md | construction/convergence-openai-studio/ml2-qualification/gate-b-frontier-reconciliation-20261127.md | c230d303e2401820497ecd08fb2471ebd73a4283 | c230d303e2401820497ecd08fb2471ebd73a4283 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/live-campaign-manifest-candidate.md | construction/convergence-openai-studio/ml2-qualification/live-campaign-manifest-candidate.md | ea56f3a8fdf9d2ff4686ded5db42939128b45814 | ea56f3a8fdf9d2ff4686ded5db42939128b45814 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/live-campaign-manifest-final.md | construction/convergence-openai-studio/ml2-qualification/live-campaign-manifest-final.md | 4a774988a73aea6e39cb8e8455950827c62ef770 | 4a774988a73aea6e39cb8e8455950827c62ef770 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/live-campaign-remainder-20261127.md | construction/convergence-openai-studio/ml2-qualification/live-campaign-remainder-20261127.md | d1b89eb99a08b1bcf09b31f3e1bf91161e0a68a5 | d1b89eb99a08b1bcf09b31f3e1bf91161e0a68a5 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/live-checkpoint-post-gate-b-20261127.md | construction/convergence-openai-studio/ml2-qualification/live-checkpoint-post-gate-b-20261127.md | 1443c56ad8a3b448a34fb3e8d636f6de2d66e343 | 1443c56ad8a3b448a34fb3e8d636f6de2d66e343 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/live-gate-b-emission-plan-20261127.md | construction/convergence-openai-studio/ml2-qualification/live-gate-b-emission-plan-20261127.md | 08f866f22e34c1e247ab44f8710e41d2d3602ae3 | 08f866f22e34c1e247ab44f8710e41d2d3602ae3 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/migration-027-candidate.md | construction/convergence-openai-studio/ml2-qualification/migration-027-candidate.md | 1fb7bbafa873fc29bd801b7997ee5a747d580167 | 1fb7bbafa873fc29bd801b7997ee5a747d580167 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/morris-checkpoint-027-and-live-20261127.md | construction/convergence-openai-studio/ml2-qualification/morris-checkpoint-027-and-live-20261127.md | b5a83e672aeb704d124cc00baf32f4d40f126a54 | b5a83e672aeb704d124cc00baf32f4d40f126a54 | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/product-consumer-cartography-20261127.md | construction/convergence-openai-studio/ml2-qualification/product-consumer-cartography-20261127.md | 9513fbdff6b8c4fc85f32d143221db73d26bba2d | 9513fbdff6b8c4fc85f32d143221db73d26bba2d | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/protocole-qualification.md | construction/convergence-openai-studio/ml2-qualification/protocole-qualification.md | 609435ab28d5f8d1d80d29d2ac420e3070d81e8f | 609435ab28d5f8d1d80d29d2ac420e3070d81e8f | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/recette-qualification-backlog-20261127.md | construction/convergence-openai-studio/ml2-qualification/recette-qualification-backlog-20261127.md | 7b581241f5c21316358120c4e48b6ca1441ea4da | 7b581241f5c21316358120c4e48b6ca1441ea4da | IDENTICAL |
| construction/convergence-openai-studio/ml2-qualification/selection-checkpoint-ml2-i2-20261127.md | construction/convergence-openai-studio/ml2-qualification/selection-checkpoint-ml2-i2-20261127.md | af6c2c9c101591014bed3a5772a9b173301d94df | af6c2c9c101591014bed3a5772a9b173301d94df | IDENTICAL |
| construction/convergence-openai-studio/ml3-audio-live-proof-plan-20261127.md | validation-qualite/qualification-integree/convergence-openai-studio/ml3-audio-live-proof-plan-20261127.md | d3c4d722fb10c480b502ca0093aa3dc972af7607 | d3c4d722fb10c480b502ca0093aa3dc972af7607 | IDENTICAL |
| construction/convergence-openai-studio/procedure-admin-live-qualification-candidate.md | exploitation/procedures/convergence-openai-studio/procedure-admin-live-qualification-candidate.md | 850996e2b1d5b1b2e090efb4282706a261ea46bb | 850996e2b1d5b1b2e090efb4282706a261ea46bb | IDENTICAL |
| construction/convergence-openai-studio/roadmap-delta-ml1-candidate-20261127.md | construction/chantiers-actifs/convergence-openai-studio/roadmap-delta-ml1-candidate-20261127.md | ddda3dbfc12646d6e673356dcca406af8c5b573a | ddda3dbfc12646d6e673356dcca406af8c5b573a | IDENTICAL |
| construction/convergence-openai-studio/roadmap-delta-ml1-targeted-exit-20261127.md | construction/chantiers-actifs/convergence-openai-studio/roadmap-delta-ml1-targeted-exit-20261127.md | 76306ef227394655ead5d2752cdb6b128deb1ba2 | 76306ef227394655ead5d2752cdb6b128deb1ba2 | IDENTICAL |
| construction/convergence-openai-studio/ux-delta-finops-page13-candidate.md | ux-ui/contrats-visuels/convergence-openai-studio/ux-delta-finops-page13-candidate.md | 04ae1b7a08eeb46e31904eff3c8018e294caff8c | 04ae1b7a08eeb46e31904eff3c8018e294caff8c | IDENTICAL |
| construction/convergence-openai-studio/ux-finops-13-03-visual-candidate-20261127.md | ux-ui/contrats-visuels/convergence-openai-studio/ux-finops-13-03-visual-candidate-20261127.md | 35d17699129565b5852d65b30e6a5d8a1ef59776 | 35d17699129565b5852d65b30e6a5d8a1ef59776 | IDENTICAL |
| construction/convergence-realisation-gouvernee-et-resultats.md | construction/chantiers-actifs/convergence-realisation-gouvernee-et-resultats.md | 5baf8e93798b996650ef138b7d49ba5f54cf7131 | f655c487c408eaafb95cfca3fdca9caaa1a28e64 | REWRITTEN |
| construction/convergence-ux-parcours-pilote-nora/as-built-g4-chat-first-reprise-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/as-built-g4-chat-first-reprise-2026-11-08.md | eaa25e274ab50ae1601de74759ec4c50236e97ab | eaa25e274ab50ae1601de74759ec4c50236e97ab | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/as-built-g4-construction-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/as-built-g4-construction-2026-11-08.md | d98738542b5c03dc31b8c62bcf2bbe5c4560160a | d98738542b5c03dc31b8c62bcf2bbe5c4560160a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/as-built-g4-correctifs-b1-b4-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/as-built-g4-correctifs-b1-b4-2026-11-08.md | f692c7e8833d4b5e4099f9ce1bb665cd854b514f | f692c7e8833d4b5e4099f9ce1bb665cd854b514f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/as-built-g4-figma-ux-transposition-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/as-built-g4-figma-ux-transposition-2026-11-08.md | 0a186f3a534cbc144352bb15d39cd3d5025450ad | 0a186f3a534cbc144352bb15d39cd3d5025450ad | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md | 5855a52c9ba75343291ca2ce6d2db8ce32861026 | a4bb20988c6dd315e0204e578ac187e3ed6d23f8 | REWRITTEN |
| construction/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md | 8b858b13d6083b66bb62dea5dbad58d2f77c193a | 8b858b13d6083b66bb62dea5dbad58d2f77c193a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/env01-recette-manifest-g4-29535d07-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/env01-recette-manifest-g4-29535d07-2026-11-08.md | 604d0b2110772e24fe3adcb0fc316403f87b12a4 | 604d0b2110772e24fe3adcb0fc316403f87b12a4 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/CONTROL-REPORT.md | validation-qualite/preuves/figma/g2-source/CONTROL-REPORT.md | ef4903c0751f484412e7b5122c32789534ebc8df | ef4903c0751f484412e7b5122c32789534ebc8df | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/README.md | validation-qualite/preuves/figma/g2-source/README.md | ad3bf4af511f28345ffd1965fa08761cac14e03f | ad3bf4af511f28345ffd1965fa08761cac14e03f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/coverage/cu-uxc-coverage-matrix.md | validation-qualite/preuves/figma/g2-source/coverage/cu-uxc-coverage-matrix.md | 86236c4f9b06135144ef3bd82fa41fd5029965f1 | 86236c4f9b06135144ef3bd82fa41fd5029965f1 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/coverage/cu-uxc-coverage.json | validation-qualite/preuves/figma/g2-source/coverage/cu-uxc-coverage.json | 82094cd11c1168e75c19fcffc25858ebc92d0846 | 82094cd11c1168e75c19fcffc25858ebc92d0846 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/indexes/png-export-index.json | validation-qualite/preuves/figma/g2-source/indexes/png-export-index.json | 59416f98d99a6c9ad0eefb774ddc6b5b3a211e1f | 59416f98d99a6c9ad0eefb774ddc6b5b3a211e1f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/indexes/png-export-index.json.sha256 | validation-qualite/preuves/figma/g2-source/indexes/png-export-index.json.sha256 | 08c372571de7810a09e177be40738c9cce42862b | 08c372571de7810a09e177be40738c9cce42862b | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/indexes/png-files.sha256 | validation-qualite/preuves/figma/g2-source/indexes/png-files.sha256 | e77bd1f67781664536ac27d872f348cf74cf4d56 | e77bd1f67781664536ac27d872f348cf74cf4d56 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/indexes/raw-files.sha256 | validation-qualite/preuves/figma/g2-source/indexes/raw-files.sha256 | 7a3aaee3f5b71e119660d6c9a3db20596cb97ae2 | 7a3aaee3f5b71e119660d6c9a3db20596cb97ae2 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/component-nodes-l2.json | validation-qualite/preuves/figma/g2-source/manifests/component-nodes-l2.json | b18346488a2f3c88c6b13097d0878fe7a93afe1e | b18346488a2f3c88c6b13097d0878fe7a93afe1e | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/component-nodes-l2.json.sha256 | validation-qualite/preuves/figma/g2-source/manifests/component-nodes-l2.json.sha256 | c5767f6f09cb0c343acb5347abe628c33cd735e9 | c5767f6f09cb0c343acb5347abe628c33cd735e9 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/l2-manifest.json | validation-qualite/preuves/figma/g2-source/manifests/l2-manifest.json | 8b9ea9854023ea2daae399de3c7398aaca5d3a6f | 8b9ea9854023ea2daae399de3c7398aaca5d3a6f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/l2-manifest.json.sha256 | validation-qualite/preuves/figma/g2-source/manifests/l2-manifest.json.sha256 | 7ba199a7e2851f5f045216f563c59bb21fc75935 | 7ba199a7e2851f5f045216f563c59bb21fc75935 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/_init.json | validation-qualite/preuves/figma/g2-source/manifests/raw/_init.json | c7c0735ea3004b2242adc5e1a81ee219ee455713 | c7c0735ea3004b2242adc5e1a81ee219ee455713 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/_live-nora-verification.json | validation-qualite/preuves/figma/g2-source/manifests/raw/_live-nora-verification.json | db17949b47412e3e7fcd7ddbb79111330d53c884 | db17949b47412e3e7fcd7ddbb79111330d53c884 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/_meta.json | validation-qualite/preuves/figma/g2-source/manifests/raw/_meta.json | ccba681f51af7729b11c85d264873acb1b95cbff | ccba681f51af7729b11c85d264873acb1b95cbff | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/_staging/deltas-nora-206-208.json | validation-qualite/preuves/figma/g2-source/manifests/raw/_staging/deltas-nora-206-208.json | 9db72a7e37494f56c158e96c4287f16abdcd581e | 9db72a7e37494f56c158e96c4287f16abdcd581e | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/_staging/negatives-28-32-33-41.json | validation-qualite/preuves/figma/g2-source/manifests/raw/_staging/negatives-28-32-33-41.json | 337c16821f1197e947e4f2452650a1aea8012c7b | 337c16821f1197e947e4f2452650a1aea8012c7b | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/_staging/shell.rail.personnel.json | validation-qualite/preuves/figma/g2-source/manifests/raw/_staging/shell.rail.personnel.json | d8dc02edfbce29de2e081534d22a2268579daeda | d8dc02edfbce29de2e081534d22a2268579daeda | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/deltas-nora-206-208.json | validation-qualite/preuves/figma/g2-source/manifests/raw/deltas-nora-206-208.json | 3b2e3db91ba5d91408dc35648a77139a6399bbae | 3b2e3db91ba5d91408dc35648a77139a6399bbae | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/document.guided.18.json | validation-qualite/preuves/figma/g2-source/manifests/raw/document.guided.18.json | c1e63885da9cd17a259770ef30140ef898918061 | c1e63885da9cd17a259770ef30140ef898918061 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/document.workspace.04.json | validation-qualite/preuves/figma/g2-source/manifests/raw/document.workspace.04.json | 7e9d6acc916ef918d744a828244e5ed143b0764e | 7e9d6acc916ef918d744a828244e5ed143b0764e | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/journal.surface.05.json | validation-qualite/preuves/figma/g2-source/manifests/raw/journal.surface.05.json | 7d99c6a3f3de93117c1a64852750a8e6d03209c4 | 7d99c6a3f3de93117c1a64852750a8e6d03209c4 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/mobile.216.json | validation-qualite/preuves/figma/g2-source/manifests/raw/mobile.216.json | c01f6da9be363252fddf470ebc3668df41abd57d | c01f6da9be363252fddf470ebc3668df41abd57d | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/mobile.217.json | validation-qualite/preuves/figma/g2-source/manifests/raw/mobile.217.json | e665109202af7e09c8cd3a98f46dc4f6bf05d264 | e665109202af7e09c8cd3a98f46dc4f6bf05d264 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/negatives-28-32-33-41.json | validation-qualite/preuves/figma/g2-source/manifests/raw/negatives-28-32-33-41.json | 383f58ceace8b32ddf71db177257451feb268198 | 383f58ceace8b32ddf71db177257451feb268198 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/nora.workzone.03.json | validation-qualite/preuves/figma/g2-source/manifests/raw/nora.workzone.03.json | a11bb07b7647a597f82b77c2128f38f5fa3867aa | a11bb07b7647a597f82b77c2128f38f5fa3867aa | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.109.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.109.json | 53f08f600231e70139831f305cb0e63072b3b630 | 53f08f600231e70139831f305cb0e63072b3b630 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.110.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.110.json | 414763fafebcbf369e62b23ec5d7c7aac08a4d59 | 414763fafebcbf369e62b23ec5d7c7aac08a4d59 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.205.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.205.json | 2082f37c9253cd2a96450f44c24839539ee12ea4 | 2082f37c9253cd2a96450f44c24839539ee12ea4 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.22.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.22.json | ae156dfc0e0a233076eec5ffa00270d0da23cc1c | ae156dfc0e0a233076eec5ffa00270d0da23cc1c | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.24.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.24.json | de1401a08478626c90cab32e3894f8758debd4a4 | de1401a08478626c90cab32e3894f8758debd4a4 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.40.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.40.json | 3934d852bf06727999b653ab5a46c609327623f3 | 3934d852bf06727999b653ab5a46c609327623f3 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.73.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.73.json | b265d5f3348f852a4dfcb7bd30542869f1ae8d6b | b265d5f3348f852a4dfcb7bd30542869f1ae8d6b | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.74.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.74.json | 684cc9a23618f752878cbef1181e1f6c41e00c9c | 684cc9a23618f752878cbef1181e1f6c41e00c9c | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.89.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.89.json | e196711a05474b7dc3c79e3855f3bd1aac310c36 | e196711a05474b7dc3c79e3855f3bd1aac310c36 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.actions.92.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.actions.92.json | b0c2f742b1daaaf8d67a257de22b53af9e0f58e8 | b0c2f742b1daaaf8d67a257de22b53af9e0f58e8 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.109.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.109.json | d627a99979a53d0187bfb239220b270cf96352bb | d627a99979a53d0187bfb239220b270cf96352bb | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.110.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.110.json | eb516cad1b4b83f2f7ab3a75b4d9b2359dca00af | eb516cad1b4b83f2f7ab3a75b4d9b2359dca00af | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.205.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.205.json | dd0d2378054d4952593807e55c4c861f2ce27177 | dd0d2378054d4952593807e55c4c861f2ce27177 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.22.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.22.json | 127b55564874b0e3fa80a0dede006358c798368d | 127b55564874b0e3fa80a0dede006358c798368d | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.24.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.24.json | 73fd7cf6ecb170db34602778422c26952261dbe6 | 73fd7cf6ecb170db34602778422c26952261dbe6 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.40.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.40.json | 4497eb834186a9d9f9ca98645208d4a9e8cbac97 | 4497eb834186a9d9f9ca98645208d4a9e8cbac97 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.73.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.73.json | 7ca348b7b65303889f0030a082f5e5ba21bb5c44 | 7ca348b7b65303889f0030a082f5e5ba21bb5c44 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.74.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.74.json | 508f02eab4b8f9131aaa50b993143b07d109fef7 | 508f02eab4b8f9131aaa50b993143b07d109fef7 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.89.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.89.json | 3828be8c82f728f64d62be7bf8fb28ca48c9c6b0 | 3828be8c82f728f64d62be7bf8fb28ca48c9c6b0 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/page.content.92.json | validation-qualite/preuves/figma/g2-source/manifests/raw/page.content.92.json | d22803446474feaa4882e1c2d91b35c2ec5fda2a | d22803446474feaa4882e1c2d91b35c2ec5fda2a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/portfolio.content.json | validation-qualite/preuves/figma/g2-source/manifests/raw/portfolio.content.json | 8fd34110065a0b27e73109113d1d5edb534d2976 | 8fd34110065a0b27e73109113d1d5edb534d2976 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/portfolio.empty.64.json | validation-qualite/preuves/figma/g2-source/manifests/raw/portfolio.empty.64.json | dc444278f00c6ccd18fbb46bdcd4095fa73ae5b9 | dc444278f00c6ccd18fbb46bdcd4095fa73ae5b9 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/portfolio.list.65.json | validation-qualite/preuves/figma/g2-source/manifests/raw/portfolio.list.65.json | 1071801ea893a991ed3431c4a06ba456fb989601 | 1071801ea893a991ed3431c4a06ba456fb989601 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/sas.surface.02.json | validation-qualite/preuves/figma/g2-source/manifests/raw/sas.surface.02.json | 606ff029323f6b2c28ba48dfc1b834bbf6738f51 | 606ff029323f6b2c28ba48dfc1b834bbf6738f51 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/shell.rail.conversation.json | validation-qualite/preuves/figma/g2-source/manifests/raw/shell.rail.conversation.json | 3100b99bed1c8f76cbdc5871ef3a9756188ada8a | 3100b99bed1c8f76cbdc5871ef3a9756188ada8a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/shell.rail.inspection.json | validation-qualite/preuves/figma/g2-source/manifests/raw/shell.rail.inspection.json | a0208c88fabd0f7bb2d79b60904b7aade1121aee | a0208c88fabd0f7bb2d79b60904b7aade1121aee | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/shell.rail.personnel.json | validation-qualite/preuves/figma/g2-source/manifests/raw/shell.rail.personnel.json | 9e52956fb307e86c1346e8d91c19b69a242b5328 | 9e52956fb307e86c1346e8d91c19b69a242b5328 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/manifests/raw/shell.rail.projet.json | validation-qualite/preuves/figma/g2-source/manifests/raw/shell.rail.projet.json | bd7e446fa8de0eb2f4aa9d5672744288b596c33a | bd7e446fa8de0eb2f4aa9d5672744288b596c33a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/mcp-results/actions-manifest.json | validation-qualite/preuves/figma/g2-source/mcp-results/actions-manifest.json | e4405d6a174304a03ed9d8460657c24ac1ee6e06 | e4405d6a174304a03ed9d8460657c24ac1ee6e06 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-125-33.png | validation-qualite/preuves/figma/g2-source/png/frame-125-33.png | b1cef1c68cdcd9f121ed4b6a8dc62e9ed77d6f9e | b1cef1c68cdcd9f121ed4b6a8dc62e9ed77d6f9e | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-127-106.png | validation-qualite/preuves/figma/g2-source/png/frame-127-106.png | cc2291d4453bf84c4a3371d5ca14f68bcba4c19b | cc2291d4453bf84c4a3371d5ca14f68bcba4c19b | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-129-72.png | validation-qualite/preuves/figma/g2-source/png/frame-129-72.png | 5673b10294ecae2bc41b5df5e0eb3b201795939f | 5673b10294ecae2bc41b5df5e0eb3b201795939f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-158-264.png | validation-qualite/preuves/figma/g2-source/png/frame-158-264.png | 212784d40be42b2c205b152a14dbfe6567728391 | 212784d40be42b2c205b152a14dbfe6567728391 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-158-336.png | validation-qualite/preuves/figma/g2-source/png/frame-158-336.png | 78f5ffe11c0ca406b33ea244012b210a34c527d6 | 78f5ffe11c0ca406b33ea244012b210a34c527d6 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-158-912.png | validation-qualite/preuves/figma/g2-source/png/frame-158-912.png | f24ad377f6e945f9d9f9edf9792b8fac73b81f12 | f24ad377f6e945f9d9f9edf9792b8fac73b81f12 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-159-145.png | validation-qualite/preuves/figma/g2-source/png/frame-159-145.png | fc8078ea0842d05f61485f11b2e491bd57ab39e2 | fc8078ea0842d05f61485f11b2e491bd57ab39e2 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-160-175.png | validation-qualite/preuves/figma/g2-source/png/frame-160-175.png | e86d24c7198c179bff902c260b740c00228c782c | e86d24c7198c179bff902c260b740c00228c782c | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-160-391.png | validation-qualite/preuves/figma/g2-source/png/frame-160-391.png | d80a0b8810906e9813545f40c765ec7d9b4f2397 | d80a0b8810906e9813545f40c765ec7d9b4f2397 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-161-216.png | validation-qualite/preuves/figma/g2-source/png/frame-161-216.png | 2872e855990c0bc1a7f901b97c55c02ef3d9c85a | 2872e855990c0bc1a7f901b97c55c02ef3d9c85a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-161-288.png | validation-qualite/preuves/figma/g2-source/png/frame-161-288.png | 985aa7b3422e9130e8e0575141540b1ef6458312 | 985aa7b3422e9130e8e0575141540b1ef6458312 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-241-385.png | validation-qualite/preuves/figma/g2-source/png/frame-241-385.png | 69c046ca924119616af6433b701366713d277800 | 69c046ca924119616af6433b701366713d277800 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-282-468.png | validation-qualite/preuves/figma/g2-source/png/frame-282-468.png | 1dab04a1aad80324129bc0e31b9f66cf5b79b196 | 1dab04a1aad80324129bc0e31b9f66cf5b79b196 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-282-492.png | validation-qualite/preuves/figma/g2-source/png/frame-282-492.png | 15e650bf04bc98b28de81e87b905e50dffc668e4 | 15e650bf04bc98b28de81e87b905e50dffc668e4 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-94-135.png | validation-qualite/preuves/figma/g2-source/png/frame-94-135.png | dbcba2fc729f3df34664e341dabf61e053596c49 | dbcba2fc729f3df34664e341dabf61e053596c49 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-94-214.png | validation-qualite/preuves/figma/g2-source/png/frame-94-214.png | 6a2e8d51452524ee8f88d14c2fae711281ddb01c | 6a2e8d51452524ee8f88d14c2fae711281ddb01c | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-94-370.png | validation-qualite/preuves/figma/g2-source/png/frame-94-370.png | 29a87f0674048e3564fe6f21eeaae9de653f3889 | 29a87f0674048e3564fe6f21eeaae9de653f3889 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-94-50.png | validation-qualite/preuves/figma/g2-source/png/frame-94-50.png | 1e2e49a46189d8c547bf9b4e0ba01b2e41b030f0 | 1e2e49a46189d8c547bf9b4e0ba01b2e41b030f0 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-94-515.png | validation-qualite/preuves/figma/g2-source/png/frame-94-515.png | 4d022c3b23d1136425ee6150984fbf1dc34914db | 4d022c3b23d1136425ee6150984fbf1dc34914db | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/png/frame-97-359.png | validation-qualite/preuves/figma/g2-source/png/frame-97-359.png | b080c77860daa67cb612bfd4e1217c9057ab9bba | b080c77860daa67cb612bfd4e1217c9057ab9bba | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/batch_persist_chunks.py | validation-qualite/preuves/figma/g2-source/scripts/batch_persist_chunks.py | 40e182dc5c094865d7ad0e9bdf2c1459d34d1ba2 | 40e182dc5c094865d7ad0e9bdf2c1459d34d1ba2 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/build-b3-native-raw.py | validation-qualite/preuves/figma/g2-source/scripts/build-b3-native-raw.py | 20f0aa83b104616cd02f4874eca524416850963d | 20f0aa83b104616cd02f4874eca524416850963d | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/build-g2-l2-complement.py | validation-qualite/preuves/figma/g2-source/scripts/build-g2-l2-complement.py | bbd077d6f9a81d67fdfb333da24674b5da464ccd | bbd077d6f9a81d67fdfb333da24674b5da464ccd | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/conv.json | validation-qualite/preuves/figma/g2-source/scripts/embed/conv.json | 2487d3cc0023578c4fdf5359aad9dcf824dc8782 | 2487d3cc0023578c4fdf5359aad9dcf824dc8782 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/document.workspace.04.json | validation-qualite/preuves/figma/g2-source/scripts/embed/document.workspace.04.json | 70f4a1aa1651873611aa0b9cf6fd69eea11bc400 | 70f4a1aa1651873611aa0b9cf6fd69eea11bc400 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/journal.surface.05.json | validation-qualite/preuves/figma/g2-source/scripts/embed/journal.surface.05.json | 479efac4d412a4dd14c751c2e90e2939e27aa12c | 479efac4d412a4dd14c751c2e90e2939e27aa12c | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/mobile.216.json | validation-qualite/preuves/figma/g2-source/scripts/embed/mobile.216.json | 5f83897a00ecb2ade0a0fd5047d072ec366b54e7 | 5f83897a00ecb2ade0a0fd5047d072ec366b54e7 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/mobile.217.json | validation-qualite/preuves/figma/g2-source/scripts/embed/mobile.217.json | 5c5afd7b305f4847f790ab9fd15431d4776f39e7 | 5c5afd7b305f4847f790ab9fd15431d4776f39e7 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/nora.workzone.03.json | validation-qualite/preuves/figma/g2-source/scripts/embed/nora.workzone.03.json | 5e77bd2cc5eed202fc7a9675b2087db1cdd3833f | 5e77bd2cc5eed202fc7a9675b2087db1cdd3833f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/portfolio.content.json | validation-qualite/preuves/figma/g2-source/scripts/embed/portfolio.content.json | 8d2623b033e42fbba58b6b6f2b6302a697e7678b | 8d2623b033e42fbba58b6b6f2b6302a697e7678b | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/portfolio.empty.64.json | validation-qualite/preuves/figma/g2-source/scripts/embed/portfolio.empty.64.json | aa60b8960c710eb0d0896fd68e215f3d603dc35a | aa60b8960c710eb0d0896fd68e215f3d603dc35a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/portfolio.list.65.json | validation-qualite/preuves/figma/g2-source/scripts/embed/portfolio.list.65.json | 2b9425948ba40d585478d27b9f52d0ff90951ffe | 2b9425948ba40d585478d27b9f52d0ff90951ffe | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/shell.rail.conversation.json | validation-qualite/preuves/figma/g2-source/scripts/embed/shell.rail.conversation.json | 2487d3cc0023578c4fdf5359aad9dcf824dc8782 | 2487d3cc0023578c4fdf5359aad9dcf824dc8782 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/shell.rail.inspection.json | validation-qualite/preuves/figma/g2-source/scripts/embed/shell.rail.inspection.json | 3a1d224b213656ad4f0c2860fb244e696228bc89 | 3a1d224b213656ad4f0c2860fb244e696228bc89 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/shell.rail.personnel.json | validation-qualite/preuves/figma/g2-source/scripts/embed/shell.rail.personnel.json | 0fe16d157845e75c61da9d95faeb893d01d7e45b | 0fe16d157845e75c61da9d95faeb893d01d7e45b | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/embed/shell.rail.projet.json | validation-qualite/preuves/figma/g2-source/scripts/embed/shell.rail.projet.json | 630049012444990c16e52b5461409766efe1302a | 630049012444990c16e52b5461409766efe1302a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/emit_raw_extracts.py | validation-qualite/preuves/figma/g2-source/scripts/emit_raw_extracts.py | 888cdff2828af90077760e0893ce57d5132f7926 | 888cdff2828af90077760e0893ce57d5132f7926 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/finish_all_embeds.py | validation-qualite/preuves/figma/g2-source/scripts/finish_all_embeds.py | 07f31a0057f1ee1fa7852464a0e40b34bbaa3da6 | 07f31a0057f1ee1fa7852464a0e40b34bbaa3da6 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/flat-extract-template.js | validation-qualite/preuves/figma/g2-source/scripts/flat-extract-template.js | c49bf97b767f541fd6d5eb4f3816c061a708562a | c49bf97b767f541fd6d5eb4f3816c061a708562a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/ingest_chunk_file.py | validation-qualite/preuves/figma/g2-source/scripts/ingest_chunk_file.py | 6226b6cb8def18a3d3228064b33c586f089bbaaa | 6226b6cb8def18a3d3228064b33c586f089bbaaa | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/ingest_figma_response.py | validation-qualite/preuves/figma/g2-source/scripts/ingest_figma_response.py | e217f3501625ca20f61b23879f8fa52ffcab922a | e217f3501625ca20f61b23879f8fa52ffcab922a | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/ingest_mcp_payload.py | validation-qualite/preuves/figma/g2-source/scripts/ingest_mcp_payload.py | 1c7fee7de169faacd70920faf6f901f995b58821 | 1c7fee7de169faacd70920faf6f901f995b58821 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/ingest_stdin_embed.py | validation-qualite/preuves/figma/g2-source/scripts/ingest_stdin_embed.py | b0f7ccf435249e3351efa5d842210e4f49a1e95f | b0f7ccf435249e3351efa5d842210e4f49a1e95f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/ingest_tmp_chunks.py | validation-qualite/preuves/figma/g2-source/scripts/ingest_tmp_chunks.py | b61e6d2e93273a4254132e01763fe9841e91384f | b61e6d2e93273a4254132e01763fe9841e91384f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/join_chunk_payload.py | validation-qualite/preuves/figma/g2-source/scripts/join_chunk_payload.py | 26e45000ce114b8e0d8306f46d5247c87ec6f5b6 | 26e45000ce114b8e0d8306f46d5247c87ec6f5b6 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/materialize-raw-extracts.py | validation-qualite/preuves/figma/g2-source/scripts/materialize-raw-extracts.py | fbcb27a6bdfa4473ca87d1352a12252b9f3018ad | fbcb27a6bdfa4473ca87d1352a12252b9f3018ad | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/materialize_mcp_staging.py | validation-qualite/preuves/figma/g2-source/scripts/materialize_mcp_staging.py | a2696436deeeb48ebbc6d548b20a9c3205245365 | a2696436deeeb48ebbc6d548b20a9c3205245365 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/materialize_wrappers.py | validation-qualite/preuves/figma/g2-source/scripts/materialize_wrappers.py | 26ed7b47da5e69c04f8134d8b0db965c8a767687 | 26ed7b47da5e69c04f8134d8b0db965c8a767687 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/mcp_stdin_to_embed.sh | validation-qualite/preuves/figma/g2-source/scripts/mcp_stdin_to_embed.sh | bae693281c5224cafe1a4ebc73795cccc235f1b1 | bae693281c5224cafe1a4ebc73795cccc235f1b1 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/merge_split_extract.py | validation-qualite/preuves/figma/g2-source/scripts/merge_split_extract.py | 86559b3ca15cbad15d528de9aefba63ff19df213 | 86559b3ca15cbad15d528de9aefba63ff19df213 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/persist_figma_dict.py | validation-qualite/preuves/figma/g2-source/scripts/persist_figma_dict.py | e2eaf37770f8d25b405c7e7f6ccd5ade320f63a1 | e2eaf37770f8d25b405c7e7f6ccd5ade320f63a1 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/persist_mcp_chunk.py | validation-qualite/preuves/figma/g2-source/scripts/persist_mcp_chunk.py | bb0dfab57fbcaf3cdab2f00be08eb7efce82c676 | bb0dfab57fbcaf3cdab2f00be08eb7efce82c676 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/persist_mcp_split.py | validation-qualite/preuves/figma/g2-source/scripts/persist_mcp_split.py | 6fa0ac115902e5191b5de592ad97109c7d7f22bd | 6fa0ac115902e5191b5de592ad97109c7d7f22bd | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/persist_mcp_stdin_embed.sh | validation-qualite/preuves/figma/g2-source/scripts/persist_mcp_stdin_embed.sh | bd5bc0c6069d8c8359d887c04113243c53cce7b1 | bd5bc0c6069d8c8359d887c04113243c53cce7b1 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/persist_split_parts.py | validation-qualite/preuves/figma/g2-source/scripts/persist_split_parts.py | 518366d260dcc8cd736b15c763d016ef19bef3dd | 518366d260dcc8cd736b15c763d016ef19bef3dd | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/persist_string_chunks.py | validation-qualite/preuves/figma/g2-source/scripts/persist_string_chunks.py | 738aa7e1882e7c50f8980fe9ee62125102eba02f | 738aa7e1882e7c50f8980fe9ee62125102eba02f | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/rebuild-raw-index.sh | validation-qualite/preuves/figma/g2-source/scripts/rebuild-raw-index.sh | f1349acfd1f553087e67b97e15b82fe708eb90f5 | f1349acfd1f553087e67b97e15b82fe708eb90f5 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/save_all_tmp_payloads.sh | validation-qualite/preuves/figma/g2-source/scripts/save_all_tmp_payloads.sh | d951f56a76d5bd83d9e062688bb31eb118b84722 | d951f56a76d5bd83d9e062688bb31eb118b84722 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/save_json_payload.py | validation-qualite/preuves/figma/g2-source/scripts/save_json_payload.py | 7ee9d4f0f2b129f4bc4afd9e0e65f8e62c4d24c3 | 7ee9d4f0f2b129f4bc4afd9e0e65f8e62c4d24c3 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/save_mcp_batch.py | validation-qualite/preuves/figma/g2-source/scripts/save_mcp_batch.py | 646aa172e87374ddeb6fc5a9a345391a3346af05 | 646aa172e87374ddeb6fc5a9a345391a3346af05 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/save_mcp_cli.py | validation-qualite/preuves/figma/g2-source/scripts/save_mcp_cli.py | 792011e88df08e34a89778a361ca64f2c3e61b13 | 792011e88df08e34a89778a361ca64f2c3e61b13 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/save_mcp_embed.py | validation-qualite/preuves/figma/g2-source/scripts/save_mcp_embed.py | 4b909d5bf7118b131ff9d022c5ab8d7947f90e1d | 4b909d5bf7118b131ff9d022c5ab8d7947f90e1d | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/save_mcp_from_file.py | validation-qualite/preuves/figma/g2-source/scripts/save_mcp_from_file.py | 5b4f2083611d9c38e5934153bf9e995ede90a5e1 | 5b4f2083611d9c38e5934153bf9e995ede90a5e1 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/split_and_save_mcp.py | validation-qualite/preuves/figma/g2-source/scripts/split_and_save_mcp.py | 2ed6c643035c467dd61d2fba718e993a15446acf | 2ed6c643035c467dd61d2fba718e993a15446acf | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/store_chunk_from_mcp_json.py | validation-qualite/preuves/figma/g2-source/scripts/store_chunk_from_mcp_json.py | 4e79a80611dde85d400e1a84d70b13f1c406597e | 4e79a80611dde85d400e1a84d70b13f1c406597e | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/verify-g2-pack.sh | validation-qualite/preuves/figma/g2-source/scripts/verify-g2-pack.sh | a7abf90c08d41f52c306009d347b84609a2b4640 | a7abf90c08d41f52c306009d347b84609a2b4640 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/g2-source/scripts/write_embed.py | validation-qualite/preuves/figma/g2-source/scripts/write_embed.py | 282a6a49db3259435436ed295b73c6c294b9af40 | 282a6a49db3259435436ed295b73c6c294b9af40 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/incident-postmerge-pilotage-ci-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/incident-postmerge-pilotage-ci-2026-11-08.md | cda5a8f1ce3f44ff5cdbee18b372932b0e783873 | cda5a8f1ce3f44ff5cdbee18b372932b0e783873 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/l3-handoff-g4-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/l3-handoff-g4-2026-11-08.md | bbb05deca2e6755a41d723f70c27cd81c1081a7d | bbb05deca2e6755a41d723f70c27cd81c1081a7d | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/pr-readiness-g4-29535d07-2026-11-08.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/pr-readiness-g4-29535d07-2026-11-08.md | d392eba8b9000728d5352a2071df0978af86561b | d392eba8b9000728d5352a2071df0978af86561b | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md | 27fedd500ed5377a48fd36650cb996109b5ab2f9 | 95dd6a25ed587dee3bd69a77dda0414bbb1c6441 | REWRITTEN |
| construction/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md | 926ce8a5e9578b86c61e4409f3ffb20987a8f373 | 926ce8a5e9578b86c61e4409f3ffb20987a8f373 | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/qualification.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md | 99d8130a42ee6812a6567cc6dd477c81673e628e | ad2c85fdf855040e63e2ad94e7d388836267a6b1 | REWRITTEN |
| construction/convergence-ux-parcours-pilote-nora/revue-gates-g2-g3.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/revue-gates-g2-g3.md | 4f52302dc005475e1d3e673fe8594d4a8a05056e | 4f52302dc005475e1d3e673fe8594d4a8a05056e | IDENTICAL |
| construction/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md | construction/historique-livraisons/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md | 240a2291ae92e05050f8b99719e1b667c078b6c3 | 7ca1d787a1e0bf42ef933b12797e9ee45812770a | REWRITTEN |
| construction/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md | ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md | dec3d6851d515c8885d9cd56a787b64e15f18aaf | f06d9c18e2d52537054130222615f1951c76e8ac | REWRITTEN |
| construction/convergence-ux-ui-globale/contrat-technique-journal.md | architecture-technique/parcours-projet/contrat-technique-journal.md | 49aafdcd1dbfdec669f85f8f3bf83187113f8bd2 | e11d8c8495b2fccd52d665701b6cfbb8ee0de630 | REWRITTEN |
| construction/convergence-ux-ui-globale/contrat-technique-travail-avec-nora.md | architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md | 574a582bc0f15252b66a43169d017a32cdc333eb | 2b91696aa9cdf2d5e7e8ccaf89658ce1d390f856 | REWRITTEN |
| construction/convergence-ux-ui-globale/documents-contrat-realisation.md | ux-ui/contrats-visuels/convergence-ux-ui-globale/documents-contrat-realisation.md | faf26da775005e8805b67374f756f4745953a2ac | d8313a986bf14b076974dbd2265af9f009a90281 | REWRITTEN |
| construction/convergence-ux-ui-globale/documents-diagnostic-convergence.md | validation-qualite/revues/convergence-ux-ui-globale/documents-diagnostic-convergence.md | 6f0fcce233474cbe08d8f57b8570f88282564275 | 6f0fcce233474cbe08d8f57b8570f88282564275 | IDENTICAL |
| construction/convergence-ux-ui-globale/ensemble-06-documents-journal-reprise.md | construction/chantiers-actifs/convergence-ux-ui-globale/ensemble-06-documents-journal-reprise.md | 59a0b5854867274bbaf284f537ed0bbcdf5297ea | 59a0b5854867274bbaf284f537ed0bbcdf5297ea | IDENTICAL |
| construction/convergence-ux-ui-globale/ensemble-06-statut-sortie-contrats-20261120.md | validation-qualite/revues/convergence-ux-ui-globale/ensemble-06-statut-sortie-contrats-20261120.md | 5ae1fdb21ca9a74ee806a0ce017864cbdf56678b | 5ae1fdb21ca9a74ee806a0ce017864cbdf56678b | IDENTICAL |
| construction/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md | construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md | 25ac18f563f267369a9578e7871170d579551286 | 25ac18f563f267369a9578e7871170d579551286 | IDENTICAL |
| construction/convergence-ux-ui-globale/ensemble-07-dossier-architecture-fonctionnelle-technique-candidat.md | architecture-technique/parcours-projet/ensemble-07-dossier-architecture-fonctionnelle-technique-candidat.md | 8674dd329d544da34711c0255ae58ffa8faf4f07 | 7b160ef1903d375ef5855f5faa397bd2b9c42536 | REWRITTEN |
| construction/convergence-ux-ui-globale/ensemble-07-projet-trajectoire-conception-fonctionnelle-contrat-ux.md | ux-ui/contrats-visuels/convergence-ux-ui-globale/ensemble-07-projet-trajectoire-conception-fonctionnelle-contrat-ux.md | c3894ea98e20bb2bd6db44486560410cf6df13cd | c4bf37068bef4a00940ae367493735384641ed6e | REWRITTEN |
| construction/convergence-ux-ui-globale/grammaire-visuelle-conversationnelle/01-cadrage-vision-produit.md | ux-ui/contrats-visuels/grammaire-visuelle-conversationnelle/01-cadrage-vision-produit.md | f6fbfdfca0795a307f8101860d831073ebd2d3f6 | d85e4fcafeb1f7c3d783a917571d1dc240ce4451 | REWRITTEN |
| construction/convergence-ux-ui-globale/grammaire-visuelle-conversationnelle/02-conception-fonctionnelle-ux.md | ux-ui/contrats-visuels/grammaire-visuelle-conversationnelle/02-conception-fonctionnelle-ux.md | 31840aedda5c668f80fa1329709af3997455bf27 | 2bc14e9a0dfb5b38135fc086f046d766a0031d7d | REWRITTEN |
| construction/convergence-ux-ui-globale/grammaire-visuelle-conversationnelle/03-architecture-solution-technique.md | architecture-technique/nora/grammaire-visuelle-conversationnelle/03-architecture-solution-technique.md | 8dae26fca78095ec0fb6bcda6ee2a6efddaf45ac | 60c1c18de4ba07274585890229e2ea6acf0d7658 | REWRITTEN |
| construction/convergence-ux-ui-globale/grammaire-visuelle-conversationnelle/04-qualification-architecture-remplacement-e05.md | architecture-technique/nora/grammaire-visuelle-conversationnelle/04-qualification-architecture-remplacement-e05.md | dc00da23f53abafc4a7042b65b85396e65d7f248 | e4012a42469323bf43a57c20faa610c8c1e39ca7 | REWRITTEN |
| construction/convergence-ux-ui-globale/grammaire-visuelle-conversationnelle/05-contrat-composition-nora-studio.md | ux-ui/contrats-visuels/grammaire-visuelle-conversationnelle/05-contrat-composition-nora-studio.md | dc38c4b6c9f000d7aa1e3f2f209d67def9f28eba | f5af498eae821f232848fe25d8d9af221c202a31 | REWRITTEN |
| construction/convergence-ux-ui-globale/grammaire-visuelle-conversationnelle/06-matrice-convergence-vision-realisation.md | validation-qualite/qualification-integree/grammaire-visuelle-conversationnelle/06-matrice-convergence-vision-realisation.md | f9ff184ee6afe7615f13b4abdeaa28308cc0a6b0 | 249322992b68536291716737d7baaa00a1a2349d | REWRITTEN |
| construction/convergence-ux-ui-globale/grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md | validation-qualite/qualification-integree/grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md | 3f9b64c22d772b41d6e4329c33c9f41c4fb8cde8 | 09d251f55536718ffd7c3f9090b639e9b765ec50 | REWRITTEN |
| construction/convergence-ux-ui-globale/journal-contrat-fonctionnel-ux-candidat.md | ux-ui/contrats-visuels/convergence-ux-ui-globale/journal-contrat-fonctionnel-ux-candidat.md | ddc765705b806150fa82a69966bc3bfb36a555bc | 10b05b3a926722f58fe8b497f82b6ce543668d80 | REWRITTEN |
| construction/convergence-ux-ui-globale/journal-matrice-convergence-vision-realisation.md | validation-qualite/revues/convergence-ux-ui-globale/journal-matrice-convergence-vision-realisation.md | 9c2da65ccc13a5ee4d8faa6d50b8e66c59d77d11 | 557967a7f648b7306dc12390e4f012c9c7798c7b | REWRITTEN |
| construction/convergence-ux-ui-globale/portefeuille/as-built-portefeuille-personnel.md | construction/as-built/convergence-ux-ui-globale/portefeuille/as-built-portefeuille-personnel.md | 81fe88ec9debc80904c0d7bbb166a72b34261603 | 81fe88ec9debc80904c0d7bbb166a72b34261603 | IDENTICAL |
| construction/convergence-ux-ui-globale/registre-central-revues.md | validation-qualite/revues/convergence-ux-ui-globale/registre-central-revues.md | e91125deacd6163cd0b3a6d03220569939c7c0c8 | bf6d7f4eb2f965566d8d5b7e5bd1deefdeb4778d | REWRITTEN |
| construction/delivery-history.md | construction/delivery-history.md | d0341f85d835eebaf8f50fdf5f4b72af29063693 | e25cbbd18a565cf2eeb9c7d48b35efddfdce5e6b | REWRITTEN |
| construction/dossier-preparation-qualification-integree.md | validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md | a37074e2d87a2cf3fe195a78a1557b973a775c76 | 278a9493c5796dc9df055db155af378bc906c2bf | REWRITTEN |
| construction/ensemble-05-recette-candidate-manifest.md | exploitation/manifestes/ensemble-05-recette-candidate-manifest.md | e84de26e6aea74116566585d011653c0168b4db3 | e84de26e6aea74116566585d011653c0168b4db3 | IDENTICAL |
| construction/ensemble-05-recette-prep-manifest.md | exploitation/manifestes/ensemble-05-recette-prep-manifest.md | 37e0684916574e385376e6efe9de85adbddf4b32 | 37e0684916574e385376e6efe9de85adbddf4b32 | IDENTICAL |
| construction/ensemble-06-journal-recette-manifest.md | exploitation/manifestes/ensemble-06-journal-recette-manifest.md | b7f1b9d0e5bbed31371b86d45baf897c00746bc4 | b7f1b9d0e5bbed31371b86d45baf897c00746bc4 | IDENTICAL |
| construction/ensemble-06-recette-manifest-20261120.md | exploitation/manifestes/ensemble-06-recette-manifest-20261120.md | 11b617ea15da1e52c81dd381de2addba324749d8 | 11b617ea15da1e52c81dd381de2addba324749d8 | IDENTICAL |
| construction/ensemble-08-git-et-publications/PROVENANCE-contrats-e08.md | construction/ensemble-08-git-et-publications/PROVENANCE-contrats-e08.md | baf83bac9a276cb25aa90f883e2fe801ac483798 | baf83bac9a276cb25aa90f883e2fe801ac483798 | IDENTICAL |
| construction/ensemble-08-git-et-publications/as-built.md | construction/ensemble-08-git-et-publications/as-built.md | e5c4c03ed3509d6c754b4abccede282cc3eeac2a | e5c4c03ed3509d6c754b4abccede282cc3eeac2a | IDENTICAL |
| construction/ensemble-08-git-et-publications/asis-capacite-a-d9.md | construction/ensemble-08-git-et-publications/asis-capacite-a-d9.md | f8e007a80eac91d739347c0f13f49129af447927 | f8e007a80eac91d739347c0f13f49129af447927 | IDENTICAL |
| construction/ensemble-08-git-et-publications/asis-capacite-b-nora-d6.md | construction/ensemble-08-git-et-publications/asis-capacite-b-nora-d6.md | 655837771dcfb20523a85ca92b3872abbb926347 | 655837771dcfb20523a85ca92b3872abbb926347 | IDENTICAL |
| construction/ensemble-08-git-et-publications/asis-contrats-matrice.md | construction/ensemble-08-git-et-publications/asis-contrats-matrice.md | 39b09663ccb6b3ba7a9df3e71170fc8595e02285 | 39b09663ccb6b3ba7a9df3e71170fc8595e02285 | IDENTICAL |
| construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md | construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md | 32e3de32c68f72d5ed6cdde8e960405ef6b52617 | 32e3de32c68f72d5ed6cdde8e960405ef6b52617 | IDENTICAL |
| construction/ensemble-08-git-et-publications/contrat-visuel-figma-11-17-apercu-indisponible.md | construction/ensemble-08-git-et-publications/contrat-visuel-figma-11-17-apercu-indisponible.md | fe3dfeadbab8971ca508679027fead34201cf056 | fe3dfeadbab8971ca508679027fead34201cf056 | IDENTICAL |
| construction/ensemble-08-git-et-publications/env01-recette-preflight.md | construction/ensemble-08-git-et-publications/env01-recette-preflight.md | e061e3b07cae318dad6e805bd3d20f109f2ce14f | e061e3b07cae318dad6e805bd3d20f109f2ce14f | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/11.06-integrations-github-connected.png | construction/ensemble-08-git-et-publications/figma-evidence/11.06-integrations-github-connected.png | 843d2bbce5892c62a6522cd0174a6e9ea367d4db | 843d2bbce5892c62a6522cd0174a6e9ea367d4db | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/11.06-integrations-github-connected.png.sha256 | construction/ensemble-08-git-et-publications/figma-evidence/11.06-integrations-github-connected.png.sha256 | d5c5ba8fa8c420369ca8c5ebdd1c80e595348519 | d5c5ba8fa8c420369ca8c5ebdd1c80e595348519 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/finalisation-11.06-g5-matrix.md | construction/ensemble-08-git-et-publications/figma-evidence/finalisation-11.06-g5-matrix.md | 0dde309ffd21f7a573564a44cf7e6d723592f43d | 0dde309ffd21f7a573564a44cf7e6d723592f43d | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/g5-exit-matrix.md | construction/ensemble-08-git-et-publications/figma-evidence/g5-exit-matrix.md | 4fa9b26d43f0e68d320ca58a563429a4efd9e8bb | 4fa9b26d43f0e68d320ca58a563429a4efd9e8bb | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/manifeste-l0-l1.md | construction/ensemble-08-git-et-publications/figma-evidence/manifeste-l0-l1.md | 68be17dde6fee31e47ee4f5cc1316ad49af29946 | 68be17dde6fee31e47ee4f5cc1316ad49af29946 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png-oracle-exit/figma-11.04-pubs-1680x970.png | construction/ensemble-08-git-et-publications/figma-evidence/png-oracle-exit/figma-11.04-pubs-1680x970.png | c9218344cd8960235613cf0f5ae1932d50c45b58 | c9218344cd8960235613cf0f5ae1932d50c45b58 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png-oracle-exit/figma-11.07-disconnect-1680x970.png | construction/ensemble-08-git-et-publications/figma-evidence/png-oracle-exit/figma-11.07-disconnect-1680x970.png | dfcdd4908c8ed1fe190cab7738d39429fc2771a1 | dfcdd4908c8ed1fe190cab7738d39429fc2771a1 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.01-empty-1093-9.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.01-empty-1093-9.png | 2d9d54a50b61f9aa150164d11b86dcc84c14e71c | 2d9d54a50b61f9aa150164d11b86dcc84c14e71c | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.02-multi-1094-71.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.02-multi-1094-71.png | 993b4125515fa66512a11691e14e8e4c9a75ff3e | 993b4125515fa66512a11691e14e8e4c9a75ff3e | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.03-explorer-1094-172.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.03-explorer-1094-172.png | 5060114a06aa9e256223c57ce8565f623b4555d0 | 5060114a06aa9e256223c57ce8565f623b4555d0 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.04-pubs-1094-310.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.04-pubs-1094-310.png | 300b0993aa00b4d538194d2688ceac4aa5e52944 | 300b0993aa00b4d538194d2688ceac4aa5e52944 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.05-enlarge-1094-422.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.05-enlarge-1094-422.png | 3212edb909fed642e0ac111443d662e056fd9689 | 3212edb909fed642e0ac111443d662e056fd9689 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.06-connected-1095-339.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.06-connected-1095-339.png | 006c992a8e65e1cc7e7daf183ad92d90c84f16b9 | 006c992a8e65e1cc7e7daf183ad92d90c84f16b9 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.07-disconnect-1095-390.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.07-disconnect-1095-390.png | c68499e909c9bb3d37ea4880e52320e5aa908bee | c68499e909c9bb3d37ea4880e52320e5aa908bee | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.13-remove-1096-752.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.13-remove-1096-752.png | 4af6b4948796b8e54e420c041e8c748a778babd3 | 4af6b4948796b8e54e420c041e8c748a778babd3 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.14-unavailable-1096-841.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.14-unavailable-1096-841.png | d586d1aa6d1e582592ff46a1bd07174b71f05aee | d586d1aa6d1e582592ff46a1bd07174b71f05aee | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.15-compact-1098-791.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.15-compact-1098-791.png | 1757432c5a6bd6fafcc8abdccb23bc271287b610 | 1757432c5a6bd6fafcc8abdccb23bc271287b610 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/png/11.16-mobile-1098-841.png | construction/ensemble-08-git-et-publications/figma-evidence/png/11.16-mobile-1098-841.png | dcb907c04a7c45fae2ca69aa78b470f851330add | dcb907c04a7c45fae2ca69aa78b470f851330add | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/post-uat-01-l0-l2.md | construction/ensemble-08-git-et-publications/figma-evidence/post-uat-01-l0-l2.md | 601ebd7f62fc54289efde503344fa99940ebf984 | 601ebd7f62fc54289efde503344fa99940ebf984 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/post-uat-02-11.06-mapping.md | construction/ensemble-08-git-et-publications/figma-evidence/post-uat-02-11.06-mapping.md | 6a1f42b0165675246077c0b45658f587a89e9674 | 6a1f42b0165675246077c0b45658f587a89e9674 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-dom-measures.json | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-dom-measures.json | aa61a1444ec3a526cc3fa9bb07d73761feee5627 | aa61a1444ec3a526cc3fa9bb07d73761feee5627 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-1280x970.png | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-1280x970.png | 712564616be0481d2d3426d7a923e8621e1c7d12 | 712564616be0481d2d3426d7a923e8621e1c7d12 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-1680x970-zoom200.png | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-1680x970-zoom200.png | 1a676a3c75956dcee9745f1af3678adbb4162724 | 1a676a3c75956dcee9745f1af3678adbb4162724 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-1680x970.png | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-1680x970.png | 6b6cc44892e03d26d557932bb16840169b4884c8 | 6b6cc44892e03d26d557932bb16840169b4884c8 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-320x568.png | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-320x568.png | 0059b87507e1503c31e181edfd63499992781ffa | 0059b87507e1503c31e181edfd63499992781ffa | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-390x844.png | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.06-integrations-390x844.png | a160222346d0d0f3eb94cdfd6f68f5c60aa1fe72 | a160222346d0d0f3eb94cdfd6f68f5c60aa1fe72 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.07-disconnect-confirm-1680x970.png | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.07-disconnect-confirm-1680x970.png | 9413c8bef72e97299a16a599c6638cfeb568fe2e | 9413c8bef72e97299a16a599c6638cfeb568fe2e | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.07-dom-measures.json | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-11.07-dom-measures.json | 7a0e335d398719990e10148108d0a6e0af3368b8 | 7a0e335d398719990e10148108d0a6e0af3368b8 | IDENTICAL |
| construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-integrations-final-1680x970.png | construction/ensemble-08-git-et-publications/figma-evidence/runtime/runtime-integrations-final-1680x970.png | 2822bae82953cbb3a2d923c01b63f86cdff5edeb | 2822bae82953cbb3a2d923c01b63f86cdff5edeb | IDENTICAL |
| construction/ensemble-08-git-et-publications/impl-report-capacite-a.md | construction/ensemble-08-git-et-publications/impl-report-capacite-a.md | 1defedb4f43751ed252de0194ac3cca13f35bdca | 1defedb4f43751ed252de0194ac3cca13f35bdca | IDENTICAL |
| construction/ensemble-08-git-et-publications/impl-report-capacite-b.md | construction/ensemble-08-git-et-publications/impl-report-capacite-b.md | c0e61e9436a704989282f787c8e98b5436e25f31 | c0e61e9436a704989282f787c8e98b5436e25f31 | IDENTICAL |
| construction/ensemble-08-git-et-publications/manifeste-cutover-recette-e07-plus-e08.md | construction/ensemble-08-git-et-publications/manifeste-cutover-recette-e07-plus-e08.md | 73e310cdf89fce905bae2243a00e93199f674a4e | 73e310cdf89fce905bae2243a00e93199f674a4e | IDENTICAL |
| construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md | construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md | 8dabfbb568e2f7a9d006e63edcded8ef92411815 | 8dabfbb568e2f7a9d006e63edcded8ef92411815 | IDENTICAL |
| construction/ensemble-08-git-et-publications/matrice-couverture-acceptation-a-b-s.md | construction/ensemble-08-git-et-publications/matrice-couverture-acceptation-a-b-s.md | 6a5b406873cdc3202bbb0b79cc07b4eed9c29179 | 6a5b406873cdc3202bbb0b79cc07b4eed9c29179 | IDENTICAL |
| construction/ensemble-08-git-et-publications/proofs/figma-11-17-apercu-indisponible.png | construction/ensemble-08-git-et-publications/proofs/figma-11-17-apercu-indisponible.png | af57a7650687d847e328ba353bc7f2c25edc5b46 | af57a7650687d847e328ba353bc7f2c25edc5b46 | IDENTICAL |
| construction/ensemble-08-git-et-publications/proofs/runtime-dev-preview-markdown-nominal.png | construction/ensemble-08-git-et-publications/proofs/runtime-dev-preview-markdown-nominal.png | f2ee3df36947961c5a9663771cc65e0fa7ca1a3f | f2ee3df36947961c5a9663771cc65e0fa7ca1a3f | IDENTICAL |
| construction/ensemble-08-git-et-publications/proofs/runtime-dev-preview-unavailable-pdf.png | construction/ensemble-08-git-et-publications/proofs/runtime-dev-preview-unavailable-pdf.png | f562d9280bb85bfba77f4c5808def41f88831400 | f562d9280bb85bfba77f4c5808def41f88831400 | IDENTICAL |
| construction/ensemble-08-git-et-publications/recette-acceptation-partielle-2026-11-22.md | construction/ensemble-08-git-et-publications/recette-acceptation-partielle-2026-11-22.md | 2517c69ac1b214010a7153d7d9f1d96034acb68a | 2517c69ac1b214010a7153d7d9f1d96034acb68a | IDENTICAL |
| construction/evidence/ml5-e3-20261127/01-typography-table.png | construction/evidence/ml5-e3-20261127/01-typography-table.png | c6b16f95b7b71ea41b3b57ed1b9adb5a28e17bdd | c6b16f95b7b71ea41b3b57ed1b9adb5a28e17bdd | IDENTICAL |
| construction/evidence/ml5-e3-20261127/f1-rail-personal.json | construction/evidence/ml5-e3-20261127/f1-rail-personal.json | 8310f0a2197191c07d0cb39cac50c18a1ae89e5a | 8310f0a2197191c07d0cb39cac50c18a1ae89e5a | IDENTICAL |
| construction/evidence/ml5-e3-20261127/f1-rail-project.json | construction/evidence/ml5-e3-20261127/f1-rail-project.json | 7929a21fef0c0aac12cfa96aeafd29009bdd6a13 | 7929a21fef0c0aac12cfa96aeafd29009bdd6a13 | IDENTICAL |
| construction/evidence/ml5-e3-20261127/figma-1405-610-panel.png | construction/evidence/ml5-e3-20261127/figma-1405-610-panel.png | 3a26e1987c8f4bb7e6cb7408471a346c5e5715b9 | 3a26e1987c8f4bb7e6cb7408471a346c5e5715b9 | IDENTICAL |
| construction/evidence/ml5-e3-20261127/figma-700-39-travail.png | construction/evidence/ml5-e3-20261127/figma-700-39-travail.png | 825f2579fcb6239ca06042b11beecfdb3f17dd98 | 825f2579fcb6239ca06042b11beecfdb3f17dd98 | IDENTICAL |
| construction/evidence/ml5-e3-20261127/figma-runtime-compare.md | construction/evidence/ml5-e3-20261127/figma-runtime-compare.md | 8360309ba995dcc01d2b63c0ace5f8976ce469e1 | 8360309ba995dcc01d2b63c0ace5f8976ce469e1 | IDENTICAL |
| construction/evidence/ml5-e3-20261127/runtime-panel-recents.png | construction/evidence/ml5-e3-20261127/runtime-panel-recents.png | e82c40a59827f33e37e025bf5133b61162f6a501 | e82c40a59827f33e37e025bf5133b61162f6a501 | IDENTICAL |
| construction/evidence/ml5-e3-20261127/runtime-portfolio-rail.png | construction/evidence/ml5-e3-20261127/runtime-portfolio-rail.png | 627192180d6c598c6e872175cc96a0b0e9916bc8 | 627192180d6c598c6e872175cc96a0b0e9916bc8 | IDENTICAL |
| construction/evidence/ml5-e3-20261127/runtime-rail-settings.png | construction/evidence/ml5-e3-20261127/runtime-rail-settings.png | d253bfd8db9ad6a3c994456be57ceb01b77e7010 | d253bfd8db9ad6a3c994456be57ceb01b77e7010 | IDENTICAL |
| construction/evidence/ml5-e3-20261127/runtime-travail-full.png | construction/evidence/ml5-e3-20261127/runtime-travail-full.png | 60f2e25a0fa44ac2b8591b4d353b4b8163e9dfe8 | 60f2e25a0fa44ac2b8591b4d353b4b8163e9dfe8 | IDENTICAL |
| construction/evidence/ml5-e3-20261127/sas-nonreg.json | construction/evidence/ml5-e3-20261127/sas-nonreg.json | 22e927dc3b8d314e8c43131b15afc1084059b8fc | 22e927dc3b8d314e8c43131b15afc1084059b8fc | IDENTICAL |
| construction/evidence/ml5-e3-20261127/typography-measures.json | construction/evidence/ml5-e3-20261127/typography-measures.json | 8b0af06ac8eb5f064248addfb11448a825f7a5a5 | 8b0af06ac8eb5f064248addfb11448a825f7a5a5 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/c01-during-dictation.png | construction/evidence/ml5-e4-20261127/c01-during-dictation.png | 2820882e65321d1d6a094cd684838587abbaa811 | 2820882e65321d1d6a094cd684838587abbaa811 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/composer-extended.png | construction/evidence/ml5-e4-20261127/composer-extended.png | 4c0c95e7c63a8b2c579c5e7e597d624ac6db3982 | 4c0c95e7c63a8b2c579c5e7e597d624ac6db3982 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/composer-idle-mic.png | construction/evidence/ml5-e4-20261127/composer-idle-mic.png | 0b7880cbd89ad65e4a39076a7106b922845dc036 | 0b7880cbd89ad65e4a39076a7106b922845dc036 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/composer-short.png | construction/evidence/ml5-e4-20261127/composer-short.png | 3ce6035019339bb3f7589a4ae6dfc74f9db74dc8 | 3ce6035019339bb3f7589a4ae6dfc74f9db74dc8 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/f1-rail-project.json | construction/evidence/ml5-e4-20261127/f1-rail-project.json | 7929a21fef0c0aac12cfa96aeafd29009bdd6a13 | 7929a21fef0c0aac12cfa96aeafd29009bdd6a13 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/figma-runtime-compare.md | construction/evidence/ml5-e4-20261127/figma-runtime-compare.md | f88a3746c37eaeacb7833f8256cd93bb1c766288 | f88a3746c37eaeacb7833f8256cd93bb1c766288 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/ml3-dict-harness.png | construction/evidence/ml5-e4-20261127/ml3-dict-harness.png | 506ff9297779d194752e8181dabc9b108f833ede | 506ff9297779d194752e8181dabc9b108f833ede | IDENTICAL |
| construction/evidence/ml5-e4-20261127/rail-1280x720-detail.json | construction/evidence/ml5-e4-20261127/rail-1280x720-detail.json | 4519b9ddf5bfb97d0f88ae6c564adee0ca8f7f40 | 4519b9ddf5bfb97d0f88ae6c564adee0ca8f7f40 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/rail-1280x720-hit.json | construction/evidence/ml5-e4-20261127/rail-1280x720-hit.json | 8fdfdd138bc58a45c0516d15808aa46cb262921e | 8fdfdd138bc58a45c0516d15808aa46cb262921e | IDENTICAL |
| construction/evidence/ml5-e4-20261127/rail-1280x720-measure.json | construction/evidence/ml5-e4-20261127/rail-1280x720-measure.json | affba2a81b2b0a0f0c2fc1db529271d2dee33574 | affba2a81b2b0a0f0c2fc1db529271d2dee33574 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/rail-1280x720-overlap.json | construction/evidence/ml5-e4-20261127/rail-1280x720-overlap.json | d4a71879c9885a86792771b6c61aad3e3bfcae3e | d4a71879c9885a86792771b6c61aad3e3bfcae3e | IDENTICAL |
| construction/evidence/ml5-e4-20261127/runtime-panel-recents.png | construction/evidence/ml5-e4-20261127/runtime-panel-recents.png | e82c40a59827f33e37e025bf5133b61162f6a501 | e82c40a59827f33e37e025bf5133b61162f6a501 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/runtime-travail-1280x720.png | construction/evidence/ml5-e4-20261127/runtime-travail-1280x720.png | a3598e29ade48b03b3ed28bb2467b0f2438285c0 | a3598e29ade48b03b3ed28bb2467b0f2438285c0 | IDENTICAL |
| construction/evidence/ml5-e4-20261127/runtime-travail-full.png | construction/evidence/ml5-e4-20261127/runtime-travail-full.png | a3598e29ade48b03b3ed28bb2467b0f2438285c0 | a3598e29ade48b03b3ed28bb2467b0f2438285c0 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/browser/e5-panel-recents-state.json | construction/evidence/ml5-e5-20261127/browser/e5-panel-recents-state.json | bd6cf2055fd8561e264dd728f59383ce0a7bc4d0 | bd6cf2055fd8561e264dd728f59383ce0a7bc4d0 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/browser/e5-panel-recents-state.png | construction/evidence/ml5-e5-20261127/browser/e5-panel-recents-state.png | e82c40a59827f33e37e025bf5133b61162f6a501 | e82c40a59827f33e37e025bf5133b61162f6a501 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/browser/e5-rail-results-1280x720.png | construction/evidence/ml5-e5-20261127/browser/e5-rail-results-1280x720.png | e2e40e8ee9cb2e93b3de65659c227f1a65daf833 | e2e40e8ee9cb2e93b3de65659c227f1a65daf833 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/browser/e5-rail-results-hit.json | construction/evidence/ml5-e5-20261127/browser/e5-rail-results-hit.json | 4c2b35be461b08a9f28f8ed853f367d4838868b3 | 4c2b35be461b08a9f28f8ed853f367d4838868b3 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/browser/e5-sas-composer.json | construction/evidence/ml5-e5-20261127/browser/e5-sas-composer.json | a18b4f9fca8fa364437efca1498000b363df93a7 | a18b4f9fca8fa364437efca1498000b363df93a7 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/browser/e5-sas-composer.png | construction/evidence/ml5-e5-20261127/browser/e5-sas-composer.png | d303feb32580e60f736c276b642ca821464a8003 | d303feb32580e60f736c276b642ca821464a8003 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/gate-a-technical-candidate.md | construction/evidence/ml5-e5-20261127/gate-a-technical-candidate.md | 6381c04fbf6049759646a24a48c258694cdbc1f6 | 6381c04fbf6049759646a24a48c258694cdbc1f6 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/local-delta-stat.txt | construction/evidence/ml5-e5-20261127/local-delta-stat.txt | 55c2f5f53a926412444b83f532784284f2c5702c | 55c2f5f53a926412444b83f532784284f2c5702c | IDENTICAL |
| construction/evidence/ml5-e5-20261127/local-delta.sha256 | construction/evidence/ml5-e5-20261127/local-delta.sha256 | 38e9f5feae6aebeeaeaa307626a5b61f99afd7a8 | 38e9f5feae6aebeeaeaa307626a5b61f99afd7a8 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/local-status.txt | construction/evidence/ml5-e5-20261127/local-status.txt | b33de90842454c188e5c8bf382d7dce2c8f7c36f | b33de90842454c188e5c8bf382d7dce2c8f7c36f | IDENTICAL |
| construction/evidence/ml5-e5-20261127/pg-historical-failures-reconciliation.md | construction/evidence/ml5-e5-20261127/pg-historical-failures-reconciliation.md | f5d75e83cb06d92ba8e2f36a02256405a0c25ace | f5d75e83cb06d92ba8e2f36a02256405a0c25ace | IDENTICAL |
| construction/evidence/ml5-e5-20261127/plan-rejeu-recette-live.md | construction/evidence/ml5-e5-20261127/plan-rejeu-recette-live.md | 7efa18c71910d0d48ea7b208117bd12f4dfcd8f8 | 7efa18c71910d0d48ea7b208117bd12f4dfcd8f8 | IDENTICAL |
| construction/evidence/ml5-e5-20261127/recette-candidate-manifest.md | construction/evidence/ml5-e5-20261127/recette-candidate-manifest.md | d94ea39019d0dfca22278d6c16b66a3e8dc1010f | d94ea39019d0dfca22278d6c16b66a3e8dc1010f | IDENTICAL |
| construction/evidence/ml5-e5-20261127/validations-summary.md | construction/evidence/ml5-e5-20261127/validations-summary.md | d64f999902320a2dde91d330a9a734179c9eb3e8 | d64f999902320a2dde91d330a9a734179c9eb3e8 | IDENTICAL |
| construction/evidence/realization-contract-ux/comparaison-runtime.md | construction/evidence/realization-contract-ux/comparaison-runtime.md | 69a4e2225f4761b59745ba55412e8e17e2f8a065 | 69a4e2225f4761b59745ba55412e8e17e2f8a065 | IDENTICAL |
| construction/evidence/realization-contract-ux/contrat-visuel.md | construction/evidence/realization-contract-ux/contrat-visuel.md | f88d3dc3e8d9a8acbaea78818d8e6b84553cb440 | f88d3dc3e8d9a8acbaea78818d8e6b84553cb440 | IDENTICAL |
| construction/evidence/realization-contract-ux/figma/12.01.png | construction/evidence/realization-contract-ux/figma/12.01.png | f02a0860191b1b4defb94c47da2b24e7039b6db0 | f02a0860191b1b4defb94c47da2b24e7039b6db0 | IDENTICAL |
| construction/evidence/realization-contract-ux/figma/12.02.png | construction/evidence/realization-contract-ux/figma/12.02.png | 1335fd4a1889267914ce2663e97321b187a319f6 | 1335fd4a1889267914ce2663e97321b187a319f6 | IDENTICAL |
| construction/evidence/realization-contract-ux/figma/12.03.png | construction/evidence/realization-contract-ux/figma/12.03.png | e2680687a1aadf6af05cfc14607cabda0c3c3c8c | e2680687a1aadf6af05cfc14607cabda0c3c3c8c | IDENTICAL |
| construction/evidence/realization-contract-ux/figma/12.04.png | construction/evidence/realization-contract-ux/figma/12.04.png | f536e03f6eefc55bd20cff74126fea6a62cbd1f6 | f536e03f6eefc55bd20cff74126fea6a62cbd1f6 | IDENTICAL |
| construction/evidence/realization-contract-ux/figma/12.05.png | construction/evidence/realization-contract-ux/figma/12.05.png | 38f13de178486fd6215ed36f9b4f8f43f2ae655c | 38f13de178486fd6215ed36f9b4f8f43f2ae655c | IDENTICAL |
| construction/evidence/realization-contract-ux/figma/12.14.png | construction/evidence/realization-contract-ux/figma/12.14.png | 490842cca2474d03aac50ff318bd3896a915e44b | 490842cca2474d03aac50ff318bd3896a915e44b | IDENTICAL |
| construction/evidence/realization-contract-ux/figma/12.15.png | construction/evidence/realization-contract-ux/figma/12.15.png | 379305bd10a568e3c8bd2ebe463551258dfd1026 | 379305bd10a568e3c8bd2ebe463551258dfd1026 | IDENTICAL |
| construction/evidence/realization-contract-ux/figma/12.16.png | construction/evidence/realization-contract-ux/figma/12.16.png | 6a8149067e8a2f6993cfe6ab5858ad125f0ac17d | 6a8149067e8a2f6993cfe6ab5858ad125f0ac17d | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/12.01-nora.png | construction/evidence/realization-contract-ux/runtime/12.01-nora.png | 45ed157b08abd64375e68c961ca5d0157d063eb1 | 45ed157b08abd64375e68c961ca5d0157d063eb1 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/12.03-d6.png | construction/evidence/realization-contract-ux/runtime/12.03-d6.png | 9690715e9196e6aac33c27e9a847cee70f960d31 | 9690715e9196e6aac33c27e9a847cee70f960d31 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/12.04-tree.png | construction/evidence/realization-contract-ux/runtime/12.04-tree.png | 3537f727c529fb70638e52c6db2b6e4c917b8018 | 3537f727c529fb70638e52c6db2b6e4c917b8018 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/12.05-inspection.png | construction/evidence/realization-contract-ux/runtime/12.05-inspection.png | 609a8bda8d289bf9f2edfe4641c6f07db30723c9 | 609a8bda8d289bf9f2edfe4641c6f07db30723c9 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/12.15-historical.png | construction/evidence/realization-contract-ux/runtime/12.15-historical.png | 2df85a142802fc644dffb7036736e051a464003f | 2df85a142802fc644dffb7036736e051a464003f | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.01-travail.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.01-travail.png | 18589f42a6fa651a81d6fbeadb29376cc101e2f9 | 18589f42a6fa651a81d6fbeadb29376cc101e2f9 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.02-viewer.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.02-viewer.png | 0c8dbc88ba316749f9c9e00b4ab2d531386444f2 | 0c8dbc88ba316749f9c9e00b4ab2d531386444f2 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.03-authorization.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.03-authorization.png | 1498a5a62b4e4235a43154707f2574338ed58a1e | 1498a5a62b4e4235a43154707f2574338ed58a1e | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.03-travail.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.03-travail.png | 618d16a755b167a23acb5cba376efadbd9071e4a | 618d16a755b167a23acb5cba376efadbd9071e4a | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.04-chain-proof.json | construction/evidence/realization-contract-ux/runtime/calibrated/12.04-chain-proof.json | 48bcfac482efe8741fe70936ac366f7742a99032 | 48bcfac482efe8741fe70936ac366f7742a99032 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.04-chain-proof.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.04-chain-proof.png | 8ccda9132f53d49061902665418ae1b7addb6737 | 8ccda9132f53d49061902665418ae1b7addb6737 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.04-execution.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.04-execution.png | 3c63224952dbb66d06d4f6304f4ed26c81cc8ee8 | 3c63224952dbb66d06d4f6304f4ed26c81cc8ee8 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.04-version-collapsed.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.04-version-collapsed.png | 16e2c0eb6f0094de8cf68c399f3716cf63eda0a4 | 16e2c0eb6f0094de8cf68c399f3716cf63eda0a4 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.04-viewport-1200.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.04-viewport-1200.png | 1a5c40ff0049b5621a7d36eda0b6f4b1d18f0f45 | 1a5c40ff0049b5621a7d36eda0b6f4b1d18f0f45 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.04-viewport-narrow.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.04-viewport-narrow.png | 01d6db0281d76c044364b39d23275836cc4165e2 | 01d6db0281d76c044364b39d23275836cc4165e2 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.04b-collapsed.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.04b-collapsed.png | 93ced3eed4ce88c24da62c1dbbe3eb4395b12feb | 93ced3eed4ce88c24da62c1dbbe3eb4395b12feb | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.05-inspection.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.05-inspection.png | 3723afaf6da4fcf32c9f6f2c21fb03571fd5d5f5 | 3723afaf6da4fcf32c9f6f2c21fb03571fd5d5f5 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.05-realized.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.05-realized.png | 5533994813b27b9880824531ac88d4caef370cc9 | 5533994813b27b9880824531ac88d4caef370cc9 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.14-instruction.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.14-instruction.png | 31347d8d3de9bee1272f1e673072579008621364 | 31347d8d3de9bee1272f1e673072579008621364 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.15-execution-historical.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.15-execution-historical.png | f0448d6dfd8b653ab6e8c30cbceca05cc2f7580e | f0448d6dfd8b653ab6e8c30cbceca05cc2f7580e | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.15-historical-situation.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.15-historical-situation.png | aa8bd4438a549e5c112572f23c1c59f243d3f8f4 | aa8bd4438a549e5c112572f23c1c59f243d3f8f4 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.15-travail-historical.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.15-travail-historical.png | bfe9a03c64c53247d2293081969de474c8fbb840 | bfe9a03c64c53247d2293081969de474c8fbb840 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.16-blocked.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.16-blocked.png | 1a3fbe6a33e8a009ae637552d082728f4c0e4e26 | 1a3fbe6a33e8a009ae637552d082728f4c0e4e26 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/12.16-travail-blocked.png | construction/evidence/realization-contract-ux/runtime/calibrated/12.16-travail-blocked.png | ce1256d94bf84a061bceef658d233bf0c01159a5 | ce1256d94bf84a061bceef658d233bf0c01159a5 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/authority-browser.json | construction/evidence/realization-contract-ux/runtime/calibrated/authority-browser.json | b58a69c190aaa0b74ae71c2a02793d788a4efe21 | b58a69c190aaa0b74ae71c2a02793d788a4efe21 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/capture-report.json | construction/evidence/realization-contract-ux/runtime/calibrated/capture-report.json | 451288c142112d5c77c52ebd8d489f9b6072c313 | 451288c142112d5c77c52ebd8d489f9b6072c313 | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/q1-q2-authority.json | construction/evidence/realization-contract-ux/runtime/calibrated/q1-q2-authority.json | cfd3934aa64ae04ad805b57367545a09cc81eedd | cfd3934aa64ae04ad805b57367545a09cc81eedd | IDENTICAL |
| construction/evidence/realization-contract-ux/runtime/calibrated/q1-sas-open.png | construction/evidence/realization-contract-ux/runtime/calibrated/q1-sas-open.png | 27c6cb0c162cb840cf55056da24bcd0a778f2ec3 | 27c6cb0c162cb840cf55056da24bcd0a778f2ec3 | IDENTICAL |
| construction/ml1-entree-et-continuite/inventaire-r2.csv | construction/historique-livraisons/ml1-entree-et-continuite/inventaire-r2.csv | 2bb3951acd11a2ed987239594bffd1f302bcfb8f | 2bb3951acd11a2ed987239594bffd1f302bcfb8f | IDENTICAL |
| construction/ml1-entree-et-continuite/matrice-tracabilite.md | construction/historique-livraisons/ml1-entree-et-continuite/matrice-tracabilite.md | 007d8e1ec4a3476b7c895f5254b0309680c18ddd | 007d8e1ec4a3476b7c895f5254b0309680c18ddd | IDENTICAL |
| construction/ml1-entree-et-continuite/qualification.md | construction/historique-livraisons/ml1-entree-et-continuite/qualification.md | 43fc7bdba61755400ad539aa7d6fc366a4877721 | 43fc7bdba61755400ad539aa7d6fc366a4877721 | IDENTICAL |
| construction/ml1-entree-et-continuite/revue-coherence-technique.md | construction/historique-livraisons/ml1-entree-et-continuite/revue-coherence-technique.md | a1dbbe83ba4eb330a4d29d35018fc4b0827cff04 | cdbc199436e2fdcc73416556de614848ff60fef6 | REWRITTEN |
| construction/ml1-entree-et-continuite/specification-technique.md | construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md | aa996c893b6b5752acded1a3c0ead552670960ba | adae7f2b7fe74589fbe25a9ba8e67ba0e085a899 | REWRITTEN |
| construction/ml2-production-et-capitalisation-nora/contrat-visuel-figma-ml2.md | construction/historique-livraisons/ml2-production-et-capitalisation-nora/contrat-visuel-figma-ml2.md | 340bf01ac79ba239754ce185c71a33fc21d172c3 | 340bf01ac79ba239754ce185c71a33fc21d172c3 | IDENTICAL |
| construction/ml2-production-et-capitalisation-nora/matrice-tracabilite.md | construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md | 7587a3d49403731fba11e45b6fbcf3a84a357acb | b0a792fa2144c971908f08d0f7de6147da37ad08 | REWRITTEN |
| construction/ml2-production-et-capitalisation-nora/specification-technique.md | construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md | 033ac2e5cf782cec75b7eea135f12555fd202f33 | d7850622179eed6bf21100ba8fa41408a79a5e48 | REWRITTEN |
| construction/ml3-pilotage-et-decisions/cadrage-lancement.md | construction/historique-livraisons/ml3-pilotage-et-decisions/cadrage-lancement.md | f165b3c5525ae2aafbeb899cecabcc7d9c734409 | f165b3c5525ae2aafbeb899cecabcc7d9c734409 | IDENTICAL |
| construction/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md | construction/historique-livraisons/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md | b63f99bc1d1cb3b6864dbd1086b678b59b7f9a48 | b63f99bc1d1cb3b6864dbd1086b678b59b7f9a48 | IDENTICAL |
| construction/ml3-pilotage-et-decisions/recette-ml3-rct02-anomalies.md | construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-anomalies.md | be12d062ae11730e6b224d77ca22da5a7366fa0c | be12d062ae11730e6b224d77ca22da5a7366fa0c | IDENTICAL |
| construction/ml3-pilotage-et-decisions/recette-ml3-rct02-live-corrective-gaps.md | construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-live-corrective-gaps.md | d58766568f5593449e421f61c90e09542842e99d | d58766568f5593449e421f61c90e09542842e99d | IDENTICAL |
| construction/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md | construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md | f2943b22aef23647f1814abe927bf1e4cb843792 | f2943b22aef23647f1814abe927bf1e4cb843792 | IDENTICAL |
| construction/ml3-pilotage-et-decisions/revue-conception.md | construction/historique-livraisons/ml3-pilotage-et-decisions/revue-conception.md | 697a2ea82134ea179f566170ae12b6d018ed1e6d | 697a2ea82134ea179f566170ae12b6d018ed1e6d | IDENTICAL |
| construction/ml3-pilotage-et-decisions/specification-technique.md | construction/historique-livraisons/ml3-pilotage-et-decisions/specification-technique.md | 717f6a5559a965a1b085298494426931539a3c6d | 717f6a5559a965a1b085298494426931539a3c6d | IDENTICAL |
| construction/ml3-pilotage-et-decisions/tracabilite-r2-r3-r4.md | construction/historique-livraisons/ml3-pilotage-et-decisions/tracabilite-r2-r3-r4.md | 8c4d6397a060d338e0140ac2bfddc69b131411fa | 3e40509a7e777cbacf4777f15b00874d58fd6a55 | REWRITTEN |
| construction/ml4-integration-git/README.md | construction/historique-livraisons/ml4-integration-git/README.md | 067a7308afd179d776a237a60f566eadc6388a72 | d5a4d8ed45adc8fc790970f0467151df2b1e5fe6 | REWRITTEN |
| construction/ml4-integration-git/brief-ux-figma.md | construction/historique-livraisons/ml4-integration-git/brief-ux-figma.md | 28c73215d07b43f3096816c2c61a688a82f919dd | 35dda622a209049bef64547b188f7cc1d350060d | REWRITTEN |
| construction/ml4-integration-git/contrat-acceptation.md | construction/historique-livraisons/ml4-integration-git/contrat-acceptation.md | 066f165df7b461f45f269d275465d637f1738006 | 2e07d2e65520be7dd5f9da547029d053ca23f100 | REWRITTEN |
| construction/ml4-integration-git/matrice-acceptation.md | construction/historique-livraisons/ml4-integration-git/matrice-acceptation.md | c961fac36424d2b4ca3e21393f6b9d841f6e21c0 | 00e1d7c7d8cb1c364f1b3cd438a0faa157cb2744 | REWRITTEN |
| construction/ml4-integration-git/qualification-impact-ml4-ml5.md | construction/historique-livraisons/ml4-integration-git/qualification-impact-ml4-ml5.md | bb223f529899714226d67c885da89bce512a6d07 | cf708d91311cf1627df971d5669756c40fd20f4b | REWRITTEN |
| construction/ml4-integration-git/recette-ml4-historique-et-scenarios-e2e.md | construction/historique-livraisons/ml4-integration-git/recette-ml4-historique-et-scenarios-e2e.md | 9a0bee64e5524134b687b663140af4aacbbe6daa | 9a0bee64e5524134b687b663140af4aacbbe6daa | IDENTICAL |
| construction/ml4-integration-git/recette-ml4-r01-r14-anomalies.md | construction/historique-livraisons/ml4-integration-git/recette-ml4-r01-r14-anomalies.md | f90dc0ace94a3771b9ea4b7ae825a82bcaa23a5b | f90dc0ace94a3771b9ea4b7ae825a82bcaa23a5b | IDENTICAL |
| construction/ml4-integration-git/revue-preparation-ml4.md | construction/historique-livraisons/ml4-integration-git/revue-preparation-ml4.md | 0fed04d21221e26884ba04b75a3611b6646bd46e | 0fed04d21221e26884ba04b75a3611b6646bd46e | IDENTICAL |
| construction/ml4-integration-git/specification-technique.md | construction/historique-livraisons/ml4-integration-git/specification-technique.md | 16ef0502d720c83657829ab1b812911becb0c9db | 7e9497917b557613bb1367aa54552bdfbd2f078c | REWRITTEN |
| construction/ml4-integration-git/synchronisation-r1-r5.md | construction/historique-livraisons/ml4-integration-git/synchronisation-r1-r5.md | 1badb1eca2b7e3a8d4a8fd7c7338d693f09adb0c | 8bdf79ad310e7519e513c6b7638d90fe35bf1eaa | REWRITTEN |
| construction/ml5-as-built-cursor-realization.md | construction/as-built/ml5-as-built-cursor-realization.md | 43ce6dd54c4cd57a58870fad2d38a625383ec51f | 43ce6dd54c4cd57a58870fad2d38a625383ec51f | IDENTICAL |
| construction/ml5-candidat-git-inventaire-c13.md | construction/historique-livraisons/ml5-candidat-git-inventaire-c13.md | eb24d413e26724385d6e6de59bf90b2c38c4c215 | eb24d413e26724385d6e6de59bf90b2c38c4c215 | IDENTICAL |
| construction/ml5-cognitive-calibration-recommendation-20261126.md | construction/etudes-et-arbitrages/ml5-cognitive-calibration-recommendation-20261126.md | 04c244488083ac441dbea1ea4a2a4d3d4ae7989f | 04c244488083ac441dbea1ea4a2a4d3d4ae7989f | IDENTICAL |
| construction/ml5-etude-convergence-capacites-natives-openai-20261126.md | construction/etudes-et-arbitrages/ml5-etude-convergence-capacites-natives-openai-20261126.md | bb7995457ea3e40faa85968f7726e381878d6e97 | bb7995457ea3e40faa85968f7726e381878d6e97 | IDENTICAL |
| construction/ml5-figma-page12-l0-inventory.md | ux-ui/references-figma/ml5-figma-page12-l0-inventory.md | f0d05a4bec452b40de85a28cb69f8aa232cfa479 | f0d05a4bec452b40de85a28cb69f8aa232cfa479 | IDENTICAL |
| construction/ml5-g-web-public-hosted-bound-arbitration-20261126.md | construction/etudes-et-arbitrages/ml5-g-web-public-hosted-bound-arbitration-20261126.md | 8ed4598915385f6fa4acaa1eae550edefda2189c | 8ed4598915385f6fa4acaa1eae550edefda2189c | IDENTICAL |
| construction/ml5-guide-recette-nora-cognitive-experience.md | validation-qualite/recettes/ml5-guide-recette-nora-cognitive-experience.md | 4a8e29b3d2299924e525f18b2b9c9abb7a167da1 | 4a8e29b3d2299924e525f18b2b9c9abb7a167da1 | IDENTICAL |
| construction/ml5-pdf-capability-choice-20261126.md | construction/etudes-et-arbitrages/ml5-pdf-capability-choice-20261126.md | e08e52d013f393f60865d89335d3ad647815c509 | e08e52d013f393f60865d89335d3ad647815c509 | IDENTICAL |
| construction/ml5-pdf-d4-compatibility-20261126.md | construction/etudes-et-arbitrages/ml5-pdf-d4-compatibility-20261126.md | c7f29850dcd08ff04f22c2f72dafd8f2cd1b54ce | c7f29850dcd08ff04f22c2f72dafd8f2cd1b54ce | IDENTICAL |
| construction/ml5-qual-corpus-inventory-20261126.md | validation-qualite/couverture/ml5-qual-corpus-inventory-20261126.md | b88e8ec3e6c21a86977f7fa635e452bfce54ea12 | b88e8ec3e6c21a86977f7fa635e452bfce54ea12 | IDENTICAL |
| construction/ml5-qualification-integration-20261123.md | validation-qualite/qualification-integree/ml5-qualification-integration-20261123.md | f4adc1bb576d58c7074ed65fc3ced6d9e2bc14a3 | f4adc1bb576d58c7074ed65fc3ced6d9e2bc14a3 | IDENTICAL |
| construction/ml5-recette-cutover-manifest-20261127.md | exploitation/manifestes/ml5-recette-cutover-manifest-20261127.md | 8acb5bd5b71945c8386a8cc60d0afc060e65639a | 8acb5bd5b71945c8386a8cc60d0afc060e65639a | IDENTICAL |
| construction/ml5-recette-manifest-candidate-20261126.md | exploitation/manifestes/ml5-recette-manifest-candidate-20261126.md | 6c594e20315f23c76d27d3db538a5f0a39277d35 | 6c594e20315f23c76d27d3db538a5f0a39277d35 | IDENTICAL |
| construction/ml5-registre-couverture-et-revue-de-developpement.md | validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md | b5679f83e1f1fd75e367bc33a35e4f596b429688 | aef3e28ddd0bf2028c8f0e48b30f0b9a42808163 | REWRITTEN |
| construction/ml5-registre-couverture-et-revue-developpement.md | validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md | 39e1b28cd48866da6aed2ffef8d81ea88d4ac983 | 53a4b7f2778f035531f86a5ba33295a0470e1b42 | REWRITTEN |
| construction/ml5-revue-approfondie-conformite-post-c14.md | validation-qualite/qualification-integree/ml5-revue-approfondie-conformite-post-c14.md | ee363f24082e5e398b5413bf98cac4955c41e8a6 | 1941988d579f00c2c1f152844fef336d33f685e1 | REWRITTEN |
| construction/ml5-sequence-d-web-pdf-residual-20261126.md | construction/etudes-et-arbitrages/ml5-sequence-d-web-pdf-residual-20261126.md | a06a887e5d05a0d9fb5443f29dd827128da8bcf8 | a06a887e5d05a0d9fb5443f29dd827128da8bcf8 | IDENTICAL |
| construction/ml5-web-gate-public-dossier-20261126.md | construction/etudes-et-arbitrages/ml5-web-gate-public-dossier-20261126.md | 2d6168da61df616996540f58a847834f032a63ad | 2d6168da61df616996540f58a847834f032a63ad | IDENTICAL |
| construction/recette-metier-ml5-e2e-post-correctif-20261127.md | validation-qualite/recettes/recette-metier-ml5-e2e-post-correctif-20261127.md | 88474002768d1705258e5db3ad0510c21deb6fe4 | 7224d5bef7e8bd66eb25e5b5d63b1517433fd733 | REWRITTEN |
| construction/recette-metier-ml5-integree-atelierflux-20261128.md | validation-qualite/recettes/recette-metier-ml5-integree-atelierflux-20261128.md | 58d0d5bbe815ca9ce83742dbd67814512a886ecd | 58d0d5bbe815ca9ce83742dbd67814512a886ecd | IDENTICAL |
| construction/recette-utilisateur-ml5-assettrack-20261125.md | validation-qualite/recettes/recette-utilisateur-ml5-assettrack-20261125.md | 48288156d8dc124a7ad9e9b1e3794d00cad175d7 | a04135df93839ce124144e26f3d57f761a0d607c | REWRITTEN |
| construction/recette-utilisateur-ml5-interventiontrack-20261125.md | validation-qualite/recettes/recette-utilisateur-ml5-interventiontrack-20261125.md | 0e7c82e8a9fe5b4225a81c85b295e7efbf62228b | c0a7b697218c75da7292b3dbbd69c0d3f85fba5f | REWRITTEN |
| construction/recette-utilisateur-ml5-maintiplan-20261127.md | validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md | 8f4c36fac28e56504ed14f0bd8607986ecf543d4 | 5b2de4630f7e8eca615b2e2bbd5db1f051902921 | REWRITTEN |
| construction/recette-utilisateur-ml5-pilotage-360-20261124.md | validation-qualite/recettes/recette-utilisateur-ml5-pilotage-360-20261124.md | 5ad77a801e64137913325d935119f827977ae0c6 | 66336f58f5a9f0d71b5da5ff22d6bd0e3c1976bd | REWRITTEN |
| construction/recette-utilisateur-ml5-roombooking-20261125.md | validation-qualite/recettes/recette-utilisateur-ml5-roombooking-20261125.md | d428b3d1166eeb74f13dc38bcb595419dd5ac732 | d23e2ee03c93fe4009486bcd59a0f862c2760d5b | REWRITTEN |
| construction/reconciliation-produit/README.md | construction/historique-livraisons/reconciliation-produit/README.md | 3aa8b5a50808cfb04da1ff925d21cd1c95ec47a0 | 1fb88a933855cd5372a230f9adcbcf59d09b717a | REWRITTEN |
| construction/reconciliation-produit/ml1/consolidation-capacites-reserves-ml2-ml4.md | construction/historique-livraisons/reconciliation-produit/ml1/consolidation-capacites-reserves-ml2-ml4.md | d6699a674ba0d17491c384c983b6755709629b35 | 69dafa1032108b7289abb0dffc53b81054422c50 | REWRITTEN |
| construction/reconciliation-produit/ml1/diagnostic-acces-preparation-creation.md | construction/historique-livraisons/reconciliation-produit/ml1/diagnostic-acces-preparation-creation.md | 9fa7c494f2ba978e53f8134c64a6feceebd0f133 | fc1de5a74091319c9c93e7898cb31ed04f14f462 | REWRITTEN |
| construction/reconciliation-produit/ml1/reconciliation-e2e01-nora-connaissance.md | construction/historique-livraisons/reconciliation-produit/ml1/reconciliation-e2e01-nora-connaissance.md | 6ffb884c38286c30995cd90e3a92577c79f2695c | 7c6dc28fd11ccbf79550ac0f0a5b767df19c7619 | REWRITTEN |
| construction/reconciliation-produit/ml1/verification-detaillee-acces-portefeuille.md | construction/historique-livraisons/reconciliation-produit/ml1/verification-detaillee-acces-portefeuille.md | a15d5e8a0236282ebc800276a34d1dc844989a0f | 7bcb156c44f2ce8597f24630d64e3bcba593afeb | REWRITTEN |
| construction/reconciliation-produit/ml1/verification-detaillee-sas-creation-continuite.md | construction/historique-livraisons/reconciliation-produit/ml1/verification-detaillee-sas-creation-continuite.md | c16c5b3549b6ddc644d45211d159932adf960377 | dd1b091b83bc9ce7179dd640b4728e4c6377368c | REWRITTEN |
| construction/reconciliation-produit/ml2/consolidation-capacites-qa-reserves-ml2-ml4.md | construction/historique-livraisons/reconciliation-produit/ml2/consolidation-capacites-qa-reserves-ml2-ml4.md | 603639f173380906e53632002eac287153076420 | de30cc8d5ed951778562ead54d83423095636581 | REWRITTEN |
| construction/reconciliation-produit/ml2/diagnostic-ml2-contrats-capacites.md | construction/historique-livraisons/reconciliation-produit/ml2/diagnostic-ml2-contrats-capacites.md | a8281678a57ce01395d2d2212899387b804024c3 | 7eb93e4abdc964494957ec591baa60692c73a33e | REWRITTEN |
| construction/reconciliation-produit/ml2/reconciliation-e2e03-e2e04-preuves.md | construction/historique-livraisons/reconciliation-produit/ml2/reconciliation-e2e03-e2e04-preuves.md | f1ca39c5f071b66303c47e5e2d50427e1c81e3d0 | 4ae4df13fd746d7e56c5164e85d28ffdc873c5bd | REWRITTEN |
| construction/reconciliation-produit/ml2/verification-detaillee-conduite-nora-d3.md | construction/historique-livraisons/reconciliation-produit/ml2/verification-detaillee-conduite-nora-d3.md | cdcb0f6cdb867afad0d54b5705c1f8860fda1a46 | 3488fb7554fc849ef9529ade24faefeba1aaf806 | REWRITTEN |
| construction/reconciliation-produit/ml2/verification-detaillee-connaissance-d4.md | construction/historique-livraisons/reconciliation-produit/ml2/verification-detaillee-connaissance-d4.md | 212f526d36b45335e0bcdd35943ebc56820c10fa | a596a63760c1ea5ebc850a4c4b78f0baefecaa65 | REWRITTEN |
| construction/reconciliation-produit/ml3/diagnostic-pilotage-decisions-d5-d6.md | construction/historique-livraisons/reconciliation-produit/ml3/diagnostic-pilotage-decisions-d5-d6.md | 53b1e66007b80045113ba08fda2a99c7e2b731b5 | 4f4a9311eaa99ced066c0190b3373525706bcb33 | REWRITTEN |
| construction/reconciliation-produit/ml3/reconciliation-e2e02-e2e04-continuite-autorite-git.md | construction/historique-livraisons/reconciliation-produit/ml3/reconciliation-e2e02-e2e04-continuite-autorite-git.md | 50fa4e63893bed88586cc6648c72a08df3defde3 | 0af069397ee25640097862ae796700b3f4bd9e75 | REWRITTEN |
| construction/reconciliation-produit/ml4/diagnostic-capacites-qa-recette-ml4.md | construction/historique-livraisons/reconciliation-produit/ml4/diagnostic-capacites-qa-recette-ml4.md | d7c80c50fdded5fca5ac384dbb29ea74ebbf56f7 | 9dc03b7598d74681aeecfdb22027aa43b0d9e7c0 | REWRITTEN |
| construction/reconciliation-produit/ml4/inventaire-r2-d7-d8-d9.md | construction/historique-livraisons/reconciliation-produit/ml4/inventaire-r2-d7-d8-d9.md | d1cea7c03ec298cb04d9c1e8fdca169af71eab1f | cf89fb82bee312dbcfe26cc218743bd2ea3f098e | REWRITTEN |
| construction/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md | construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md | 53850453891569f04b92d26015f920f68deafbef | fe24fdfd27dce3279a0cd5329a973279187e4b78 | REWRITTEN |
| construction/reference-delivery-r5.md | construction/reference-delivery-r5.md | 9f92076a67bcd9204a6504ea4b57c27e2c810e90 | d8d10966a32f7e5d55a4c49255e568520bf19243 | REWRITTEN |
| construction/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md | construction/chantiers-actifs/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md | 64196bd322690283cc9fd5953b0955bd97e0ba49 | 1d6369a21f2e81505a09fb01bbf97fdfb368472d | REWRITTEN |
| construction/suivi-realisation-gouvernee-et-resultats-ml5.md | construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md | 39bf774cfc656b9213e5fa3917e41c96adb19400 | e89b11b1093cbf21094671174d282d9d164921e8 | REWRITTEN |
| construction/suivi-trajectoire-corrective-post-recette-equipeo.md | construction/chantiers-actifs/suivi-trajectoire-corrective-post-recette-equipeo.md | 91a8d3ea609abda248060a719e222db8d5158f2e | 597e1183a5223099a8390c034c279bbcdaeb233e | REWRITTEN |
| governance/SEF.md | governance/SEF.md | ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4 | ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4 | IDENTICAL |
| governance/chatgpt-project-instructions-next.md | governance/chatgpt-project-instructions-next.md | feb0bc0ea5e8a7ee36e151b304ece3b4e59cfc7f | feb0bc0ea5e8a7ee36e151b304ece3b4e59cfc7f | IDENTICAL |
| governance/decisions/2026-11-01-r0a-sef-v02-validation.md | governance/decisions/2026-11-01-r0a-sef-v02-validation.md | bd439705bfaa394ad72b124fa0f5b3cc771bf079 | bd439705bfaa394ad72b124fa0f5b3cc771bf079 | IDENTICAL |
| governance/decisions/2026-11-02-r1-cadrage-formal-exit.md | governance/decisions/2026-11-02-r1-cadrage-formal-exit.md | f18644bd3c26d2f375118cd13112fb73da4baf5c | f18644bd3c26d2f375118cd13112fb73da4baf5c | IDENTICAL |
| governance/decisions/2026-11-02-r2-functional-exit.md | governance/decisions/2026-11-02-r2-functional-exit.md | 8e9faba4c63ea1274bfa9bb309c8f995f05c3dec | 8e9faba4c63ea1274bfa9bb309c8f995f05c3dec | IDENTICAL |
| governance/decisions/2026-11-03-r3-ux-formal-exit.md | governance/decisions/2026-11-03-r3-ux-formal-exit.md | c173c55cc7cf561e34a088802b7b1e489ccc852e | c173c55cc7cf561e34a088802b7b1e489ccc852e | IDENTICAL |
| governance/decisions/2026-11-04-r4-architecture-exit.md | governance/decisions/2026-11-04-r4-architecture-exit.md | df938670a8c576a76de79bce8b34cd7260d906cc | df938670a8c576a76de79bce8b34cd7260d906cc | IDENTICAL |
| governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md | governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md | 73ba32488ad216fd05b10eeec761f676121e47cd | f34b951b31fb2b2ddaa934158a42833875714351 | REWRITTEN |
| governance/decisions/2026-11-07-convergence-ux-arbitrages.md | governance/decisions/2026-11-07-convergence-ux-arbitrages.md | 04403f567241168c8cbdad4705408936118cd757 | f15d0c3ae71a3a2c1c39d53b82917a98db37e1c4 | REWRITTEN |
| governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md | governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md | 508f3aa4753149775c7e15e6a1384a7782121d0b | 3677a2e54532ea9668c1262a3f983a93b00680f1 | REWRITTEN |
| governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md | governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md | eb68b613af17f15213a7428404d21c27dbe591b5 | eb68b613af17f15213a7428404d21c27dbe591b5 | IDENTICAL |
| governance/decisions/2026-11-07-ml4-ux-validation-convergence.md | governance/decisions/2026-11-07-ml4-ux-validation-convergence.md | 7a8f8b55302350f0cdf734221e29de573168e1d6 | 7a8f8b55302350f0cdf734221e29de573168e1d6 | IDENTICAL |
| governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md | governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md | b198e04cbc8fe644ca8a5530bff3fde779b56ec7 | dd2024d562968e9f8d2fa6685b3ec4477f0007b9 | REWRITTEN |
| governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md | governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md | 2ab48833b1306553b2ce7060460226be9802fa74 | 2ab48833b1306553b2ce7060460226be9802fa74 | IDENTICAL |
| governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md | governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md | a9f7823128fe5652d3b80df2fd3df98d2e5fc99e | af97aa3a5259891c3aff590687d47f346a8043b1 | REWRITTEN |
| governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md | governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md | c4a0337f1243180fcec3d9fadebd180a6b33c9e6 | 22bb8816dd4656e47f145d773b690aa96ad8c3de | REWRITTEN |
| governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md | governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md | ebaa5665c87099146d70c9445ff981bbcaf7fc2a | cddd11fd3441ea57d43f40717542f7c24d58c6c8 | REWRITTEN |
| governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md | governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md | b297c93dd0085998961a62a6cc8c1aa88262b9ed | ef1e0fce4536d22ae60be077cffae5252eac30e3 | REWRITTEN |
| governance/environnements-recette-et-promotions.md | governance/environnements-recette-et-promotions.md | 14b61f0d1265cf85fcca09b028dd09bd8c71597f | 14b61f0d1265cf85fcca09b028dd09bd8c71597f | IDENTICAL |
| governance/product-naming-conventions.md | governance/product-naming-conventions.md | 9cdd253d84b73260b624c8856a62e6fbb5e7c87e | 9cdd253d84b73260b624c8856a62e6fbb5e7c87e | IDENTICAL |
| governance/product-versioning.md | governance/product-versioning.md | 8bc93e0fafac0f981c446e978a37f5f93d183875 | 8bc93e0fafac0f981c446e978a37f5f93d183875 | IDENTICAL |
| governance/roadmap.md | governance/roadmap.md | a897997e8c2fbdc0f573852332fabc2b36cf6b85 | 4ab140879535d63a21080a4ac95d9261cdd80f7c | REWRITTEN |
| ux-ui/audit-couverture-ux-r3.md | ux-ui/audit-couverture-ux-r3.md | 461049d040757965f46219f451f24d712caec090 | 0681da2eb81e2c0c32730b2bde12d386880e3978 | REWRITTEN |
| ux-ui/composer-dictation-visual-contract-20261127.md | ux-ui/composer-dictation-visual-contract-20261127.md | 078322aee7c766517684db07c28ac80652f4c59f | 078322aee7c766517684db07c28ac80652f4c59f | IDENTICAL |
| ux-ui/contrat-transposition-figma-code.md | ux-ui/contrat-transposition-figma-code.md | 7657ad1e5c4bc943a5e46ead5a6a123590855f17 | 61b4a90058daf40ee3e5e644cda65a74cd2e5e60 | REWRITTEN |
| ux-ui/contrat-visuel-ux003-entree-unifiee-20261116.md | ux-ui/contrat-visuel-ux003-entree-unifiee-20261116.md | ab04005393fdbd2be641315f34622c2cc1273f90 | ab04005393fdbd2be641315f34622c2cc1273f90 | IDENTICAL |
| ux-ui/contrat-visuel-ux004-portefeuille-20261116.md | ux-ui/contrat-visuel-ux004-portefeuille-20261116.md | 891d3dab470aae213b3ac30d9806a385df2edf49 | 891d3dab470aae213b3ac30d9806a385df2edf49 | IDENTICAL |
| ux-ui/espace-projet-interaction-pilote-nora.md | ux-ui/espace-projet-interaction-pilote-nora.md | 96043a0cb8b47220e69abb7a7d30c5aca0f3ebb8 | 70d0f460633c530d4765c876beca6bd8b9fc29c4 | REWRITTEN |
| ux-ui/figma-dictation-l0/figma-vs-runtime-real-composer.md | ux-ui/figma-dictation-l0/figma-vs-runtime-real-composer.md | 48c28decbb13694c257799aae1c413403698bff7 | 48c28decbb13694c257799aae1c413403698bff7 | IDENTICAL |
| ux-ui/figma-dictation-l0/figma-vs-runtime.md | ux-ui/figma-dictation-l0/figma-vs-runtime.md | 24cf28d743d29a324b2090f56b46b2eb7b98658c | 24cf28d743d29a324b2090f56b46b2eb7b98658c | IDENTICAL |
| ux-ui/figma-dictation-l0/manifest.md | ux-ui/figma-dictation-l0/manifest.md | 9d83fbf0f678a6725c27de8b35a1ec5cf9be71d0 | 9d83fbf0f678a6725c27de8b35a1ec5cf9be71d0 | IDENTICAL |
| ux-ui/figma-dictation-refs/05-18-repos.png | ux-ui/figma-dictation-refs/05-18-repos.png | 316099397ef73460a5edc5fe2250c8fc65d4f205 | 316099397ef73460a5edc5fe2250c8fc65d4f205 | IDENTICAL |
| ux-ui/figma-dictation-refs/05-21-ecoute-visible.png | ux-ui/figma-dictation-refs/05-21-ecoute-visible.png | 970b303d4a977802419810addf07b6a7a2812e78 | 970b303d4a977802419810addf07b6a7a2812e78 | IDENTICAL |
| ux-ui/index-geometrie-frames-r3.json | ux-ui/index-geometrie-frames-r3.json | 9d75cba6560896c279712982cd56b41488209685 | 9d75cba6560896c279712982cd56b41488209685 | IDENTICAL |
| ux-ui/integration-git-ux-ml4.md | ux-ui/integration-git-ux-ml4.md | b0210cf5a3a7d819133f3bddb7ef4748dcc546c4 | b0210cf5a3a7d819133f3bddb7ef4748dcc546c4 | IDENTICAL |
| ux-ui/methodologie-contrat-figma-cursor.md | ux-ui/methodologie-contrat-figma-cursor.md | 906c6f602c7bcdab04145e8ea6c12dd07647dcc8 | 124429d0b0d1abc47944457b04daa59ac77fecd3 | REWRITTEN |
| ux-ui/protocole-fidelite-figma-runtime.md | ux-ui/protocole-fidelite-figma-runtime.md | a39a01ef81b0c61279321af76056197f7de6a923 | c14a41bc0432fe35f281613981c5522c9557440d | REWRITTEN |
| ux-ui/releves-geometriques-convergence-l1.json | ux-ui/releves-geometriques-convergence-l1.json | b009e07e317242fb396605bc7d55c425145e71fd | b009e07e317242fb396605bc7d55c425145e71fd | IDENTICAL |
| ux-ui/releves-geometriques-convergence-l2-partiel.json | ux-ui/releves-geometriques-convergence-l2-partiel.json | b2da4e2c755d9b6571cc7f7610d4d53d0cb7ec3e | b2da4e2c755d9b6571cc7f7610d4d53d0cb7ec3e | IDENTICAL |
| ux-ui/revue-formelle-sortie-r3.md | ux-ui/revue-formelle-sortie-r3.md | 0f3bccd7ba7bd451e89a52f16321abc982c3c7c7 | 0f3bccd7ba7bd451e89a52f16321abc982c3c7c7 | IDENTICAL |
| validation-qualite/ensemble-06-recette-utilisateur-20261120.md | validation-qualite/recettes/ensemble-06-recette-utilisateur-20261120.md | e08c7b6c1c0f2bd6e0d84df2a24a8489e5ff085f | e08c7b6c1c0f2bd6e0d84df2a24a8489e5ff085f | IDENTICAL |
| validation-qualite/ensemble-07-recette-utilisateur-20261121.md | validation-qualite/recettes/ensemble-07-recette-utilisateur-20261121.md | e749701ad79c4fa76fdb000211738df5ce14e7ad | 28d75e046caa7090caad4239874e905341670095 | REWRITTEN |
| validation-qualite/journal-v4-recette-utilisateur-20261119.md | validation-qualite/recettes/journal-v4-recette-utilisateur-20261119.md | dbc1ba8edc79a237ee2409f53b0e7415487f1db8 | dbc1ba8edc79a237ee2409f53b0e7415487f1db8 | IDENTICAL |

Identiques au blob source : 414. Réécrits : 108. Présents : 522.

## Contrôle d'intégrité

Les 50 fichiers déplacés ont été comparés à leur blob HEAD. 26 ont les mêmes octets. 24 ont un diff limité aux URL Markdown. Aucun de ces 24 ne change le texte hors URL. Les ancres, extraites dans l'ordre des liens, sont identiques avant et après pour ces 50 fichiers et pour les 9 fichiers de gouvernance.

G2 rejoué sans mutation : VERIFY PASS. INTEGRITY PASS, 20 PNG. SEMANTIC COVERAGE PASS. RAW INTEGRITY PASS, nora v2 nodes=129 text_typo=77/77. Script : validation-qualite/preuves/figma/g2-source/scripts/verify-g2-pack.sh.

## Diffs de gouvernance

Neuf fichiers. Comparaison au blob HEAD. Pour chacun, le texte hors URL est identique et les ancres sont identiques. Aucun autre fichier de governance/ ne diffère de HEAD. SEF, cki, web, method, prompts, scripts et .github ne sont pas modifiés.

### projects/sfia-studio-next/governance/roadmap.md

Blob final : 4ab140879535d63a21080a4ac95d9261cdd80f7c
```diff
--- HEAD:projects/sfia-studio-next/governance/roadmap.md
+++ projects/sfia-studio-next/governance/roadmap.md
@@ -50,7 +50,7 @@

 **Réserves conservées :** FIX-03 autonomie processus non prouvée ; Nora LIVE globale NOT PROVEN ; SAS06 modal et ses variantes hors réception exhaustive malgré correction responsive CI ; libellés courts d'angles CKI ; historique cookies DEV/RECETTE ; campagnes navigateur non intégralement rejouées après le correctif final et réserves des ensembles précédents (notamment Travail/Nora). Une preuve déterministe ou la CI verte ne vaut pas preuve LIVE/REAL.

-**Sources canoniques :** [PV utilisateur E07](../validation-qualite/ensemble-07-recette-utilisateur-20261121.md), [registre central ML4D](../construction/convergence-ux-ui-globale/registre-central-revues.md), [as-built E07](../construction/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md), [méthode Figma ↔ Cursor v1.1](../ux-ui/methodologie-contrat-figma-cursor.md), [Git merge](https://github.com/mcleland147/sfia-workspace/commit/fd04888b8dbf8d9393098d82546076e85b812bb1).
+**Sources canoniques :** [PV utilisateur E07](../validation-qualite/recettes/ensemble-07-recette-utilisateur-20261121.md), [registre central ML4D](../validation-qualite/revues/convergence-ux-ui-globale/registre-central-revues.md), [as-built E07](../construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md), [méthode Figma ↔ Cursor v1.1](../ux-ui/methodologie-contrat-figma-cursor.md), [Git merge](https://github.com/mcleland147/sfia-workspace/commit/fd04888b8dbf8d9393098d82546076e85b812bb1).

 **Capacité suivante :** **Ensemble 08 — Git, publication et intégrations**. Conception fonctionnelle, parcours Pilote–Nora, wireframes et Figma peuvent être préparés dans un chat distinct ; **aucune implémentation ou publication E08 n'est déduite de cette clôture Git**, et aucun nouveau gate global n'est consommé.

@@ -75,7 +75,7 @@
 | Gate C / ML5 / R6 | **Gate C OPEN** ; ML5/R6 non démarrés au sens des gates globaux de cette Roadmap ; ne pas déduire une clôture globale de R5 |
 | Versioning | **NO RELEASE / STABLE NOT AVAILABLE / ADOPTED NOT ACQUIRED** |

-**Preuves :** [PV Ensemble 06](../validation-qualite/ensemble-06-recette-utilisateur-20261120.md), [PV Journal V4](../validation-qualite/journal-v4-recette-utilisateur-20261119.md), [as-built combiné](../construction/as-built-ensemble-06-journal-documents-20261120.md), [manifeste candidat](../construction/ensemble-06-recette-manifest-20261120.md), [Review Pack FULL Cycle 14 immuable](https://github.com/mcleland147/sfia-workspace/blob/a87e0efd918bb3aef0bd7b38dffc22f558982a6a/sfia-review-handoff/ensemble-06-cycle14-ci-pg-chatgpt-review-FULL.md). L'historique des livraisons documente cette intégration post-merge.
+**Preuves :** [PV Ensemble 06](../validation-qualite/recettes/ensemble-06-recette-utilisateur-20261120.md), [PV Journal V4](../validation-qualite/recettes/journal-v4-recette-utilisateur-20261119.md), [as-built combiné](../construction/as-built/as-built-ensemble-06-journal-documents-20261120.md), [manifeste candidat](../exploitation/manifestes/ensemble-06-recette-manifest-20261120.md), [Review Pack FULL Cycle 14 immuable](https://github.com/mcleland147/sfia-workspace/blob/a87e0efd918bb3aef0bd7b38dffc22f558982a6a/sfia-review-handoff/ensemble-06-cycle14-ci-pg-chatgpt-review-FULL.md). L'historique des livraisons documente cette intégration post-merge.

 **Réserves inchangées :** `DOC-TECH-15 NOT RUN`, `DOC-TECH-16 PARTIAL`, Journal `R-01…R-11`, J-C13 **Option B** (preuve CI durable sans marqueur de focus éphémère), édition manuelle du Sas **KNOWN GAP** hors surface Documents Projet, F2/responsive exhaustif non revendiqué, Nora LIVE/REAL global **NOT PROVEN**. Elles ne sont ni closes ni oubliées par la CI verte.

@@ -162,7 +162,7 @@
 - [PR #676](https://github.com/mcleland147/sfia-workspace/pull/676) : MERGED, `main@05e71a7166562211b1c8c168a40dcd35e4f8c8a3`, arbre `web=f2427adcd31b044115f85cdc48cfb6dd157d9551` ; [CI post-merge #43736293441](https://github.com/mcleland147/sfia-workspace/actions/runs/43736293441) SUCCESS.
 - [PR #678](https://github.com/mcleland147/sfia-workspace/pull/678) : MERGED le 15/11 à 20:21:39 UTC, tête `bb21d24c3f6b096a268b9b03aa8b1841b98ee8fa` et merge `2c2e88f12fad867d0b5d76233961bcb95280a2bf` ; arbre `web=3f34d2ad4a4340fc2fdf6f19ac0b15858441e39a`.
 - [CI Next post-merge #43757632632](https://github.com/mcleland147/sfia-workspace/actions/runs/43757632632) : **SUCCESS sur `main@2c2e88f1`** (TypeScript, ESLint, build, Vitest unit/PG, Playwright BROWSER FAKE et Next Required Gate). Cela n'est pas une nouvelle recette utilisateur, ni une preuve LIVE/REAL complète.
-- La [décision D2 de clôture ML4C](decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md) est devenue **effective** après publication, merge et vérification du dossier. [Journal UAT](../construction/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md), [qualification technique](../construction/convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md), [cadrage de continuité v0.7](../construction/convergence-fonctionnelle/cadrage-correctif-continuite-pilote-nora-documents.md), as-built et delivery-history sont présents sur `main`.
+- La [décision D2 de clôture ML4C](decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md) est devenue **effective** après publication, merge et vérification du dossier. [Journal UAT](../validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md), [qualification technique](../validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md), [cadrage de continuité v0.7](../conception-fonctionnelle/nora/cadrage-correctif-continuite-pilote-nora-documents.md), as-built et delivery-history sont présents sur `main`.

 ### Clarification de statut ML2 — sans décision rétroactive

@@ -256,15 +256,15 @@

 **As-built technique** du candidat produit : `projects/sfia-studio-next/construction/convergence-fonctionnelle/as-built-qualification-semantique-mobilisation-gouvernee-20261112.md` **dans** `83fd9ece` (référence LOCAL) — **non recopié** ici.

-**Sources normatives importées (contenu Morris inchangé) :** [décision trajectoire ML4C/ML4D](decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md) · [Gate B accepté avec réserves](decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) · [qualification sémantique Nora](decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) · [conception](../construction/convergence-fonctionnelle/conception-qualification-semantique-mobilisation-gouvernee.md) · [contrat technique](../construction/convergence-fonctionnelle/contrat-technique-qualification-semantique-mobilisation-gouvernee.md) · [contrat ML4C intégré](../construction/convergence-fonctionnelle/contrat-convergence-fonctionnelle-integree.md) · [design S02/S03](../construction/convergence-fonctionnelle/design-correctif-verite-effets-continuite.md) · [cahier](../construction/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md) · [journal](../construction/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md). Les mentions historiques **NO BUILD GO / NON IMPLÉMENTÉ** dans conception/contrat technique restent le constat **à la date d'approbation** ; elles ne sont **pas** réécrites. L'avancement technique LOCAL est porté **uniquement** par le tableau ci-dessus et le commit `83fd9ece`.
+**Sources normatives importées (contenu Morris inchangé) :** [décision trajectoire ML4C/ML4D](decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md) · [Gate B accepté avec réserves](decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) · [qualification sémantique Nora](decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) · [conception](../conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md) · [contrat technique](../architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md) · [contrat ML4C intégré](../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md) · [design S02/S03](../architecture-technique/nora/design-correctif-verite-effets-continuite.md) · [cahier](../validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md) · [journal](../validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md). Les mentions historiques **NO BUILD GO / NON IMPLÉMENTÉ** dans conception/contrat technique restent le constat **à la date d'approbation** ; elles ne sont **pas** réécrites. L'avancement technique LOCAL est porté **uniquement** par le tableau ci-dessus et le commit `83fd9ece`.

 **Traçabilité Git — instantané du 12/11/2026 avant publication documentaire :** le candidat DOC GATE est alors local et non commité ; le correctif produit `83fd9ecef2d952c90a828d68a192e105c83be35f` est également local, tandis que la PR produit #676 reste ouverte sur `2416e2ee25662821b015407346c64ec204f67488`. La publication documentaire ultérieure doit être identifiée par son propre commit et sa propre PR ; elle ne vaut ni merge, ni intégration du correctif produit, ni acceptation ML4C.

 ---

-> **SNAPSHOT HISTORIQUE — 12/11/2026 (contenu validé sur branche docs CP2, non baseline main)** : la [décision de principe sémantique](decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) et la [conception](../construction/convergence-fonctionnelle/conception-qualification-semantique-mobilisation-gouvernee.md) sont **VALIDATED IN CONTENT BY MORRIS** à leur date ; le [contrat technique](../construction/convergence-fonctionnelle/contrat-technique-qualification-semantique-mobilisation-gouvernee.md) est **VALIDATED IN CONTENT WITH EXECUTABILITY RESERVES**. Ces textes conservent leurs formulations d'époque (y compris NO BUILD GO) ; le suivi CURRENT ci-dessus décrit l'implémentation candidate ultérieure.
-
-> **SNAPSHOT HISTORIQUE — 11/11/2026 — Gate B + CP2** : [Gate B accepted with reserves](decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) ; [contrat ML4C intégré](../construction/convergence-fonctionnelle/contrat-convergence-fonctionnelle-integree.md) et [design vérité des effets](../construction/convergence-fonctionnelle/design-correctif-verite-effets-continuite.md) validés en contenu avec réserves ; [trajectoire ML4C puis ML4D](decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md). Objectif documentaire ML4B clôturé avec réserves ; **pas** d'acceptation globale ML4 ni BEHAVIOR PROVEN.
+> **SNAPSHOT HISTORIQUE — 12/11/2026 (contenu validé sur branche docs CP2, non baseline main)** : la [décision de principe sémantique](decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) et la [conception](../conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md) sont **VALIDATED IN CONTENT BY MORRIS** à leur date ; le [contrat technique](../architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md) est **VALIDATED IN CONTENT WITH EXECUTABILITY RESERVES**. Ces textes conservent leurs formulations d'époque (y compris NO BUILD GO) ; le suivi CURRENT ci-dessus décrit l'implémentation candidate ultérieure.
+
+> **SNAPSHOT HISTORIQUE — 11/11/2026 — Gate B + CP2** : [Gate B accepted with reserves](decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) ; [contrat ML4C intégré](../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md) et [design vérité des effets](../architecture-technique/nora/design-correctif-verite-effets-continuite.md) validés en contenu avec réserves ; [trajectoire ML4C puis ML4D](decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md). Objectif documentaire ML4B clôturé avec réserves ; **pas** d'acceptation globale ML4 ni BEHAVIOR PROVEN.

 ---

@@ -280,7 +280,7 @@
 - **ML1 :** clôturé par Morris avec réserves ; intégré via PR #649.
 - **ML2 :** recette fonctionnelle acceptée avec réserves ; intégré via PR #659 ; ne pas inférer de nouvelle clôture formelle.
 - **ML3 :** clôturé par Morris avec réserves ; intégré via PR #661.
-- **ML4 :** code intégré sur `main` via [PR #672](https://github.com/mcleland147/sfia-workspace/pull/672), mergée le 10 novembre 2026 ; première campagne RECETTE terminée avec réserves, sans acceptation globale. Rejeux correctifs et scénarios non exécutés à considérer avec leur portée exacte dans le [registre de RECETTE](../construction/ml4-integration-git/recette-ml4-r01-r14-anomalies.md). Aucune conclusion `BEHAVIOR PROVEN` globale.
+- **ML4 :** code intégré sur `main` via [PR #672](https://github.com/mcleland147/sfia-workspace/pull/672), mergée le 10 novembre 2026 ; première campagne RECETTE terminée avec réserves, sans acceptation globale. Rejeux correctifs et scénarios non exécutés à considérer avec leur portée exacte dans le [registre de RECETTE](../construction/historique-livraisons/ml4-integration-git/recette-ml4-r01-r14-anomalies.md). Aucune conclusion `BEHAVIOR PROVEN` globale.
 - **ML4B :** trajectoire approuvée ; diagnostic de réconciliation à ouvrir, sans GO code.
 - **ML4C :** trajectoire approuvée ; périmètre de convergence à arbitrer au gate ML4B ; aucune construction autorisée par CP0.
 - **ML5 :** réalisation technique gouvernée avec Cursor selon [décision de séquencement](decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md), construction non engagée.
@@ -290,26 +290,26 @@

 **ML4B — Réconciliation produit et conformité des capacités.** Comparer les contrats théoriques et leurs décisions d'évolution, la vision R1 et les exigences R2, le code intégré et les comportements réellement prouvés. Sortie : matrice de couverture traçable, écarts qualifiés, risques, dépendances, options et arbitrages Morris. Les correctifs techniques et les modifications UX sont hors de ce diagnostic, sauf mandat dérogatoire distinct en cas de risque critique.

-**ML4C — Convergence fonctionnelle et expérience Pilote–Nora.** Sur la base des écarts arbitrés, synchroniser comportements, conduite cognitive de Nora, contrats, parcours UX/Figma, composants, code, documentation et preuves de bout en bout. Réutiliser [le dossier de convergence existant](../construction/convergence-ux-parcours-pilote-nora/qualification.md), ainsi que les décisions A1–A3 et P1–P3/F1–F2 déjà validées, sans second moteur de décision ou d'effets ni multiplication de micro-lots par écran. ML5 conserve l'exécution technique Cursor hors de ML4C.
+**ML4C — Convergence fonctionnelle et expérience Pilote–Nora.** Sur la base des écarts arbitrés, synchroniser comportements, conduite cognitive de Nora, contrats, parcours UX/Figma, composants, code, documentation et preuves de bout en bout. Réutiliser [le dossier de convergence existant](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md), ainsi que les décisions A1–A3 et P1–P3/F1–F2 déjà validées, sans second moteur de décision ou d'effets ni multiplication de micro-lots par écran. ML5 conserve l'exécution technique Cursor hors de ML4C.

 **Checkpoints :** CP0 trajectoire approuvée en contenu et contribution documentaire bornée ; CP1 diagnostic ML4B et gate B ; CP2 contrat de convergence et GO technique distinct ; CP3 réalisation/RECETTE et gate C ; CP4 qualification d'ouverture de ML5. Les documents R1–R5 restent propriétaires de leurs exigences et historiques. **Aucune requalification automatique des clôtures passées, ni GO PR/merge ou promotion.**

 ---


-> **2026-11-07 — CONVERGENCE UX / G3 A1+A2 VALIDATED SPEC MORRIS** : [contrat technique G3 v1.1 §7](../construction/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md) : A1 `GET /api/portfolio` additif, liste 25/page, pagination keyset et reprise sans POST ; A2 lien profond `/projects/{projectId}?surface=document&documentId={documentId}` read-only, révision D4 seulement sur action explicite avec version/corrélation. **G1 validé ; G2 source partiel avec L2 + PNG Figma hashés absents ; G3 choix A1/A2 validés mais préflight/contrat d'exécution à qualifier ; G4 NO GO Cursor ; G5 NOT RUN.** [Préflight G2](../construction/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md). Cette entrée prévaut sur les formulations candidates antérieures sans effacer leur historique.
-
-> **2026-11-07 — CONVERGENCE UX / DOSSIER G2-G3 ACTUALISÉ** : les pièces [préflight Figma G2](../construction/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md), [contrat technique G3 v1 candidat](../construction/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md) et [revue des gates](../construction/convergence-ux-parcours-pilote-nora/revue-gates-g2-g3.md) sont intégrées comme **préparation validée en orientation par Morris**. G1 reste `VALIDATED SPEC` ; G2-`Source PARTIAL` (L2 et PNG SHA-256 incomplets) ; G3-`CANDIDATE` (volumétrie A1 et lien profond A2 à borner) ; G4 **sans GO Cursor** ; G5 `NOT RUN`. Préflight G2 bloquant **avant tout code UI**, calibration image G5 après le premier rendu, sans ouvrir ML4 technique ni ML5 produit. Cette note est prioritaire sur les snapshots précédents, qui restent historiques.
-
-> **2026-11-07 — EXTENSION F1 INSPECTION VALIDÉE MORRIS** : le [record F1](decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) complète les variantes du rail partagé à **personnel=246 / projet=246 / conversation=240 / inspection=244 CSS px** ; 04/18/19 sont les références d'inspection, 19 D8 reste hors construction de convergence. [Contrat UX v0.5](../construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) · [préparation G2/G3](../construction/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md). **G1 validé ; G2 extraction partielle ; G3 candidat non accepté ; aucun GO Cursor et aucune recette PASS.** Cet état prévaut sur les snapshots « trois variantes » ci-dessous.
-
-> **ÉTAT COURANT CONVERGENCE UX — DÉCISION MORRIS P1/P2/P3/F1/F2 VALIDATED SPEC (2026-11-07)** : suite à la [validation du parcours et des critères de fidélité](decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md), le [contrat de convergence v0.4](../construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) fixe P1 reprise OPEN/non liée, P2 révision D4 protégée dans projet, P3 shell partagé, F1 variantes de rail **246/246/240 px**, F2 objectif 0 / maximum 2 CSS px sur rectangles stables. **G1 validé ; G2 DIP partiel (8 frames/55 nœuds, source non figée, seuil image non calibré) ; G3 non préparé ; G4 sans GO Cursor ; G5 NOT RUN.** Cette entrée prévaut sur les anciennes annotations candidates de 2026-11-07, qui restent archivées ci-dessous. [Dossier](../construction/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md) · [L2 partiel](../ux-ui/releves-geometriques-convergence-l2-partiel.json).
-
-
-> **R5 / CONVERGENCE UX — PROTOCOLE DE FIDÉLITÉ FIGMA CANDIDAT (2026-11-07)** : [contrat d'acceptation v0.3](../construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) et [protocole mesuré R3](../ux-ui/protocole-fidelite-figma-runtime.md) préparés avec [11 relevés L1 partiels](../ux-ui/releves-geometriques-convergence-l1.json). L'intention de fidélité a l'accord de principe Morris ; **P1–P3, rail 240/246, tolérances et pack L2 restent à finaliser**, sans GO code. L'intégration documentaire ne clôture pas la convergence ni ML4.
-
-
-> **QUALIFICATION DE CONVERGENCE UX — DÉCISION MORRIS DU 2026-11-07 :** après l'intégration documentaire de ML4 via [PR #663](https://github.com/mcleland147/sfia-workspace/pull/663), Morris a validé les **arbitrages A1 (reprise ciblée des préparations), A2 (révision D4 depuis le projet), A3 (pas de nouveau moteur d'actions Nora)** et autorisé la publication de la qualification et du contrat **candidat** sur branche documentaire. [Décision](decisions/2026-11-07-convergence-ux-arbitrages.md) · [Dossier R5](../construction/convergence-ux-parcours-pilote-nora/qualification.md). **Contrat d'acceptation complet NON VALIDÉ ; code/Figma NON MODIFIÉS ; convergence NOT STARTED / BUILD NOT AUTHORIZED ; ML4 Git technique NOT STARTED / BUILD NOT AUTHORIZED.** Cette note prévaut sur les anciennes propositions restées dans les snapshots datés.
+> **2026-11-07 — CONVERGENCE UX / G3 A1+A2 VALIDATED SPEC MORRIS** : [contrat technique G3 v1.1 §7](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md) : A1 `GET /api/portfolio` additif, liste 25/page, pagination keyset et reprise sans POST ; A2 lien profond `/projects/{projectId}?surface=document&documentId={documentId}` read-only, révision D4 seulement sur action explicite avec version/corrélation. **G1 validé ; G2 source partiel avec L2 + PNG Figma hashés absents ; G3 choix A1/A2 validés mais préflight/contrat d'exécution à qualifier ; G4 NO GO Cursor ; G5 NOT RUN.** [Préflight G2](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md). Cette entrée prévaut sur les formulations candidates antérieures sans effacer leur historique.
+
+> **2026-11-07 — CONVERGENCE UX / DOSSIER G2-G3 ACTUALISÉ** : les pièces [préflight Figma G2](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md), [contrat technique G3 v1 candidat](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md) et [revue des gates](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/revue-gates-g2-g3.md) sont intégrées comme **préparation validée en orientation par Morris**. G1 reste `VALIDATED SPEC` ; G2-`Source PARTIAL` (L2 et PNG SHA-256 incomplets) ; G3-`CANDIDATE` (volumétrie A1 et lien profond A2 à borner) ; G4 **sans GO Cursor** ; G5 `NOT RUN`. Préflight G2 bloquant **avant tout code UI**, calibration image G5 après le premier rendu, sans ouvrir ML4 technique ni ML5 produit. Cette note est prioritaire sur les snapshots précédents, qui restent historiques.
+
+> **2026-11-07 — EXTENSION F1 INSPECTION VALIDÉE MORRIS** : le [record F1](decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) complète les variantes du rail partagé à **personnel=246 / projet=246 / conversation=240 / inspection=244 CSS px** ; 04/18/19 sont les références d'inspection, 19 D8 reste hors construction de convergence. [Contrat UX v0.5](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) · [préparation G2/G3](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md). **G1 validé ; G2 extraction partielle ; G3 candidat non accepté ; aucun GO Cursor et aucune recette PASS.** Cet état prévaut sur les snapshots « trois variantes » ci-dessous.
+
+> **ÉTAT COURANT CONVERGENCE UX — DÉCISION MORRIS P1/P2/P3/F1/F2 VALIDATED SPEC (2026-11-07)** : suite à la [validation du parcours et des critères de fidélité](decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md), le [contrat de convergence v0.4](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) fixe P1 reprise OPEN/non liée, P2 révision D4 protégée dans projet, P3 shell partagé, F1 variantes de rail **246/246/240 px**, F2 objectif 0 / maximum 2 CSS px sur rectangles stables. **G1 validé ; G2 DIP partiel (8 frames/55 nœuds, source non figée, seuil image non calibré) ; G3 non préparé ; G4 sans GO Cursor ; G5 NOT RUN.** Cette entrée prévaut sur les anciennes annotations candidates de 2026-11-07, qui restent archivées ci-dessous. [Dossier](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md) · [L2 partiel](../ux-ui/releves-geometriques-convergence-l2-partiel.json).
+
+
+> **R5 / CONVERGENCE UX — PROTOCOLE DE FIDÉLITÉ FIGMA CANDIDAT (2026-11-07)** : [contrat d'acceptation v0.3](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) et [protocole mesuré R3](../ux-ui/protocole-fidelite-figma-runtime.md) préparés avec [11 relevés L1 partiels](../ux-ui/releves-geometriques-convergence-l1.json). L'intention de fidélité a l'accord de principe Morris ; **P1–P3, rail 240/246, tolérances et pack L2 restent à finaliser**, sans GO code. L'intégration documentaire ne clôture pas la convergence ni ML4.
+
+
+> **QUALIFICATION DE CONVERGENCE UX — DÉCISION MORRIS DU 2026-11-07 :** après l'intégration documentaire de ML4 via [PR #663](https://github.com/mcleland147/sfia-workspace/pull/663), Morris a validé les **arbitrages A1 (reprise ciblée des préparations), A2 (révision D4 depuis le projet), A3 (pas de nouveau moteur d'actions Nora)** et autorisé la publication de la qualification et du contrat **candidat** sur branche documentaire. [Décision](decisions/2026-11-07-convergence-ux-arbitrages.md) · [Dossier R5](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md). **Contrat d'acceptation complet NON VALIDÉ ; code/Figma NON MODIFIÉS ; convergence NOT STARTED / BUILD NOT AUTHORIZED ; ML4 Git technique NOT STARTED / BUILD NOT AUTHORIZED.** Cette note prévaut sur les anciennes propositions restées dans les snapshots datés.


 > **DÉCISION DE TRAJECTOIRE MORRIS DU 2026-11-07 (contenu validé, Git sur branche candidate) :** ML4 couvre l'accès GitHub à la carte, les intégrations, la lecture Nora et la publication documentaire Git native gouvernée (D6/D7/D8/D9, PR puis merge distinct) ; ML5 couvre la réalisation technique Cursor. Voir [décision](decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md). **ML4 NOT STARTED / BUILD NOT AUTHORIZED ; UX FIGMA 218–235 VALIDATED SPEC Morris, aucun merge documentaire, aucune implémentation ML4, release ou ADOPTED.**
@@ -343,7 +343,7 @@

 **Git / CI :** [PR #661](https://github.com/mcleland147/sfia-workspace/pull/661) MERGED ; merge `56d263e83de7bb3af4a5b480131002684a5626ca` ; six commits ML3 intégrés, arbres `web/` et `cki/` identiques à la RECETTE `61fe295b` ; [CI pré-merge 42332186084](https://github.com/mcleland147/sfia-workspace/actions/runs/42332186084) et [CI post-merge 42333954356](https://github.com/mcleland147/sfia-workspace/actions/runs/42333954356) SUCCESS (Next validate exécuté, migration 001→007, Required Gate PASS). Le résultat PG `PG-DBFAIL-03` n'a pas été réellement exécuté, malgré suite comptabilisée verte.

-**Preuves LIVE :** [RCT-02 T01–T08](../construction/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md) 8/8 PASS ; [C03 intercycles](../construction/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md) : ouverture de CONCEPTION_FONCTIONNELLE et second échange cognitif, même projet RECETTE, rév.7/journal7, CKI02 `RESOLVED` pin 0.2.0, aucun nouveau GO lors de l'échange B ; `DELIVERED` n'est **pas** prouvé indépendamment.
+**Preuves LIVE :** [RCT-02 T01–T08](../construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md) 8/8 PASS ; [C03 intercycles](../construction/historique-livraisons/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md) : ouverture de CONCEPTION_FONCTIONNELLE et second échange cognitif, même projet RECETTE, rév.7/journal7, CKI02 `RESOLVED` pin 0.2.0, aucun nouveau GO lors de l'échange B ; `DELIVERED` n'est **pas** prouvé indépendamment.

 **Réserves transférées :** isolation cookies ENV-01 A (**avant STABLE**), restauration PostgreSQL (**avant promotion applicable**), exécution réelle `PG-DBFAIL-03` sur PG SAFE-01 (qualification reprise/DB), preuve CKI `DELIVERED` si le niveau supérieur la requiert, R6 E2E/REAL globale (**NOT STARTED**). Le libellé CI « 001→006 » reste cosmétique ; le script a réellement migré jusqu'à 007. Les limites des sources et des captures historiques sont conservées.

@@ -359,7 +359,7 @@
 - **SAFE-01 / déconnexion PostgreSQL :** pas de nouvelle contre-épreuve exigée pour le merge ML2. `PG-DBFAIL-03` exécuté localement sur PostgreSQL éphémère selon Cursor ; en CI, le test **retourne sans exercer son oracle** si ce service manque, tout en étant inclus dans les 93 PASS. Limite de preuve conservée, **non bloquante pour l'acceptation ML2** ; ne pas écrire `CI DISCONNECT PROVEN`.
 - **Comparaison formelle ChatGPT↔Nora :** **non exigée dans cette campagne ML2** par Morris, sans effacer le protocole transverse R5 §14 ni empêcher une comparaison ultérieure sur un besoin justifié.
 - **`modelApplied` souvent `UNVERIFIED` :** report explicitement accepté ; instrumentation réelle du modèle/effort à réexaminer avec l'observabilité à une étape pertinente, sans prétendre la métadonnée prouvée.
-- **GitHub OAuth :** preuve LIVE et acceptation utilisateur **historiques ML1** sur build `PMCGeil9wv8DZNBfEGf4H`, documentées dans [spécification ML1 §15.2](../construction/ml1-entree-et-continuite/specification-technique.md) et [delivery-history](../construction/delivery-history.md). **Non rejoué en ML2** ; ne pas dégrader cet acquis en « jamais testé » ni le déclarer requalifié sur `54fc4e9c`.
+- **GitHub OAuth :** preuve LIVE et acceptation utilisateur **historiques ML1** sur build `PMCGeil9wv8DZNBfEGf4H`, documentées dans [spécification ML1 §15.2](../construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md) et [delivery-history](../construction/delivery-history.md). **Non rejoué en ML2** ; ne pas dégrader cet acquis en « jamais testé » ni le déclarer requalifié sur `54fc4e9c`.
 - **Review Pack :** insuffisance formelle d'extraits/diffs du handoff dernier cycle, connue et non bloquante dans l'arbitrage produit ; aucun micro-cycle documentaire dédié.
 - **Routage des PR :** #655–#658 restent OPEN/non mergées ; leurs HEAD sont tous ancêtres du candidat #659 ; éviter le double merge. **Clôture/requalification de ces PR et merge #659 soumis au GO Morris distinct.**

@@ -367,7 +367,7 @@

 ## R5 — Trajectoire ML2 intégrée avant RECETTE (arbitrage Morris 2026-11-05 — branche candidate)

-**Décision stratégique APPROUVÉE EN CONTENU :** [Decision Record de trajectoire](decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md) ; complément de [référence delivery R5 §17](../construction/reference-delivery-r5.md) ; contrat [ML2 §17](../construction/ml2-production-et-capitalisation-nora/specification-technique.md), [QA §10](../construction/ml2-production-et-capitalisation-nora/matrice-tracabilite.md) et [observabilité R4](../architecture-technique/contrat-observabilite-transverse.md). Ces éléments sont **sur branches candidates**, pas sur la baseline main. Aucune modification de la sortie R1–R4 ni du périmètre de preuve historique ML1.
+**Décision stratégique APPROUVÉE EN CONTENU :** [Decision Record de trajectoire](decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md) ; complément de [référence delivery R5 §17](../construction/reference-delivery-r5.md) ; contrat [ML2 §17](../construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md), [QA §10](../construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md) et [observabilité R4](../architecture-technique/contrat-observabilite-transverse.md). Ces éléments sont **sur branches candidates**, pas sur la baseline main. Aucune modification de la sortie R1–R4 ni du périmètre de preuve historique ML1.

 | Dimension de trajectoire | Résultat accepté en stratégie | Condition avant RECETTE ML2 |
 | --- | --- | --- |
@@ -413,7 +413,7 @@
 ## R5 — préparation intégrée / qualification ML1 (historique pré-construction, 2026-11-04)

 - **Source de vérité Git :** [#646](https://github.com/mcleland147/sfia-workspace/pull/646) merged sur `main@a0b80b9ecd64149ed51f87235ae246e197e66462` ; [#647](https://github.com/mcleland147/sfia-workspace/pull/647) merged puis relu à `main@5a972f291ef8819b179d879ae73b5943307ec3c1`. #647 intègre 12 fichiers documentaires, pas de runtime ; required gate GitHub `SUCCESS`, build historique `SKIPPED` ; aucune CI Next ni test applicatif revendiqué.
-- **Préparation R5 sur `main` :** [référence de delivery](../construction/reference-delivery-r5.md), [qualification ML1](../construction/ml1-entree-et-continuite/qualification.md), [spécification ML1 candidate v0.3](../construction/ml1-entree-et-continuite/specification-technique.md), [matrice](../construction/ml1-entree-et-continuite/matrice-tracabilite.md), [inventaire R2](../construction/ml1-entree-et-continuite/inventaire-r2.csv), [revue transverse](../construction/ml1-entree-et-continuite/revue-coherence-technique.md), [versioning produit](product-versioning.md) et routage Next-only du guide/template v2.6.
+- **Préparation R5 sur `main` :** [référence de delivery](../construction/reference-delivery-r5.md), [qualification ML1](../construction/historique-livraisons/ml1-entree-et-continuite/qualification.md), [spécification ML1 candidate v0.3](../construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md), [matrice](../construction/historique-livraisons/ml1-entree-et-continuite/matrice-tracabilite.md), [inventaire R2](../construction/historique-livraisons/ml1-entree-et-continuite/inventaire-r2.csv), [revue transverse](../construction/historique-livraisons/ml1-entree-et-continuite/revue-coherence-technique.md), [versioning produit](product-versioning.md) et routage Next-only du guide/template v2.6.
 - **ML1 — capacité et acceptation de principe :** entrée du Pilote, portefeuille personnel, préparation durable, Nora cognitive minimale, première ressource D4 versionnée, création explicite idempotente, même fil visible après passage sas→projet. Stack proposée et **acceptée sur le principe** : Next.js/React/TypeScript, Better Auth avec GitHub OAuth pour l'identité Studio, PostgreSQL/Drizzle, OpenAI Agents SDK derrière D3, Vitest/Playwright. Le modèle des API, du DDL, des sessions, de la reprise, du stockage et les versions exactes restent à démontrer et stabiliser **avec le lot technique**.
 - **Contrats validés préservés :** D1 identité, D2 sas/création, D3 messages, D4 documents, interfaces D5–D9 sans déclenchement implicite de cycle, HumanDecision, Git ou Cursor. R3 : référence Figma native à consulter par composant ; R4 : V-A, une seule vérité et PostgreSQL. Corpus 103 références D1/D2, oracles A01–A16 (A11 Git partiel), aucun test exécuté.
 - **Versioning et environnement :** politique produit validée en contenu et routeur sur `main` ; aucune version produit initiale ni candidate RECETTE attribuée, `STABLE = NOT AVAILABLE` ; le journal des deliveries naîtra avec le premier code. ENV-01 exige lanes isolées et build au SHA réel, sans preuve d'implémentation actuelle.
@@ -519,7 +519,7 @@

 **Référence :** [décision](decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md). **ML4 — Collaborer et publier avec Git** : GitHub seul connecteur réel, page « Paramètres → Intégrations », installation/autorisation à la carte, lecture/version/provenance pour Nora, révision D4, publication documentaire via D6/D7/D8/D9 avec branche/commit/PR et merge autorisé séparément. **ML5 — Faire réaliser et vérifier avec Cursor** : contrat technique, instruction exacte, identité/exécuteur Cursor, tentative, STOP/reprise et preuve D8, avec D9 si nécessaire ; aucun second moteur d'effets.

-**Pièces propriétaires :** [qualification](../construction/ml4-integration-git/qualification-impact-ml4-ml5.md), [contrat d'acceptation](../construction/ml4-integration-git/contrat-acceptation.md), [matrice](../construction/ml4-integration-git/matrice-acceptation.md), [brief Figma](../construction/ml4-integration-git/brief-ux-figma.md), [spécification technique candidate](../construction/ml4-integration-git/specification-technique.md). Tracer R1 E2E07, R2 41 RG/36 PF historiques et N-01..N-27, R3 171–205 et nouvelles surfaces, R4 ADR/QA, R5 code/tests/preuves lorsqu'ils existeront.
+**Pièces propriétaires :** [qualification](../construction/historique-livraisons/ml4-integration-git/qualification-impact-ml4-ml5.md), [contrat d'acceptation](../construction/historique-livraisons/ml4-integration-git/contrat-acceptation.md), [matrice](../construction/historique-livraisons/ml4-integration-git/matrice-acceptation.md), [brief Figma](../construction/historique-livraisons/ml4-integration-git/brief-ux-figma.md), [spécification technique candidate](../construction/historique-livraisons/ml4-integration-git/specification-technique.md). Tracer R1 E2E07, R2 41 RG/36 PF historiques et N-01..N-27, R3 171–205 et nouvelles surfaces, R4 ADR/QA, R5 code/tests/preuves lorsqu'ils existeront.

 **Gates :** synchronisation documentaire D2 → Figma et validation visuelle Morris → consolidation des contrats et test de faisabilité fournisseur → GO Cursor SFIA v2.6 → construction/tests/recette REAL → revue et acceptation Morris distinctes. **ML4 non implémenté / pas de GO build ; R6 non démarré ; aucune STABLE, release ou ADOPTED.** Les réserves ML1–ML3 ne sont pas effacées.

@@ -527,6 +527,6 @@

 ## R5 — Préparation ML4 et convergence UX avant construction Git (2026-11-07)

-**Décision Morris :** finaliser et intégrer la documentation ML4, dont la conception Figma **218–235 et INDEX 388:425 VALIDATED SPEC UX**, puis qualifier et construire la convergence UX du parcours réellement implémenté ML1–ML3 **avant** le développement technique Git ML4. [Décision d'ordonnancement](decisions/2026-11-07-ml4-ux-validation-convergence.md), [registre UX](../ux-ui/integration-git-ux-ml4.md), [revue de préparation](../construction/ml4-integration-git/revue-preparation-ml4.md).
+**Décision Morris :** finaliser et intégrer la documentation ML4, dont la conception Figma **218–235 et INDEX 388:425 VALIDATED SPEC UX**, puis qualifier et construire la convergence UX du parcours réellement implémenté ML1–ML3 **avant** le développement technique Git ML4. [Décision d'ordonnancement](decisions/2026-11-07-ml4-ux-validation-convergence.md), [registre UX](../ux-ui/integration-git-ux-ml4.md), [revue de préparation](../construction/historique-livraisons/ml4-integration-git/revue-preparation-ml4.md).

 **État :** R5 IN PROGRESS ; ML1 CLOSE avec réserves, ML2 recette acceptée avec réserves, ML3 CLOSE avec réserves ; ML4 **préparation documentaire en candidature / UX validée en conception / NON IMPLÉMENTÉ / GO BUILD ABSENT**. La publication de cet addendum ne constitue ni un merge sur `main`, ni un GO de construction, ni STABLE/release/ADOPTED.
```

### projects/sfia-studio-next/governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md

Blob final : f34b951b31fb2b2ddaa934158a42833875714351
```diff
--- HEAD:projects/sfia-studio-next/governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md
+++ projects/sfia-studio-next/governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md
@@ -8,7 +8,7 @@
 | Objet | Arbitrage de **périmètre et de séquencement** de la construction ML2 avant RECETTE |
 | Nature | Décision de trajectoire R5 ; **aucun nouvel ADR R4**, aucune révision du SEF/SFIA v2.6 |
 | Source d'autorité | Validation explicite Morris en conversation le 2026-11-05, après revue des options A/B/C et accord pour la **trajectoire C** |
-| Sources propriétaires | [Roadmap](../roadmap.md), [R5 référence delivery](../../construction/reference-delivery-r5.md), [ML2 spécification](../../construction/ml2-production-et-capitalisation-nora/specification-technique.md), [ML2 matrice](../../construction/ml2-production-et-capitalisation-nora/matrice-tracabilite.md), [contrat observabilité](../../architecture-technique/contrat-observabilite-transverse.md), [R5 §14 cognition comparative](../../construction/reference-delivery-r5.md#14-qualification-cognitive-comparative-chatgpt--nora--orientation-transversale-validée-morris-2026-11-04) |
+| Sources propriétaires | [Roadmap](../roadmap.md), [R5 référence delivery](../../construction/reference-delivery-r5.md), [ML2 spécification](../../construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md), [ML2 matrice](../../construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md), [contrat observabilité](../../architecture-technique/contrat-observabilite-transverse.md), [R5 §14 cognition comparative](../../construction/reference-delivery-r5.md#14-qualification-cognitive-comparative-chatgpt--nora--orientation-transversale-validée-morris-2026-11-04) |
 | Branche de rédaction | `docs/next-ml2-integrated-strategy-20261105` basée sur `docs/next-transverse-observability-20261105@0e83824fd059d0074375a698b71e8dce53860fd9` |
 | État Git au pré-check | `main@6e4406c63639330c7826423cdcf08f06ff019eed` ; PR #655 OPEN/DRAFT `08b89360` ; PR #656 OPEN `a0d805e9` ; branche observabilité `0e83824f` ; Git local **NON OBSERVÉ** |
```

### projects/sfia-studio-next/governance/decisions/2026-11-07-convergence-ux-arbitrages.md

Blob final : f15d0c3ae71a3a2c1c39d53b82917a98db37e1c4
```diff
--- HEAD:projects/sfia-studio-next/governance/decisions/2026-11-07-convergence-ux-arbitrages.md
+++ projects/sfia-studio-next/governance/decisions/2026-11-07-convergence-ux-arbitrages.md
@@ -27,4 +27,4 @@

 **Suite autorisée maintenant :** terminer la préparation du **contrat d'acceptation candidat** et de la matrice `CU-01..16 / UXC-01..14`, puis revue Morris. **Suite non autorisée :** démarrage de construction, écriture technique, PR ou merge sans GO distinct.

-**Sources du dossier :** [qualification](../../construction/convergence-ux-parcours-pilote-nora/qualification.md), [contrat d'acceptation candidat](../../construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md), [R3](../../ux-ui/audit-couverture-ux-r3.md), [R5](../../construction/reference-delivery-r5.md).
+**Sources du dossier :** [qualification](../../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md), [contrat d'acceptation candidat](../../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md), [R3](../../ux-ui/audit-couverture-ux-r3.md), [R5](../../construction/reference-delivery-r5.md).
```

### projects/sfia-studio-next/governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md

Blob final : 3677a2e54532ea9668c1262a3f983a93b00680f1
```diff
--- HEAD:projects/sfia-studio-next/governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md
+++ projects/sfia-studio-next/governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md
@@ -24,8 +24,8 @@
 - **G5 — Réception runtime :** **NOT RUN** ; preuves HTTP/PG/BROWSER/LIVE ciblées au SHA candidat, comparaison géométrique et visuelle puis revue Morris.

 ## Pièces et suite
-- [Dossier de sécurisation approuvé sur ses orientations](../../construction/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md).
-- [Contrat de réception du lot](../../construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) et [qualification](../../construction/convergence-ux-parcours-pilote-nora/qualification.md).
+- [Dossier de sécurisation approuvé sur ses orientations](../../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md).
+- [Contrat de réception du lot](../../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) et [qualification](../../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md).
 - [R3 — contrat de transposition](../../ux-ui/contrat-transposition-figma-code.md), [protocole](../../ux-ui/protocole-fidelite-figma-runtime.md), [L1](../../ux-ui/releves-geometriques-convergence-l1.json), [L2 partiel](../../ux-ui/releves-geometriques-convergence-l2-partiel.json), [référence R5](../../construction/reference-delivery-r5.md).

 **Publication documentaire + merge approuvés par Morris.** La fusion valide la **traçabilité des décisions déjà prises**, pas la complétude L2 ni l'acceptation du fonctionnement de l'application.
@@ -40,4 +40,4 @@

 **Application :** ne pas forcer les écrans 04/18 à 246 px ; la compatibilité avec le composant unique s'obtient par la variante `inspection`, pas par la duplication des vues ou le changement des valeurs Figma. **F2** inchangé : cible 0 CSS px, borne ≤2 CSS px sur rectangles stables à conditions identiques, aucun débordement/troncature non voulu.

-**Gates inchangés :** G1 = `VALIDATED SPEC` y compris cette extension F1 ; **G2 partiel** (source Figma non figée, L2 non exhaustif, calibrage de diff image absent), G3 à préparer, G4 sans GO Cursor, G5 tests non exécutés. [Dossier G2/G3 candidat](../../construction/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md).
+**Gates inchangés :** G1 = `VALIDATED SPEC` y compris cette extension F1 ; **G2 partiel** (source Figma non figée, L2 non exhaustif, calibrage de diff image absent), G3 à préparer, G4 sans GO Cursor, G5 tests non exécutés. [Dossier G2/G3 candidat](../../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md).
```

### projects/sfia-studio-next/governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md

Blob final : dd2024d562968e9f8d2fa6685b3ec4477f0007b9
```diff
--- HEAD:projects/sfia-studio-next/governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md
+++ projects/sfia-studio-next/governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md
@@ -20,8 +20,8 @@

 - **Intégration :** [PR #661](https://github.com/mcleland147/sfia-workspace/pull/661) MERGED ; `main@56d263e83de7bb3af4a5b480131002684a5626ca`, parents `7f1f41c3` + `03b38e5d`, six commits ML3 intégrés.
 - **CI :** [pré-merge 42332186084](https://github.com/mcleland147/sfia-workspace/actions/runs/42332186084) et [post-merge 42333954356](https://github.com/mcleland147/sfia-workspace/actions/runs/42333954356) PASS ; validate Next exécuté, migration `007` appliquée, Required Gate PASS ; 112 unit, 142 PG comptabilisés (voir réserve spécifique), 10 Playwright FAKE.
-- **RECETTE :** `61fe295b6704e820694d2379e7f6ab1814143172`, build `ZCkIWQ341KK1KOHTD1a5L`, schéma `007_ml3_pilotage_decisions` ; T01–T08 **8/8 PASS ciblés**, rapport [RCT-02](../../construction/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md).
-- **C03 LIVE intercycles :** ouverture de `CONCEPTION_FONCTIONNELLE` puis dialogue sans mutation ; révision et journal 7 ; CKI `02-conception-fonctionnelle` RESOLVED, pin `0.2.0` ; Nora produit des comportements métier, responsabilités, refus et critères observables. [Preuve C03](../../construction/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md). La projection RESOLVED ne prouve pas à elle seule `DELIVERED`.
+- **RECETTE :** `61fe295b6704e820694d2379e7f6ab1814143172`, build `ZCkIWQ341KK1KOHTD1a5L`, schéma `007_ml3_pilotage_decisions` ; T01–T08 **8/8 PASS ciblés**, rapport [RCT-02](../../construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md).
+- **C03 LIVE intercycles :** ouverture de `CONCEPTION_FONCTIONNELLE` puis dialogue sans mutation ; révision et journal 7 ; CKI `02-conception-fonctionnelle` RESOLVED, pin `0.2.0` ; Nora produit des comportements métier, responsabilités, refus et critères observables. [Preuve C03](../../construction/historique-livraisons/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md). La projection RESOLVED ne prouve pas à elle seule `DELIVERED`.
 - **Handoff post-merge :** `sfia/review-handoff@5647872e3951f21390a91cf917926643d0dae1a5` ; blob `21756038943da6ec70829baa7e20a093d51470b8`.
 - **Intégrité :** l'arbre applicatif `web/` et le corpus `cki/` du merge sont identiques au candidat recetté ; la présente décision documentaire ne change aucun fonctionnement.
```

### projects/sfia-studio-next/governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md

Blob final : af97aa3a5259891c3aff590687d47f346a8043b1
```diff
--- HEAD:projects/sfia-studio-next/governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md
+++ projects/sfia-studio-next/governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md
@@ -62,7 +62,7 @@
 - **Vérité :** réponse Nora reconstruite à partir de résultats observés, et non d'une hypothèse de succès ; distinguer cognition, résultat applicatif et tâche globale.
 - **Cohérence UI :** ML4C n'introduit pas un design divergent sans contrat ; ML4D consolide toute la surface pertinente sans effacer la valeur fonctionnelle.
 - **Preuve :** différencier `DOCUMENTED / VALIDATED SPEC / IMPLEMENTED / COVERAGE VERIFIED / BEHAVIOR PROVEN / ADOPTED` ; critères mesurables et suites/exit des réserves.
-- **Dépendances :** [diagnostic CP1](../../construction/reconciliation-produit/README.md), [synthèse X-01..08](../../construction/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md), [qualification UX historique](../../construction/convergence-ux-parcours-pilote-nora/qualification.md) et [roadmap R5](../roadmap.md) servent de sources, non de référentiels concurrents.
+- **Dépendances :** [diagnostic CP1](../../construction/historique-livraisons/reconciliation-produit/README.md), [synthèse X-01..08](../../construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md), [qualification UX historique](../../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md) et [roadmap R5](../roadmap.md) servent de sources, non de référentiels concurrents.

 ## 6. Autorité et limites du présent GO
```

### projects/sfia-studio-next/governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md

Blob final : 22bb8816dd4656e47f145d773b690aa96ad8c3de
```diff
--- HEAD:projects/sfia-studio-next/governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md
+++ projects/sfia-studio-next/governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md
@@ -12,7 +12,7 @@

 ## 1. Objet et portée de la décision

-Morris valide le **Gate B avec les réserves présentées en revue** : le diagnostic [ML4B/CP1](../../construction/reconciliation-produit/README.md) et sa [synthèse transverse](../../construction/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md) sont **acceptés comme base de convergence**. L'objectif documentaire de réconciliation de ML4B est considéré **clôturé avec réserves**.
+Morris valide le **Gate B avec les réserves présentées en revue** : le diagnostic [ML4B/CP1](../../construction/historique-livraisons/reconciliation-produit/README.md) et sa [synthèse transverse](../../construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md) sont **acceptés comme base de convergence**. L'objectif documentaire de réconciliation de ML4B est considéré **clôturé avec réserves**.

 Cette acceptation porte sur la suffisance du diagnostic pour préparer une convergence responsable. **Elle ne prouve pas les comportements de Studio Next et ne clôture pas la réception globale historique ML4.** Les 628 références RG/PF indexées, sept parcours E2E R1 et 43 étapes rapprochées ne sont ni 628 tests PASS ni sept parcours BEHAVIOR PROVEN. Les preuves historiques restent limitées à leurs SHAs, lanes et niveaux d'observation.

@@ -48,7 +48,7 @@

 ## 4. Suite autorisée et interdictions

-**Autorisé par cette décision :** finaliser le [contrat candidat CP2](../../construction/convergence-fonctionnelle/qualification-cp2.md) selon la **méthode en quatre temps** — qualification des écarts, diagnostic causal, convergence intégrée, preuves de parcours — et préparer les arbitrages de construction.
+**Autorisé par cette décision :** finaliser le [contrat candidat CP2](../../validation-qualite/qualification-integree/convergence-fonctionnelle/qualification-cp2.md) selon la **méthode en quatre temps** — qualification des écarts, diagnostic causal, convergence intégrée, preuves de parcours — et préparer les arbitrages de construction.

 **Non autorisé :** GO technique Cursor, code/DB/CI/Figma, publication Git REAL du produit, PR/merge de dépôt, Git `main`, convergence ML4D exécutée, ML5, STABLE, release ou `ADOPTED`. Les GO techniques, PR et merges restent séparés, à l'autorité de Morris.
```

### projects/sfia-studio-next/governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md

Blob final : cddd11fd3441ea57d43f40717542f7c24d58c6c8
```diff
--- HEAD:projects/sfia-studio-next/governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md
+++ projects/sfia-studio-next/governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md
@@ -7,7 +7,7 @@
 | **Décision exprimée et validée** | **VALIDATED IN CONTENT BY MORRIS — ORIENTATION PRODUIT ET CONCEPTION FONCTIONNELLE** |
 | **Nature** | Décision de gouvernance produit / modification du fonctionnement cible Next |
 | **Portée** | Relation Pilote–Nora–Studio ; compréhension et mobilisation des capacités D1–D9, selon leur disponibilité réelle |
-| **Sources** | [Conception validée](../../construction/convergence-fonctionnelle/conception-qualification-semantique-mobilisation-gouvernee.md) ; [vision conduite des intentions](../../cadrage/conduite-intentions-continuite-cognitive-nora-studio.md) ; [contrat ML4C](../../construction/convergence-fonctionnelle/contrat-convergence-fonctionnelle-integree.md) |
+| **Sources** | [Conception validée](../../conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md) ; [vision conduite des intentions](../../cadrage/conduite-intentions-continuite-cognitive-nora-studio.md) ; [contrat ML4C](../../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md) |
 | **État Git de référence** | `main@6d237452680640324eeadbb18f4601fd7de99850` ; produit candidat PR #676 `2416e2ee25662821b015407346c64ec204f67488` (**OPEN / NON MERGÉ**) |
 | **Nature de cette trace** | Formalisation documentaire de l'arbitrage explicite du 12/11 ; aucun verdict technique ou LIVE nouveau |
 | **Limite du mandat** | Publication documentaire sur branche dédiée uniquement ; **pas de GO code/DB/CI, PR, merge, promotion, release, Gate C ni ADOPTED** |
@@ -53,7 +53,7 @@

 ## 5. Complément Morris du 12 novembre 2026 — validation des principes techniques

-Après revue du [contrat technique de qualification sémantique et mobilisation gouvernée](../../construction/convergence-fonctionnelle/contrat-technique-qualification-semantique-mobilisation-gouvernee.md), Morris confirme **« OK GO, je valide l'ensemble »**, portant sur les cinq principes soumis lors de la revue.
+Après revue du [contrat technique de qualification sémantique et mobilisation gouvernée](../../architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md), Morris confirme **« OK GO, je valide l'ensemble »**, portant sur les cinq principes soumis lors de la revue.

 **Arbitrages complémentaires validés en contenu :**
```

### projects/sfia-studio-next/governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md

Blob final : ef1e0fce4536d22ae60be077cffae5252eac30e3
```diff
--- HEAD:projects/sfia-studio-next/governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md
+++ projects/sfia-studio-next/governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md
@@ -38,9 +38,9 @@

 ### 3.1 Recette utilisateur

-Le [cahier UAT](../../construction/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md) couvre 53 scénarios S01–S07.
+Le [cahier UAT](../../validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md) couvre 53 scénarios S01–S07.

-La consolidation du [journal UAT](../../construction/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md) distingue :
+La consolidation du [journal UAT](../../validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md) distingue :

 - **12 scénarios PASS** sur la campagne manuelle Q4 du candidat `11f7077e` ;
 - **16 scénarios** disposant uniquement d'un PASS UAT historique sur un candidat antérieur ;
```

## Diffs des 24 fichiers déplacés dont les liens ont changé

Diff entre le blob HEAD du chemin source et le fichier à sa destination. Le texte hors URL est identique. Vingt-six autres déplacements de cette passe conservent les octets du blob source ; ils n'ont pas de diff de contenu.

### construction/convergence-fonctionnelle/cadrage-correctif-continuite-pilote-nora-documents.md -> conception-fonctionnelle/nora/cadrage-correctif-continuite-pilote-nora-documents.md

Blob source : 14f3261e6817e2c74423442eb2239d92153898c8
Blob final : 9ac7a93f85e74afba2fdf3cd882ad35b69a60fbc
```diff
--- construction/convergence-fonctionnelle/cadrage-correctif-continuite-pilote-nora-documents.md
+++ conception-fonctionnelle/nora/cadrage-correctif-continuite-pilote-nora-documents.md
@@ -1092,8 +1092,8 @@
 **Intégration ultérieure :** [PR #676](https://github.com/mcleland147/sfia-workspace/pull/676) MERGED le 15/11/2026, candidat `11f7077e`, `main@05e71a7166562211b1c8c168a40dcd35e4f8c8a3`. Le tree `projects/sfia-studio-next/web` est identique au candidat ; CI post-merge [43736293441](https://github.com/mcleland147/sfia-workspace/actions/runs/43736293441) PASS.

 **As-built intégré :**
-- [Continuité cognitive, historique long et D4](as-built-continuite-nora-documents.md) — provenance scellée, récupération longue et tests déterministes ;
-- [Qualification sémantique et mobilisation gouvernée](as-built-qualification-semantique-mobilisation-gouvernee-20261112.md) ;
+- [Continuité cognitive, historique long et D4](../../construction/as-built/convergence-fonctionnelle/as-built-continuite-nora-documents.md) — provenance scellée, récupération longue et tests déterministes ;
+- [Qualification sémantique et mobilisation gouvernée](../../construction/as-built/convergence-fonctionnelle/as-built-qualification-semantique-mobilisation-gouvernee-20261112.md) ;
 - tests et services présents dans `projects/sfia-studio-next/web`.

 Ces documents prouvent des **portions implémentées et testées** dans les limites déclarées, pas l'exécution exhaustive de chaque option ou clause v0.7. En particulier, ne pas transformer les candidats O-05/O-06, index PG, transports SDK longs, concurrence et preuves LIVE en « entièrement prouvés » par déduction.
```

### construction/convergence-fonctionnelle/conception-qualification-semantique-mobilisation-gouvernee.md -> conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md

Blob source : 88f387aa3ae847a5098e6d0d620d8da9a36d71ee
Blob final : 3314cba14c7025ceffcc901bbe41292d921a5ac6
```diff
--- construction/convergence-fonctionnelle/conception-qualification-semantique-mobilisation-gouvernee.md
+++ conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md
@@ -9,7 +9,7 @@
 | Source technique analysée | `mcleland147/sfia-workspace` ; `main@6d237452680640324eeadbb18f4601fd7de99850` ; candidat PR #676 `2416e2ee25662821b015407346c64ec204f67488` (**non fusionné**) |
 | Responsabilité de décision | Morris ; rédaction/qualification ChatGPT ; réalisation technique Cursor sous mandat SFIA v2.6 distinct |
 | Source de l'orientation | [Décision du 12/11 — qualification sémantique Nora](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) |
-| Contrats associés | [Convergence ML4C](contrat-convergence-fonctionnelle-integree.md) ; [conduite des intentions](../../cadrage/conduite-intentions-continuite-cognitive-nora-studio.md) ; [conduite Nora R2](../../conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md) |
+| Contrats associés | [Convergence ML4C](contrat-convergence-fonctionnelle-integree.md) ; [conduite des intentions](../../cadrage/conduite-intentions-continuite-cognitive-nora-studio.md) ; [conduite Nora R2](../contexte-et-conduite-gouvernee-de-nora.md) |
 | Portée du GO | Validation de conception et préparation documentaire ; **aucun nouveau GO Cursor, PR, merge, déploiement, release, Gate C ou ADOPTED** |

 ## 1. Résultat produit et invariant fondateur
@@ -24,7 +24,7 @@

 Audit statique du candidat `2416e2ee` : plusieurs fonctions reconnaissent des expressions du Pilote pour sélectionner des actes. Exemples démontrés : `qualifyStudioIntent`, `qualifyDocumentAct`, `qualifyPilotageIntent`, `qualifyPublicationMission`, `qualifyThreadTurn`, `qualifyCognitiveProfile` ; la sélection et la capitalisation de connaissances utilisent également des heuristiques lexicales. Le traitement des décisions emploie des rapprochements linguistiques bornés.

-Le cas utilisateur `S02-01` — Intervencia — a produit un **FAIL** : malgré une interdiction explicite de création, Studio a enrichi l'aperçu de projet, exposé une mission D2/D4 en attente et ajouté des diagnostics D3 à la réponse. **Aucune création effective de projet/document n'est démontrée par cette observation.** Les réserves `ML4C-A-006` et `ML4C-A-007` restent ouvertes dans le [journal de recette](journal-recette-utilisateur-ml4c.md).
+Le cas utilisateur `S02-01` — Intervencia — a produit un **FAIL** : malgré une interdiction explicite de création, Studio a enrichi l'aperçu de projet, exposé une mission D2/D4 en attente et ajouté des diagnostics D3 à la réponse. **Aucune création effective de projet/document n'est démontrée par cette observation.** Les réserves `ML4C-A-006` et `ML4C-A-007` restent ouvertes dans le [journal de recette](../../validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md).

 Le premier correctif local A-006/A-007 sur `2416e2ee` est **non commité, non intégré et REVIEW NOT READY** : le handoff `a9dceaf9` contient encore des cas de négations erronément qualifiés et un diff documentaire incomplet. Son éventuelle valeur doit être réconciliée avec la conception présente ; **ne pas le fusionner tel quel**.
```

### construction/convergence-fonctionnelle/contrat-convergence-fonctionnelle-integree.md -> conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md

Blob source : 8cfd6fd45d5157ab9eefa50bf3056c223b02a683
Blob final : fe546fec492b8bd470db2c7f8ece6c8b7284abf9
```diff
--- construction/convergence-fonctionnelle/contrat-convergence-fonctionnelle-integree.md
+++ conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md
@@ -9,7 +9,7 @@
 | **Source produit** | main@42aa373947446a8c20694b06c559ee0da1cba580 — PR #674 |
 | **Source de décision** | [Gate B accepté avec réserves](../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) et [trajectoire ML4C/ML4D](../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md) — sur branche candidate |
 | **Diagnostic T2** | sfia/review-handoff@768d32de9fc242dd88e9170ca46fa986e0eab40a ; blob 114ba0c2e36a0812bcffdd0894dfdc07cd399873 |
-| **Préparation CP2** | [Qualification et causes](qualification-cp2.md) ; [design S02/S03 validé](design-correctif-verite-effets-continuite.md) |
+| **Préparation CP2** | [Qualification et causes](../../validation-qualite/qualification-integree/convergence-fonctionnelle/qualification-cp2.md) ; [design S02/S03 validé](../../architecture-technique/nora/design-correctif-verite-effets-continuite.md) |
 | **Vérification** | Aucune exécution nouvelle du code, PostgreSQL, navigateur, Nora LIVE ou Git REAL pour cette validation documentaire |
 | **Portée du GO** | Morris valide le **contenu du contrat**, pas une réalisation, un effet provider, une publication technique, une PR, un merge, une promotion, le Gate C ou ADOPTED |

@@ -19,7 +19,7 @@

 L'audit du candidat produit `2416e2ee` a établi l'existence de classificateurs lexicaux métier D2/D3/D4/D5/D6/D9 et d'heuristiques de sélection/capitalisation. **Ils doivent être remplacés puis supprimés des chemins d'exécution**, une fois leur remplacement prouvé, et non conservés comme fallback. Les parseurs de formats, contrôles de droits, schémas, types, identifiants, sécurité, reprise, idempotence et preuve déterministes ne sont pas visés. Le contrôle final doit inventorier les appels et anciennes règles résiduels.

-**Conséquence ML4C :** traiter le problème dans une convergence intégrée (qualification D3, mobilisation, interfaces D2–D9, protection des effets, tests sémantiques/live, documentation cohérente), et **non** par accumulation de regex sur A-006/A-007. `S02-01` reste FAIL ; le correctif local non commité du 12/11 est `REVIEW NOT READY` ; aucune réception n'est anticipée. **Le [contrat technique de qualification sémantique](contrat-technique-qualification-semantique-mobilisation-gouvernee.md) est VALIDATED IN CONTENT BY MORRIS — AVEC RÉSERVES D'EXÉCUTABILITÉ** depuis le 12/11 (cinq principes approuvés : qualification structurée Nora, autorité propriétaire, acte humain source, persistance pré-effet, suppression des routeurs lexicaux métier). La compatibilité `@openai/agents@0.21.0`, les garanties D5/D6 et la persistance sans pivot DB restent à prouver ; **aucun GO de code, PR, merge ni RECETTE**.
+**Conséquence ML4C :** traiter le problème dans une convergence intégrée (qualification D3, mobilisation, interfaces D2–D9, protection des effets, tests sémantiques/live, documentation cohérente), et **non** par accumulation de regex sur A-006/A-007. `S02-01` reste FAIL ; le correctif local non commité du 12/11 est `REVIEW NOT READY` ; aucune réception n'est anticipée. **Le [contrat technique de qualification sémantique](../../architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md) est VALIDATED IN CONTENT BY MORRIS — AVEC RÉSERVES D'EXÉCUTABILITÉ** depuis le 12/11 (cinq principes approuvés : qualification structurée Nora, autorité propriétaire, acte humain source, persistance pré-effet, suppression des routeurs lexicaux métier). La compatibilité `@openai/agents@0.21.0`, les garanties D5/D6 et la persistance sans pivot DB restent à prouver ; **aucun GO de code, PR, merge ni RECETTE**.

 **Exigence documentaire d'exit :** synchroniser architecture Next, contrats R2 applicables, documentation technique `as-built`, tests, `delivery-history.md`, cahier/journal de recette et roadmap selon leurs gates, **dans la même livraison que les modifications de fonctionnement**. Le présent addendum n'altère pas les constats historiques du contrat CP2 daté du 11/11.

@@ -82,7 +82,7 @@

 ### S02 — Sas et création récupérable

-**Référence de design approuvé :** [Vérité des effets et continuité](design-correctif-verite-effets-continuite.md).
+**Référence de design approuvé :** [Vérité des effets et continuité](../../architecture-technique/nora/design-correctif-verite-effets-continuite.md).

 - Création explicitement décidée, projet unique et sans démarrage automatique de cycle, CKI, Git ou Cursor.
 - Perte d'ACK après commit : conserver la clé d'intention, réconcilier avant toute nouvelle mutation et ouvrir le projet **réel** autorisé.
@@ -92,7 +92,7 @@

 ### S03 — Document vrai et restitution Nora

-**Référence de design approuvé :** [Vérité des effets et continuité](design-correctif-verite-effets-continuite.md).
+**Référence de design approuvé :** [Vérité des effets et continuité](../../architecture-technique/nora/design-correctif-verite-effets-continuite.md).

 - CREATE/REVISE D4 : identifiants, version et résultat réels conservés après interruption.
 - Distinguer AVAILABLE, FAILED, CONFLICT, UNKNOWN et NOT_EXECUTED.
```

### construction/convergence-fonctionnelle/contrat-technique-qualification-semantique-mobilisation-gouvernee.md -> architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md

Blob source : 647bbca85c31453e7ff0d58684367c8e2edb8c9d
Blob final : 8f5a1b56cfe15bf7bdd493b91338e9ff5117923b
```diff
--- construction/convergence-fonctionnelle/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -4,7 +4,7 @@
 | --- | --- |
 | Date | 12 novembre 2026 — Europe/Paris |
 | Statut | **VALIDATED IN CONTENT BY MORRIS — CONTRAT TECHNIQUE DE PRINCIPE, AVEC RÉSERVES D'EXÉCUTABILITÉ / NO BUILD GO** (12/11/2026) |
-| Relation à la décision | [Décision de principe validée du 12/11](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) ; [conception fonctionnelle validée](conception-qualification-semantique-mobilisation-gouvernee.md) |
+| Relation à la décision | [Décision de principe validée du 12/11](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) ; [conception fonctionnelle validée](../../conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md) |
 | Objet | Traduction technique approuvée en principe, implémentable et testable après vérifications ciblées, **sans nouvelle autorité ni moteur parallèle** |
 | Base de lecture | `main@6d237452680640324eeadbb18f4601fd7de99850`, PR #676 `2416e2ee25662821b015407346c64ec204f67488` (OPEN/NON MERGÉ) |
 | Correctif local non publié | Branche Cursor annoncée `fix/next-ml4c-intent-authority-restitution-20261112`, contenu local **NON OBSERVÉ** depuis Git ; handoff `a9dceaf9` relu, verdict `REVIEW NOT READY` |
```

### construction/convergence-fonctionnelle/design-correctif-verite-effets-continuite.md -> architecture-technique/nora/design-correctif-verite-effets-continuite.md

Blob source : a14d43619871c2d35ca2a83e1609af92c620c7cd
Blob final : 52a9194326926f840855f3c0e709f12a90850e21
```diff
--- construction/convergence-fonctionnelle/design-correctif-verite-effets-continuite.md
+++ architecture-technique/nora/design-correctif-verite-effets-continuite.md
@@ -9,7 +9,7 @@
 | **Code de référence** | `mcleland147/sfia-workspace`, `main@42aa373947446a8c20694b06c559ee0da1cba580` |
 | **Diagnostic T2** | `sfia/review-handoff@768d32de9fc242dd88e9170ca46fa986e0eab40a`, blob `114ba0c2e36a0812bcffdd0894dfdc07cd399873` |
 | **Gouvernance** | [Gate B avec réserves](../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) ; [trajectoire ML4C → ML4D](../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md) |
-| **Référentiel de préparation** | [CP2](qualification-cp2.md), sur branche candidate documentaire, **non fusionnée** sur `main` |
+| **Référentiel de préparation** | [CP2](../../validation-qualite/qualification-integree/convergence-fonctionnelle/qualification-cp2.md), sur branche candidate documentaire, **non fusionnée** sur `main` |
 | **Effet du GO** | Publication de ce document et synchronisation factuelle du suivi ; **aucun GO Cursor, code, DB, nettoyage, LIVE, push projet supplémentaire, PR, merge ou promotion** |

 > **Frontière des preuves :** le diagnostic T2 reproduit le défaut UI D2 au navigateur et confirme une divergence de traitement entre les chemins D4. Il **n'établit pas** la cause exacte du défaut LIVE historique `ML4-REC-08`. Les preuves PG/DET/BROWSER ne démontrent pas un parcours LIVE/REAL end-to-end.
```

### construction/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md -> validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md

Blob source : 8dcb24832a09e9b9ab88f32af6ac7ac62a08be58
Blob final : 2bfb0068c16b5a77c9b071a1b0287e0a8dddf3a3
```diff
--- construction/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md
+++ validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md
@@ -1618,6 +1618,6 @@

 **Limites et réserves non closes :** `S05-06` et `S05-08` NOT PROVEN ; `S01-05` / A-002 TTL/panne≠auth PARTIAL ; ENV-R09 NOT VERIFIED ; Git REAL Studio (`S06-05/09/11`, `S07-01/05`) non prouvé ; Nora LIVE partiel ; `ML4C-A-014` sérialisation Markdown D4 MINEURE/OPEN (attention avant publication du contenu affecté), `S03-02-R01` et `S07-06-R01` UX. La recette n'a déclenché aucune publication Git REAL. RECETTE `:3200` / BUILD `0mTcR_VTrO_j6sIlW9Wdb` non mutée pendant la campagne technique et le merge, selon handoffs.

-**Décision de clôture documentaire :** [D2 du 15/11/2026](../../governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md) ; effectivité après merge documentaire vérifié. Ce journal ne donne pas de nouveau GO technique, STABLE, ML4D ou Gate C.
+**Décision de clôture documentaire :** [D2 du 15/11/2026](../../../governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md) ; effectivité après merge documentaire vérifié. Ce journal ne donne pas de nouveau GO technique, STABLE, ML4D ou Gate C.

 ---
```

### construction/convergence-fonctionnelle/qualification-cp2.md -> validation-qualite/qualification-integree/convergence-fonctionnelle/qualification-cp2.md

Blob source : 067657c1a2d3524020817bd777833a6ae7181423
Blob final : 16dc93a7e8f5459358efaa686fdde3271573f0c5
```diff
--- construction/convergence-fonctionnelle/qualification-cp2.md
+++ validation-qualite/qualification-integree/convergence-fonctionnelle/qualification-cp2.md
@@ -1,10 +1,10 @@
 # SFIA Studio Next — ML4C : préparation de la convergence fonctionnelle intégrée

-> **CP2 GLOBAL — VALIDÉ EN CONTENU AVEC RÉSERVES PAR MORRIS (11/11/2026)** : [contrat de convergence fonctionnelle intégrée](contrat-convergence-fonctionnelle-integree.md) ; S01–S07 sont les oracles de réception d'**un seul ML4C**, et non des lots autonomes. La revue de cohérence a confirmé la fidélité à la vision Pilote–Nora, au diagnostic ML4B et à Gate B. S02/S03 conservent leur [design correctif précédemment validé](design-correctif-verite-effets-continuite.md) ; les autres scénarios sont validés **en orientation**, leurs mécanismes techniques/proofs restant à qualifier. **ENV-01 reste OPEN** : inventaire read-only et isolation prouvée avant tests mutatifs, aucun cleanup sans GO. Nora LIVE historique ML4-REC-08 non clos ; Git REAL exige un mandat fournisseur distinct. **Pas de GO de construction ML4C, Cursor, PR, merge, ML4D, ML5 ni ADOPTED.** Le présent addendum prévaut sur les instantanés antérieurs « CP2 CANDIDATE » ci-dessous, conservés à titre historique.
-
-> **DESIGN CORRECTIF S02/S03 — VALIDÉ EN CONTENU PAR MORRIS (11/11/2026)** : [design intégré « Vérité des effets et continuité »](design-correctif-verite-effets-continuite.md) ; publication documentaire autorisée sur cette branche CP2 candidate. Il définit la reprise D2 après perte d'ACK, la restitution documentaire fidèle D3/D4, les critères de preuve, l'interface S05 et la condition préalable ENV-01. **Ce n'est ni la validation du contrat ML4C complet, ni un GO Cursor/build/DB/LIVE, ni une preuve de résolution LIVE de `ML4-REC-08`.** Les autres scénarios S01/S04/S05/S06/S07 restent à qualifier. Les statuts historiques du texte ci-dessous sont conservés comme instantanés antérieurs.
-
-> **GATE B — ACCEPTÉ AVEC RÉSERVES PAR MORRIS (11/11/2026)** : [décision de sortie ML4B/CP1](../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md), publiée sur la présente **branche candidate**. Le diagnostic ML4B est une base acceptée et son objectif documentaire clôturé avec réserves ; **les constats X-01..08, les preuves manquantes, les causes à établir et la préparation CP2 restent à traiter**. Ce document demeure `CP2 PREPARATION CANDIDATE`, il **n'est pas encore un contrat de construction approuvé**. Les mentions `GATE B OPEN` dans la préparation initiale sont des instantanés antérieurs. **Aucun GO Cursor, Figma, Git REAL, PR, merge ou ADOPTED.**
+> **CP2 GLOBAL — VALIDÉ EN CONTENU AVEC RÉSERVES PAR MORRIS (11/11/2026)** : [contrat de convergence fonctionnelle intégrée](../../../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md) ; S01–S07 sont les oracles de réception d'**un seul ML4C**, et non des lots autonomes. La revue de cohérence a confirmé la fidélité à la vision Pilote–Nora, au diagnostic ML4B et à Gate B. S02/S03 conservent leur [design correctif précédemment validé](../../../architecture-technique/nora/design-correctif-verite-effets-continuite.md) ; les autres scénarios sont validés **en orientation**, leurs mécanismes techniques/proofs restant à qualifier. **ENV-01 reste OPEN** : inventaire read-only et isolation prouvée avant tests mutatifs, aucun cleanup sans GO. Nora LIVE historique ML4-REC-08 non clos ; Git REAL exige un mandat fournisseur distinct. **Pas de GO de construction ML4C, Cursor, PR, merge, ML4D, ML5 ni ADOPTED.** Le présent addendum prévaut sur les instantanés antérieurs « CP2 CANDIDATE » ci-dessous, conservés à titre historique.
+
+> **DESIGN CORRECTIF S02/S03 — VALIDÉ EN CONTENU PAR MORRIS (11/11/2026)** : [design intégré « Vérité des effets et continuité »](../../../architecture-technique/nora/design-correctif-verite-effets-continuite.md) ; publication documentaire autorisée sur cette branche CP2 candidate. Il définit la reprise D2 après perte d'ACK, la restitution documentaire fidèle D3/D4, les critères de preuve, l'interface S05 et la condition préalable ENV-01. **Ce n'est ni la validation du contrat ML4C complet, ni un GO Cursor/build/DB/LIVE, ni une preuve de résolution LIVE de `ML4-REC-08`.** Les autres scénarios S01/S04/S05/S06/S07 restent à qualifier. Les statuts historiques du texte ci-dessous sont conservés comme instantanés antérieurs.
+
+> **GATE B — ACCEPTÉ AVEC RÉSERVES PAR MORRIS (11/11/2026)** : [décision de sortie ML4B/CP1](../../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md), publiée sur la présente **branche candidate**. Le diagnostic ML4B est une base acceptée et son objectif documentaire clôturé avec réserves ; **les constats X-01..08, les preuves manquantes, les causes à établir et la préparation CP2 restent à traiter**. Ce document demeure `CP2 PREPARATION CANDIDATE`, il **n'est pas encore un contrat de construction approuvé**. Les mentions `GATE B OPEN` dans la préparation initiale sont des instantanés antérieurs. **Aucun GO Cursor, Figma, Git REAL, PR, merge ou ADOPTED.**

 **Nature :** contrat de préparation CP2 **candidat** — support D0 de qualification et de revue Morris, non décision de construction.
```

### construction/convergence-ux-ui-globale/registre-central-revues.md -> validation-qualite/revues/convergence-ux-ui-globale/registre-central-revues.md

Blob source : e91125deacd6163cd0b3a6d03220569939c7c0c8
Blob final : bf6d7f4eb2f965566d8d5b7e5bd1deefdeb4778d
```diff
--- construction/convergence-ux-ui-globale/registre-central-revues.md
+++ validation-qualite/revues/convergence-ux-ui-globale/registre-central-revues.md
@@ -6,7 +6,7 @@
 | Finalité | Piloter les revues écran par écran, les décisions Morris, les ensembles de travaux et les preuves de recette, au fil de l'eau |
 | Cadre | **Un macro-lot ML4D** ; séquences de revue ≠ neuf macro-lots ou neuf cycles Cursor |
 | Référence Git contrôlée | `mcleland147/sfia-workspace` · `main@fd04888b8dbf8d9393098d82546076e85b812bb1` (merge PR #687 + #686 le 21/11/2026) · HEAD candidat produit `6a368653832be64d1da24f4a39b46fb1fb75a2d7` · code UAT `5ad8fa57e4d529726244ddfae394074f5ea65432` ancêtre ; build RECETTE `BtZP6qDx5oAw8jwPQSEhc` non promu |
-| État programme à cette référence | **main contient Ensembles 06 et 07. Ensemble 07 / Pilotage : UAT MORRIS ACCEPTED, réserve Acquis/À clarifier levée techniquement, 92 fichiers intégrés, PR #687 MERGED + #686 documentaire MERGED, CI post-merge #44912257289 SUCCESS (Next Required Gate PASS)**. Les réserves historiques, y compris Ensemble 05 Travail/Nora, restent ouvertes ; **Gate C OPEN / NO RELEASE / STABLE NOT AVAILABLE / ADOPTED NOT ACQUIRED**. Voir §3.13 et [PV E07](../../validation-qualite/ensemble-07-recette-utilisateur-20261121.md). |
+| État programme à cette référence | **main contient Ensembles 06 et 07. Ensemble 07 / Pilotage : UAT MORRIS ACCEPTED, réserve Acquis/À clarifier levée techniquement, 92 fichiers intégrés, PR #687 MERGED + #686 documentaire MERGED, CI post-merge #44912257289 SUCCESS (Next Required Gate PASS)**. Les réserves historiques, y compris Ensemble 05 Travail/Nora, restent ouvertes ; **Gate C OPEN / NO RELEASE / STABLE NOT AVAILABLE / ADOPTED NOT ACQUIRED**. Voir §3.13 et [PV E07](../../recettes/ensemble-07-recette-utilisateur-20261121.md). |
 | Autorité | Morris arbitre le produit, la cible UX, les gates et les GO techniques ; ChatGPT documente et qualifie ; Cursor exécute sous contrat SFIA v2.6 |
 | Publication | **v0.19 — branche de synchronisation `docs/next-e07-postmerge-state-20261121` issue de `main@fd04888b8dbf8d9393098d82546076e85b812bb1`** ; actualisation factuelle post-merge du registre et de la Roadmap, sans nouvelle décision de Gate C, doctrine, STABLE ni ADOPTED. Les états historiques restent datés. |

@@ -31,9 +31,9 @@
 | **02** | **Portefeuille / cockpit** | Vue personnelle, liste/cartes projets, préparations ouvertes, accès rapides, états vide/chargement/erreur | **Accepté par Morris — avec réserves de preuve et techniques** | **16/11/2026** | **UX-004** : maquettes Figma validées ; captures RECETTE desktop, rail fixe et défilement examinés ; « Nouveau projet » → sas et fil d'Ariane Intégrations vérifiés par Morris sur le candidat final `b05dacf…` ; voir §3.2 |
 | **03** | **Sas / préparation projet** | Ouverture/reprise, dialogue Nora, projection vivante, maturation, nomination, création explicite, passage au projet, continuité | **Vérifié avec réserves — parcours T1→T7 réussi ; acceptation formelle du lot non déclarée** | **16/11/2026** | **UX-005** : code `bd8e1672`, RECETTE `bURdIMEzv8pRSJCzgsiDf`, scénarios Morris conversationnels + création + rafraîchissement PASS ; **UX-005-R01** périmètre résumé appauvri après renommage ; voir §3.3 |
 | **04** | **Espace projet — structure commune** | Rail projet, en-tête, navigation entre surfaces, contexte et droits visibles, états d'activation et retours | **Accepté par Morris — visuel avec réserves** | **17/11/2026** | **UX-006** : comparaison qualitative de la capture utilisateur RECETTE `984d77a3` avec Figma `652:8`, correctifs layout/CP01/CP02 ; quatre cadres Figma de référence ; contrôles privés OAuth et variantes non tous rejoués ; voir §3.4 |
-| **05** | **Travail avec Nora** | Fil, compositeur, réponses/actions, activité/reprise, scroll et visionneuse | **Composition visuelle UAT acceptée avec réserves ; autres contrats UX en qualification** | **18/11/2026** | **UAT-01…08** sur candidat RECETTE rapporté `5c94c867` / build `IEINNuPl0bHWJOWkh0ZhG` : formes spontanées, séquence, matrice, graphes, arbre, parallélisme et synthèse examinés par Morris ; derniers correctifs UX-05 et UX-01 **acceptés**. [Dossier de réception bornée](grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md). **Ne vaut pas acceptation des 88 oracles de tous les sujets UX-002/007…010 ni clôture Ensemble 05/ML4D/Gate C**. |
+| **05** | **Travail avec Nora** | Fil, compositeur, réponses/actions, activité/reprise, scroll et visionneuse | **Composition visuelle UAT acceptée avec réserves ; autres contrats UX en qualification** | **18/11/2026** | **UAT-01…08** sur candidat RECETTE rapporté `5c94c867` / build `IEINNuPl0bHWJOWkh0ZhG` : formes spontanées, séquence, matrice, graphes, arbre, parallélisme et synthèse examinés par Morris ; derniers correctifs UX-05 et UX-01 **acceptés**. [Dossier de réception bornée](../../qualification-integree/grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md). **Ne vaut pas acceptation des 88 oracles de tous les sujets UX-002/007…010 ni clôture Ensemble 05/ML4D/Gate C**. |
 | **06** | **Documents et journal** | Bibliothèque, inspection, versions/révisions, sujets et décisions, points ouverts et états documentaires | **Accepté avec réserves ; intégré sur main** | **20/11/2026** | Ensemble 06 / **PR #683 MERGED**, CI post-merge PASS selon Roadmap ; réserves conservées, Gate C OPEN |
-| **07** | **Pilotage du projet** | Trajectoire, cycles, CKI, décisions, informations et états disponibles selon les capacités réellement construites | **Accepté Morris / MERGED / CI post-merge vérifiée** | **21/11/2026** | Ensemble 07 : [PR #687](https://github.com/mcleland147/sfia-workspace/pull/687) + [#686](https://github.com/mcleland147/sfia-workspace/pull/686) MERGED sur `main@fd04888b…` ; [run post-merge #44912257289](https://github.com/mcleland147/sfia-workspace/actions/runs/44912257289) SUCCESS ; RECETTE UAT `5ad8fa57` / `BtZP6qDx5oAw8jwPQSEhc` ; F2 Acquis/À clarifier 639/645/gap24 PASS ; [PV E07](../../validation-qualite/ensemble-07-recette-utilisateur-20261121.md). **Gate C OPEN** |
+| **07** | **Pilotage du projet** | Trajectoire, cycles, CKI, décisions, informations et états disponibles selon les capacités réellement construites | **Accepté Morris / MERGED / CI post-merge vérifiée** | **21/11/2026** | Ensemble 07 : [PR #687](https://github.com/mcleland147/sfia-workspace/pull/687) + [#686](https://github.com/mcleland147/sfia-workspace/pull/686) MERGED sur `main@fd04888b…` ; [run post-merge #44912257289](https://github.com/mcleland147/sfia-workspace/actions/runs/44912257289) SUCCESS ; RECETTE UAT `5ad8fa57` / `BtZP6qDx5oAw8jwPQSEhc` ; F2 Acquis/À clarifier 639/645/gap24 PASS ; [PV E07](../../recettes/ensemble-07-recette-utilisateur-20261121.md). **Gate C OPEN** |
 | **08** | **Git, publication et intégrations** | Surfaces Git, inspection/préparation, autorisation/états, paramètres intégrations, erreurs et refus, sans effet réel non autorisé | **À ouvrir — conception locale permise** | — | Prochaine revue : cadrage fonctionnel, parcours Pilote–Nora, wireframes ChatGPT et Figma ; **aucune implémentation Cursor/Git E08 autorisée par la sortie E07** |
 | **09** | **Variantes et cohérence transverses** | Responsive, clavier/focus, accessibilité, typographie, densité, rail/shell, états vides/attente/erreur, non-régression | À ouvrir | — | — |

@@ -46,18 +46,18 @@
 | ID | Ensemble / écran | Observation et source | Cible / référence | Décision Morris | Travaux / rattachement | État et preuve |
 |---|---|---|---|---|---|---|
 | `UX-001` | 06 — Documents / inspection | Réserve UAT `S03-02-R01` (15/11) : confort de lecture insuffisant dans l'inspecteur de document pour les contenus longs. **À reproduire sur la recette courante.** | Référence Figma précise et largeur utilisable à confronter en revue | **Non décidée** | À définir après revue ; candidat ergonomie / disposition de l'inspecteur | **Signalement hérité — non requalifié ML4D** ; capture et viewport à associer |
-| `UX-002` | 05 — Travail avec Nora / position de lecture | **REPRODUIT EN RECETTE le 17/11** : après Journal → Travail, le fil revient au premier message ; un rafraîchissement depuis une lecture intermédiaire produit le même défaut. Deux captures utilisateur du retour Journal ; rafraîchissement confirmé par Morris. | [Conception UX-002 v0.1](conception-ux-travail-avec-nora.md) : **dernier message par défaut** à l'ouverture, navigation, refresh, reconnexion et envoi ; suivre Nora si déjà en bas ; si relecture volontaire, maintenir la position et signaler la réponse avec flèche vers le bas. | **VALIDATED SPEC — Morris, 17/11/2026** ; arbitrage UX du défilement confirmé, sans GO technique ni adoption | Instruction de réalisation future à regrouper avec les besoins réels Ensemble 05 ; qualification code/scroll, tests retour/refresh, longs fils, réponse pendant relecture et accessibilité ; **pas de cycle Cursor engagé** | **Défaut observé / conception décidée / correction OPEN**. Candidat RECETTE `984d77a3` selon handoff ; aucune preuve corrective, aucun PASS post-correction |
-| `UX-007` | 05 — Travail avec Nora / réponses structurées et interactions | **RECETTE CampusFlow du 17/11 :** titres, paragraphes et tableaux visibles ; composition enrichie interactive non démontrée dans la capture. R1 §2.32, R2 D3/D4/D8/D9 et R3 §§23–25 applicables. | [Contrat intégré v0.7 — §§6–9](conception-ux-travail-avec-nora.md) : liberté A–F, grammaire enrichie sobre, **une réponse composite**, **choix conversationnels transmis immédiatement puis tous expirés dès le prochain message Pilote**, brouillon intact, six règles de progression et six règles sources/preuves, consultation historique indépendante. | **VALIDATED SPEC — MORRIS 17/11/2026 ; SUJET 02 CLOS EN CONCEPTION UX.** Choix visuels détaillés, protocole/persistance, résolution d'actions et architecture **NON DÉCIDÉS** | Ensemble 05 : qualifier rendu/contrat sémantique, scroll UX-002, états progressifs/UNKNOWN, provenance et droits, affichage mobile/accessibilité, non-régression ; **Sujets 03 à 05 arbitrés ; synthèse transverse Ensemble 05 à conduire**. Aucun GO Cursor ni implémentation lancée. | **25 oracles UX-NORA-01..25 candidats, aucun test exécuté sur correctif** ; code/RECETTE, BROWSER/LIVE et gates NON PROUVÉS |
-| `UX-008` | 05 — Travail avec Nora / Sujet 03 compositeur | **Figma Travail 652:8 / 94:214 et code main@997d4c4e** : compositeur sous le fil, `textarea`, `Envoyer`, mention PJ non fonctionnelle ; le brouillon libre est en `useState` dans le parcours inspecté. **Vidéo utilisateur du 17/11** : hauteur du compositeur ChatGPT augmente/réduit selon la saisie, avec plafond. **RECETTE locale du compositeur cible NON RÉEXAMINÉE**. | [Contrat intégré v0.7 — §10](conception-ux-travail-avec-nora.md) : **barre compacte une ligne**, `+` à gauche, envoi à droite, micro futur avant Envoi ; expansion fluide vers le haut, plafond adaptatif et scroll interne ; `Entrée` desktop = envoi, `Maj+Entrée` = nouvelle ligne, mobile nouvelle ligne + bouton ; brouillon conservé **par projet, navigateur courant, navigation et refresh**. | **VALIDATED SPEC BY MORRIS — 17/11/2026 ; SUJET 03 CLOS EN CONCEPTION UX**. Référence ergonomique vidéo approuvée, clavier desktop/mobile approuvé, option B conservation du brouillon approuvée ; **PJ/dictée reportées au chantier fonctionnel dédié**. | Qualifier implémentation du redimensionnement/accessibilité, isolation/persistance, états pending/UNKNOWN existants, non-effacement d'une saisie postérieure à l'envoi, non-régression UX-002/Sujet 02. **Aucun nouveau moteur, API/DB, GO Cursor ou lancement technique**. | **UX-COMP-01..13 candidats NON EXÉCUTÉS** ; vidéo utilisateur = référence de comportement souhaité, pas preuve Studio ; BROWSER/RECETTE mobile/desktop et stockage NON PROUVÉS. |
-| `UX-009` | 05 — Travail avec Nora / Sujet 04 activité, erreurs et reprise | **Capture RECETTE CampusFlow du 17/11** : bandeau « Nora prépare une réponse… » statique, sans animation visible ; **vidéo utilisateur ChatGPT du 17/11** : annonce initiale, étapes d'action contextuelles, progression, conclusion et réponse. **Références** R2 D3/D4/D6/D7/D8, R3, Figma Travail et code `main@997d4c4e`. Vidéo et capture consultées en conversation, non déposées comme preuves Git. | [Contrat intégré v0.7 — §11](conception-ux-travail-avec-nora.md) : attente animée sobre, étapes issues d'événements **réellement disponibles**, résultats honnêtes, activité longue sans faux progrès, résumé compact dépliable, erreurs localisées, contrôle de reprise avant retransmission et dialogue cognitif indépendant d'une tentative métier `UNKNOWN` lorsque permis. | **VALIDATED SPEC BY MORRIS — 17/11/2026 ; SUJET 04 CLOS EN CONCEPTION UX**. Principes d'activité progressive, historique et reprise approuvés ; aucun moteur de streaming, schéma d'état, événement technique ou animation pixel décidé. | Qualifier contrat/événements D3, tracés D7/D8, vérités des états, actions vérifiables, architecture, fuite d'informations, persistance et permissions, séparation fil/compositeur, continuité UX-002, mobile/accessibilité et cas ACK perdu. **Aucun GO Cursor ni nouvelle API autorisée**. | **UX-ACT-01..16 candidats NON EXÉCUTÉS** ; comportement cible validé, activité réelle et provenance des étapes **NON PROUVÉES** ; RECETTE/BROWSER/LIVE/REAL à réaliser. |
-| `UX-010` | 05 — Travail avec Nora / Sujet 05 visionneuse contextuelle | **Capture RECETTE CampusFlow du 17/11 :** rail gauche fixe, conversation/compositeur, panneau « En bref ». Figma Travail `652:8`, inspection `94:370`/`97:359` et code `main@997d4c4e` : chemin Documents dédié constaté, **visionneuse 50/50 intégrée à Travail non démontrée**. | [Contrat intégré v0.7 — §12](conception-ux-travail-avec-nora.md) : le panneau « En bref » est temporairement remplacé ; **rail fixe, moitié conversation + compositeur / moitié visionneuse sur l'espace hors rail**, agrandissement sur la zone utile, réduction/fermeture sans perdre le contexte ; **une seule visionneuse, changement d'objet sans nouveaux panneaux/onglets** ; lecture seule. | **VALIDATED SPEC BY MORRIS — 17/11/2026 ; SUJET 05 CLOS EN CONCEPTION UX**. Morris a confirmé la répartition moitié-moitié et la séparation **visualisation rapide Ensemble 05 / bibliothèque, édition et révision Ensemble 06**. La sélection d'extrait et l'action « Demander à Nora » dans Travail sont **hors de ce contrat**. | Qualifier structure CSS/rail, panneau « En bref », état de navigation, ressources réelles/provenance/droits, ouverture vers Documents, fil/brouillon/scroll UX-002, inspecteur mobile/zoom/focus, preuve Figma↔runtime. **Macro-lot de réalisation cohérent sous GO distinct ; aucun GO Cursor**. | **UX-VIEW-01..15 candidats NON EXÉCUTÉS** ; Figma référence, capture utilisateur et code main ne démontrent pas la disposition cible. **Ensemble 05 encore EN REVUE, synthèse transverse ouverte**. |
+| `UX-002` | 05 — Travail avec Nora / position de lecture | **REPRODUIT EN RECETTE le 17/11** : après Journal → Travail, le fil revient au premier message ; un rafraîchissement depuis une lecture intermédiaire produit le même défaut. Deux captures utilisateur du retour Journal ; rafraîchissement confirmé par Morris. | [Conception UX-002 v0.1](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md) : **dernier message par défaut** à l'ouverture, navigation, refresh, reconnexion et envoi ; suivre Nora si déjà en bas ; si relecture volontaire, maintenir la position et signaler la réponse avec flèche vers le bas. | **VALIDATED SPEC — Morris, 17/11/2026** ; arbitrage UX du défilement confirmé, sans GO technique ni adoption | Instruction de réalisation future à regrouper avec les besoins réels Ensemble 05 ; qualification code/scroll, tests retour/refresh, longs fils, réponse pendant relecture et accessibilité ; **pas de cycle Cursor engagé** | **Défaut observé / conception décidée / correction OPEN**. Candidat RECETTE `984d77a3` selon handoff ; aucune preuve corrective, aucun PASS post-correction |
+| `UX-007` | 05 — Travail avec Nora / réponses structurées et interactions | **RECETTE CampusFlow du 17/11 :** titres, paragraphes et tableaux visibles ; composition enrichie interactive non démontrée dans la capture. R1 §2.32, R2 D3/D4/D8/D9 et R3 §§23–25 applicables. | [Contrat intégré v0.7 — §§6–9](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md) : liberté A–F, grammaire enrichie sobre, **une réponse composite**, **choix conversationnels transmis immédiatement puis tous expirés dès le prochain message Pilote**, brouillon intact, six règles de progression et six règles sources/preuves, consultation historique indépendante. | **VALIDATED SPEC — MORRIS 17/11/2026 ; SUJET 02 CLOS EN CONCEPTION UX.** Choix visuels détaillés, protocole/persistance, résolution d'actions et architecture **NON DÉCIDÉS** | Ensemble 05 : qualifier rendu/contrat sémantique, scroll UX-002, états progressifs/UNKNOWN, provenance et droits, affichage mobile/accessibilité, non-régression ; **Sujets 03 à 05 arbitrés ; synthèse transverse Ensemble 05 à conduire**. Aucun GO Cursor ni implémentation lancée. | **25 oracles UX-NORA-01..25 candidats, aucun test exécuté sur correctif** ; code/RECETTE, BROWSER/LIVE et gates NON PROUVÉS |
+| `UX-008` | 05 — Travail avec Nora / Sujet 03 compositeur | **Figma Travail 652:8 / 94:214 et code main@997d4c4e** : compositeur sous le fil, `textarea`, `Envoyer`, mention PJ non fonctionnelle ; le brouillon libre est en `useState` dans le parcours inspecté. **Vidéo utilisateur du 17/11** : hauteur du compositeur ChatGPT augmente/réduit selon la saisie, avec plafond. **RECETTE locale du compositeur cible NON RÉEXAMINÉE**. | [Contrat intégré v0.7 — §10](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md) : **barre compacte une ligne**, `+` à gauche, envoi à droite, micro futur avant Envoi ; expansion fluide vers le haut, plafond adaptatif et scroll interne ; `Entrée` desktop = envoi, `Maj+Entrée` = nouvelle ligne, mobile nouvelle ligne + bouton ; brouillon conservé **par projet, navigateur courant, navigation et refresh**. | **VALIDATED SPEC BY MORRIS — 17/11/2026 ; SUJET 03 CLOS EN CONCEPTION UX**. Référence ergonomique vidéo approuvée, clavier desktop/mobile approuvé, option B conservation du brouillon approuvée ; **PJ/dictée reportées au chantier fonctionnel dédié**. | Qualifier implémentation du redimensionnement/accessibilité, isolation/persistance, états pending/UNKNOWN existants, non-effacement d'une saisie postérieure à l'envoi, non-régression UX-002/Sujet 02. **Aucun nouveau moteur, API/DB, GO Cursor ou lancement technique**. | **UX-COMP-01..13 candidats NON EXÉCUTÉS** ; vidéo utilisateur = référence de comportement souhaité, pas preuve Studio ; BROWSER/RECETTE mobile/desktop et stockage NON PROUVÉS. |
+| `UX-009` | 05 — Travail avec Nora / Sujet 04 activité, erreurs et reprise | **Capture RECETTE CampusFlow du 17/11** : bandeau « Nora prépare une réponse… » statique, sans animation visible ; **vidéo utilisateur ChatGPT du 17/11** : annonce initiale, étapes d'action contextuelles, progression, conclusion et réponse. **Références** R2 D3/D4/D6/D7/D8, R3, Figma Travail et code `main@997d4c4e`. Vidéo et capture consultées en conversation, non déposées comme preuves Git. | [Contrat intégré v0.7 — §11](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md) : attente animée sobre, étapes issues d'événements **réellement disponibles**, résultats honnêtes, activité longue sans faux progrès, résumé compact dépliable, erreurs localisées, contrôle de reprise avant retransmission et dialogue cognitif indépendant d'une tentative métier `UNKNOWN` lorsque permis. | **VALIDATED SPEC BY MORRIS — 17/11/2026 ; SUJET 04 CLOS EN CONCEPTION UX**. Principes d'activité progressive, historique et reprise approuvés ; aucun moteur de streaming, schéma d'état, événement technique ou animation pixel décidé. | Qualifier contrat/événements D3, tracés D7/D8, vérités des états, actions vérifiables, architecture, fuite d'informations, persistance et permissions, séparation fil/compositeur, continuité UX-002, mobile/accessibilité et cas ACK perdu. **Aucun GO Cursor ni nouvelle API autorisée**. | **UX-ACT-01..16 candidats NON EXÉCUTÉS** ; comportement cible validé, activité réelle et provenance des étapes **NON PROUVÉES** ; RECETTE/BROWSER/LIVE/REAL à réaliser. |
+| `UX-010` | 05 — Travail avec Nora / Sujet 05 visionneuse contextuelle | **Capture RECETTE CampusFlow du 17/11 :** rail gauche fixe, conversation/compositeur, panneau « En bref ». Figma Travail `652:8`, inspection `94:370`/`97:359` et code `main@997d4c4e` : chemin Documents dédié constaté, **visionneuse 50/50 intégrée à Travail non démontrée**. | [Contrat intégré v0.7 — §12](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md) : le panneau « En bref » est temporairement remplacé ; **rail fixe, moitié conversation + compositeur / moitié visionneuse sur l'espace hors rail**, agrandissement sur la zone utile, réduction/fermeture sans perdre le contexte ; **une seule visionneuse, changement d'objet sans nouveaux panneaux/onglets** ; lecture seule. | **VALIDATED SPEC BY MORRIS — 17/11/2026 ; SUJET 05 CLOS EN CONCEPTION UX**. Morris a confirmé la répartition moitié-moitié et la séparation **visualisation rapide Ensemble 05 / bibliothèque, édition et révision Ensemble 06**. La sélection d'extrait et l'action « Demander à Nora » dans Travail sont **hors de ce contrat**. | Qualifier structure CSS/rail, panneau « En bref », état de navigation, ressources réelles/provenance/droits, ouverture vers Documents, fil/brouillon/scroll UX-002, inspecteur mobile/zoom/focus, preuve Figma↔runtime. **Macro-lot de réalisation cohérent sous GO distinct ; aucun GO Cursor**. | **UX-VIEW-01..15 candidats NON EXÉCUTÉS** ; Figma référence, capture utilisateur et code main ne démontrent pas la disposition cible. **Ensemble 05 encore EN REVUE, synthèse transverse ouverte**. |
 | `UX-003` | 01 — Connexion et accès / entrée unifiée | Ancien login avec rail et messages techniques ; besoin de réunir présentation Studio et connexion, sans page vitrine séparée. Incident de RECETTE : LaunchAgent ML4C servait l'ancien écran sur `:3200`, depuis corrigé sans changer le code UX-003. | **Figma validé Morris** : desktop `574:425`, mobile `574:466`, session expirée `574:490` ; une entrée directe Studio/Nora + CTA GitHub. | **Conception validée**, puis **réception UX acceptée** par Morris le 16/11 ; pastille GitHub sombre explicitement acceptée ; desktop non prioritaire pour son usage. | Livraison Cursor locale candidate `a77a3a2bf7b942038d771fdcdd2e7a6410330784`, build `vYeNRRzvLN03N73wmcKkR` ; RECETTE `:3200` rétablie ; **aucun nouveau correctif demandé**. | **Accepté par Morris avec réserves de preuve** : desktop et expiration simulée vus en capture ; mobile accepté par déclaration sans capture ; OAuth callback LIVE et détection réelle d'expiration **NON PROUVÉS**. Voir §3.1. |
 | `UX-004` | 02 — Portefeuille / cockpit et rail personnel | Portefeuille initialement trop dispersé, rail non fixe, navigation redondante ; correction du lien « Nouveau projet » qui renvoyait sur le bouton du portefeuille et du breadcrumb « Portefeuille » sur Intégrations. | **Cinq frames Figma validées** (desktop nominal/défilé/vide, mobile nominal/défilé), rail personnel fixe 246 px ; démarrage de préparation D2 direct via le rail, sans création de projet implicite. | **Cible visuelle et réception utilisateur acceptées par Morris le 16/11**, après vérification des deux derniers parcours ; mobile explicitement non prioritaire et sans campagne visuelle Morris. | Candidat local final `b05dacf47983ed8d914c92619ede5ffe65ce9264`, tree web `467a46216d45651063c7fdfe328f15abec9fd2fc` ; RECETTE `:3200` build `20blGylSEta7201PgVvlw` ; création D2 `UNCERTAIN` honnête et single-flight document-scoped. | **Accepté par Morris avec réserves**, BROWSER 4 scénarios PASS selon Cursor, captures utilisateur desktop et confirmation directe des deux interactions ; F2/G5 mobile et OAuth LIVE non prouvés, pas d'idempotence multi-onglet/serveur. Voir §3.2. |
 | `UX-005` | 03 — Sas Nora / préparation, aperçu, création et continuité | Première recette : création et reprise fonctionnelles, mais intention métier écrasée par le renommage, question résolue persistante, état « Première intention » et hauteur limitée, bouton « Ajuster l'aperçu ». Après correctifs : conversation et projection cohérentes, création explicite et fil durable. | Figma Sas `607:3` / `607:62` / `607:131` / `607:203` / `607:277` ; conversation-first, pas de correction manuelle de l'aperçu, décision de créer réservée au Pilote. | **Morris a explicitement décidé la suppression du bouton et du formulaire « Ajuster l'aperçu »** et a autorisé les correctifs puis la bascule RECETTE. Scénario utilisateur achevé ; **proposition d'acceptation avec réserves, pas de décision formelle distincte de clôture globale**. | C1–C4 dans `6798219f`, R1/R2 dans `bd8e1672` ; pas de migration ; build RECETTE `bURdIMEzv8pRSJCzgsiDf` ; reserve `UX-005-R01` ; D4 global hors Sas. | **Parcours RECETTE T1→T7 + rafraîchissement PASS observés**, UNIT 419, PG 484, BROWSER FAKE 5 et S01–S07 PASS rapportés par Cursor ; LIVE observé par Morris sur les échanges du Sas, sans qualification exhaustive de frontière provider ; voir §3.3. |

 | `UX-006` | 04 — Espace projet / structure commune | Premières captures RECETTE : fil et compositeur englobés dans un même cadre, compositeur trop haut, vide inférieur, inspecteur trop court, introduction sur fond différencié sans séparateur ; correctif vertical `351aea96` ensuite bloqué par CP01 (réconciliation clippée) et CP02 (rail desktop absent sur mobile). | [Figma Travail `652:8`](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=652-8), Projet `652:58`, Navigation `652:108`, Indisponible `652:158` ; deux cartes indépendantes, compositeur bas, inspecteur haut/bas aligné, intro compacte, navigation conservée ; mobile via `studio-rail-mobile`. | **Morris accepte visuellement l'Ensemble 04 avec réserves le 17/11/2026**, après capture de la RECETTE corrigée ; aucune réception globale ML4D/autorisation Git ou STABLE. | Itérations locales successives `20fb41ba` → `a30e75c7` (fidélité visuelle) → `351aea96` (layout vertical, **jamais déployé**) → **`984d77a3`** (CP01/CP02) ; cutover sur RECETTE existante `:3200`, build `3LzvYPTQc-Km7St6nF97r`. | **Accepté par Morris avec réserves** : capture RECETTE Travail observée ; CP01-A..E/CP02, E04/T13/T16/F2/long-thread et build PASS selon Cursor ; `SC03–SC09` privés **USER_RECETTE_REQUIRED**, TypeScript 32 erreurs préexistantes, 3 tests de configuration GitHub App FAIL préexistants ; voir §3.4. |

-| `UX-011` | 07 — Projet / Trajectoire / CKI et méthode | RECETTE Equip'Campus (21/11) : Page 10 Figma, correction finale 50/50 Acquis/À clarifier observée et acceptée par Morris | [Page 10 Figma](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1069-100), 11 frames ; méthode v1.1 ; données illustratives ≠ données métier | **MORRIS UAT ACCEPTED (21/11)**, « c'est ok » après correction | Cycle 8 + correction TrajectoryBoard F2 sur 09.02/09.09 ; PR #687 92 fichiers MERGED ; Next post-merge CI #44912257289 SUCCESS ; [PV E07](../../validation-qualite/ensemble-07-recette-utilisateur-20261121.md) | **ACCEPTED / TECHNICALLY CLEARED / MERGED / POST-MERGE CI VERIFIED**, limites LIVE et Gate C préservées (§3.13) |
+| `UX-011` | 07 — Projet / Trajectoire / CKI et méthode | RECETTE Equip'Campus (21/11) : Page 10 Figma, correction finale 50/50 Acquis/À clarifier observée et acceptée par Morris | [Page 10 Figma](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1069-100), 11 frames ; méthode v1.1 ; données illustratives ≠ données métier | **MORRIS UAT ACCEPTED (21/11)**, « c'est ok » après correction | Cycle 8 + correction TrajectoryBoard F2 sur 09.02/09.09 ; PR #687 92 fichiers MERGED ; Next post-merge CI #44912257289 SUCCESS ; [PV E07](../../recettes/ensemble-07-recette-utilisateur-20261121.md) | **ACCEPTED / TECHNICALLY CLEARED / MERGED / POST-MERGE CI VERIFIED**, limites LIVE et Gate C préservées (§3.13) |

 **Ajout d'une nouvelle ligne :** une observation peut produire zéro modification (déjà conforme), une correction locale, une correction transverse, ou un sujet **hors périmètre ML4D à arbitrer**. Ne pas inscrire « résolu » avant la re-recette.

@@ -169,7 +169,7 @@

 ### 3.5. Revue UX-002 — Travail avec Nora, continuité de lecture (17/11/2026)

-**Source de conception unique :** [Conception UX — Travail avec Nora, v0.1](conception-ux-travail-avec-nora.md), §3–§5. Ce document est le **support intégré évolutif de l’Ensemble 05**, pas un registre concurrent ; les sujets suivants n'y seront spécifiés qu'après revue et arbitrage.
+**Source de conception unique :** [Conception UX — Travail avec Nora, v0.1](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md), §3–§5. Ce document est le **support intégré évolutif de l’Ensemble 05**, pas un registre concurrent ; les sujets suivants n'y seront spécifiés qu'après revue et arbitrage.

 | Objet | Résultat / frontière |
 |---|---|
@@ -184,7 +184,7 @@

 ### 3.6. Revue UX-007 — Nora, réponse structurée adaptative et interactions, réponses progressives et sources/preuves (17/11/2026)

-**Source intégrée :** [Conception UX Travail avec Nora v0.7, §§6–9](conception-ux-travail-avec-nora.md). Les exigences structurantes R1/R2 ne sont pas remplacées et les cinq blocs Figma R3 sont des exemples, non une matrice fixe. **Sujet 02 : CLOS EN CONCEPTION UX PAR MORRIS ; Ensemble 05 : EN REVUE.**
+**Source intégrée :** [Conception UX Travail avec Nora v0.7, §§6–9](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md). Les exigences structurantes R1/R2 ne sont pas remplacées et les cinq blocs Figma R3 sont des exemples, non une matrice fixe. **Sujet 02 : CLOS EN CONCEPTION UX PAR MORRIS ; Ensemble 05 : EN REVUE.**

 | Rubrique | État et décision |
 |---|---|
@@ -204,7 +204,7 @@

 ### 3.7. Revue UX-008 — Compositeur Nora : affichage, saisie et brouillon (17/11/2026)

-**Source intégrée :** [Conception UX Travail avec Nora v0.7 §10](conception-ux-travail-avec-nora.md). **Sujet 03 : CLOS EN CONCEPTION UX par Morris** ; conception fonctionnelle des pièces jointes et de la dictée **non incluse**. L'Ensemble 05 demeure **EN REVUE**.
+**Source intégrée :** [Conception UX Travail avec Nora v0.7 §10](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md). **Sujet 03 : CLOS EN CONCEPTION UX par Morris** ; conception fonctionnelle des pièces jointes et de la dictée **non incluse**. L'Ensemble 05 demeure **EN REVUE**.

 | Rubrique | État et arbitrage |
 |---|---|
@@ -222,7 +222,7 @@

 ### 3.8. Revue UX-009 — Activité de Nora, erreurs et reprise (17/11/2026)

-**Source intégrée :** [Conception UX Travail avec Nora v0.7 §11](conception-ux-travail-avec-nora.md). **Sujet 04 : CLOS EN CONCEPTION UX par Morris** ; l'Ensemble 05 demeure **EN REVUE** et aucune activité runtime nouvelle n'est prouvée.
+**Source intégrée :** [Conception UX Travail avec Nora v0.7 §11](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md). **Sujet 04 : CLOS EN CONCEPTION UX par Morris** ; l'Ensemble 05 demeure **EN REVUE** et aucune activité runtime nouvelle n'est prouvée.

 | Rubrique | État et arbitrage |
 |---|---|
@@ -240,7 +240,7 @@

 ### 3.9. Revue UX-010 — Visionneuse contextuelle et cohérence du fil (17/11/2026)

-**Source intégrée :** [Conception UX Travail avec Nora v0.7 §12](conception-ux-travail-avec-nora.md). **Sujet 05 : CLOS EN CONCEPTION UX par Morris ; Ensemble 05 : EN REVUE**, synthèse transverse et preuves non acquises.
+**Source intégrée :** [Conception UX Travail avec Nora v0.7 §12](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md). **Sujet 05 : CLOS EN CONCEPTION UX par Morris ; Ensemble 05 : EN REVUE**, synthèse transverse et preuves non acquises.

 | Rubrique | État et arbitrage |
 |---|---|
@@ -257,7 +257,7 @@

 ### 3.10. Revue transverse de cohérence — Sujets 01 à 05 (17/11/2026)

-**Référence intégrée :** [Conception Travail avec Nora v0.7 §13](conception-ux-travail-avec-nora.md). **Mandat Morris :** réaliser la jointure autonome des cinq décisions déjà validées et corriger à la marge, sans nouveau choix produit. **Verdict : `SPEC CROSS-REVIEW CONSISTENT — DOCUMENTED`**, au niveau **conception uniquement** ; aucune recette ni implémentation prouvée.
+**Référence intégrée :** [Conception Travail avec Nora v0.7 §13](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md). **Mandat Morris :** réaliser la jointure autonome des cinq décisions déjà validées et corriger à la marge, sans nouveau choix produit. **Verdict : `SPEC CROSS-REVIEW CONSISTENT — DOCUMENTED`**, au niveau **conception uniquement** ; aucune recette ni implémentation prouvée.

 | Jointure examinée | Clarification consignée | Réserve de preuve |
 |---|---|---|
@@ -278,7 +278,7 @@

 **Source technique :** [Review Pack Full de qualification, cycle read-only](https://github.com/mcleland147/sfia-workspace/blob/1f93c421de3263cfe9f38b2d2ff94aa0862b2900/sfia-review-handoff/latest-chatgpt-review.md), verdict **TECHNICAL QUALIFICATION READY WITH RESERVES**. Cursor rapporte l'analyse sur un **candidat local** `984d77a3` et RECETTE `:3200` / `3LzvYPTQc-Km7St6nF97r` ; ce constat n'est pas une vérification Git distante du HEAD produit ni une preuve de réalisation de l'Ensemble 05. Aucun fichier produit modifié selon le cycle.

-**Arbitrages individuels Morris post-qualification :** décisions exprimées en conversation et **intégrées à [contrat technique v0.2 §1.1](contrat-technique-travail-avec-nora.md)**. Elles valident les orientations, **pas** les types d'API, schémas de données physiques, nouvelles capacités ou preuves runtime.
+**Arbitrages individuels Morris post-qualification :** décisions exprimées en conversation et **intégrées à [contrat technique v0.2 §1.1](../../../architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md)**. Elles valident les orientations, **pas** les types d'API, schémas de données physiques, nouvelles capacités ou preuves runtime.

 | ID | Orientation approuvée | Conditions / frontières |
 |---|---|---|
@@ -294,7 +294,7 @@

 ### 3.12. Actualisation Ensemble 05 — composition visuelle RECETTE et validation Morris (18/11/2026)

-**Source de vérité de cette actualisation :** [dossier de réconciliation et de préparation à la réception](grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md), [matrice canonique C-01…C-22 V0.10](grammaire-visuelle-conversationnelle/06-matrice-convergence-vision-realisation.md) publiée après la campagne, [dernier handoff Full](https://github.com/mcleland147/sfia-workspace/blob/dc9fd0ba16bef2f056a4f9cc294bf3506c09fa7d/sfia-review-handoff/latest-chatgpt-review.md), captures et verdicts Morris partagés en conversation le 18/11. Le candidat produit est local, non disponible comme commit Git distant ; son SHA/build et les preuves de cutover sont **rapportés par Cursor**, pas inspectés directement par ChatGPT sur le Mac.
+**Source de vérité de cette actualisation :** [dossier de réconciliation et de préparation à la réception](../../qualification-integree/grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md), [matrice canonique C-01…C-22 V0.10](../../qualification-integree/grammaire-visuelle-conversationnelle/06-matrice-convergence-vision-realisation.md) publiée après la campagne, [dernier handoff Full](https://github.com/mcleland147/sfia-workspace/blob/dc9fd0ba16bef2f056a4f9cc294bf3506c09fa7d/sfia-review-handoff/latest-chatgpt-review.md), captures et verdicts Morris partagés en conversation le 18/11. Le candidat produit est local, non disponible comme commit Git distant ; son SHA/build et les preuves de cutover sont **rapportés par Cursor**, pas inspectés directement par ChatGPT sur le Mac.

 **Décision utilisateur :** la **campagne de huit restitutions visuelles** est acceptée par Morris après correction. UAT-01…06 validés avec réserves initiales, UAT-07/08 initialement partiels puis corrections visuelles ; dernier contrôle sur UAT-07 (connexions/single revue) et UX-01 (alignement titre/icône) **explicitement accepté**. Le scroll horizontal du diagramme parallèle est accepté. Cela **ne clôt pas** les autres capacités contractuelles du fil Travail (UX-002, UX-008…010 et 88 oracles candidats) ni le Gate C.

@@ -328,7 +328,7 @@
 | RECETTE | SHA runtime UAT `5ad8fa57e4d529726244ddfae394074f5ea65432`, build `BtZP6qDx5oAw8jwPQSEhc`, `:3200` ; **candidat UAT ancêtre du HEAD #687 puis de main** | Aucun redéploiement RECETTE ni promotion STABLE par le merge ; fournisseurs Nora LIVE non qualifiés |
 | Décision Morris | Après capture finale 21/11 : « c'est ok », demande de finaliser recette, registre et intégration Git, puis préparer Ensemble 08 | **MORRIS UAT ACCEPTED / FINAL UX RESERVE TECHNICALLY CLEARED** ; Gate C OPEN / NO STABLE / NO ADOPTED |

-**Références :** [PV E07 final](../../validation-qualite/ensemble-07-recette-utilisateur-20261121.md) ; [méthodologie Figma v1.1](../../ux-ui/methodologie-contrat-figma-cursor.md) ; [Handoff final L3](https://github.com/mcleland147/sfia-workspace/blob/b89ba35f83950c35cb572d1b13a675e3cce6d031/sfia-review-handoff/latest-chatgpt-review.md) ; [Handoff expérimentation](https://github.com/mcleland147/sfia-workspace/blob/0b95a94d238fac668062e3499271dadd62813495/sfia-review-handoff/latest-chatgpt-review.md).
+**Références :** [PV E07 final](../../recettes/ensemble-07-recette-utilisateur-20261121.md) ; [méthodologie Figma v1.1](../../../ux-ui/methodologie-contrat-figma-cursor.md) ; [Handoff final L3](https://github.com/mcleland147/sfia-workspace/blob/b89ba35f83950c35cb572d1b13a675e3cce6d031/sfia-review-handoff/latest-chatgpt-review.md) ; [Handoff expérimentation](https://github.com/mcleland147/sfia-workspace/blob/0b95a94d238fac668062e3499271dadd62813495/sfia-review-handoff/latest-chatgpt-review.md).

 **Sortie Git — actualisée post-merge (21/11) :** candidat UAT `5ad8fa57…` ancêtre du HEAD final `6a368653…` ; [PR produit #687](https://github.com/mcleland147/sfia-workspace/pull/687) et [PR documentaire #686](https://github.com/mcleland147/sfia-workspace/pull/686) **MERGED** sur un commit commun `main@fd04888b8dbf8d9393098d82546076e85b812bb1` ; [CI post-merge #44912257289](https://github.com/mcleland147/sfia-workspace/actions/runs/44912257289) **SUCCESS**, Next Required Gate PASS. [Review Pack FULL L3 final](https://github.com/mcleland147/sfia-workspace/blob/52e0fc1c237ac366bb45777d7e0301a9cb2b6e0f/sfia-review-handoff/latest-chatgpt-review.md) régularisé et relu : 46 créations complètes + 46 diffs. **L'Ensemble 07 est clos sur le plan recette/merge/CI post-merge, sans clôture de Gate C ni adoption globale.** Ensemble 08 « Git, publication et intégrations » devient le prochain périmètre de conception ; aucun code ou publication E08 implicite.

@@ -361,7 +361,7 @@
 | **Portefeuille / UX-004** | 02 — Portefeuille et rail personnel ; `UX-004` | Portefeuille accessible, lisible, rail fixe et entrée directe vers le sas D2 ; breadcrumb cohérent | D1/D2 sans création de projet implicite ; garde single-flight document seulement ; aucun API/DB modifié ; F2 mobile non réceptionné | Cinq frames Figma, captures et validation utilisateur, 20 UNIT + 20 Playwright BROWSER/FAKE + 4 scénarios smoke RECETTE rapportés ; handoff distant | **RECETTE UX acceptée par Morris avec réserves le 16/11**, candidat local `b05dacf…` servi sur `:3200` ; sans push projet/PR/merge ni clôture ML4D |
 | **Sas Nora conversationnel / UX-005** | 03 — Préparation de projet, aperçu, création, reprise ; `UX-005`, `UX-005-R01` | Évoluer librement d'une intention vague vers un périmètre nommé et un projet créé par acte explicite, sans formulaire d'ajustement | Propriétés D2/D3 séparées ; qualifications structurées, currentness et provenance ; R1/R2 ; aucun second moteur Nora ni migration ; D4 global hors périmètre | C1–C4 `6798219f` puis R1/R2 `bd8e1672` ; UNIT 419, PG 484, BROWSER FAKE 5 rapportés ; S01–S07 PASS ; recette Morris T1→T7 et refresh OK sur RECETTE `bURdIMEzv8pRSJCzgsiDf` | **Livré en RECETTE, vérifié avec réserves le 16/11** ; correction `UX-005-R01` à rattacher à un lot pertinent ; **pas de décision formelle de clôture ML4D ou Gate C** ; aucun push produit, PR, merge ni STABLE. |
 | **Espace projet / structure commune — UX-006** | 04 — Rail projet, navigation, introduction, conversation/compositeur, inspecteur et états ; `UX-006` | Espace projet cohérent, fidèle aux frames de référence, lecture/saisie indépendantes, reprise accessible sans clipping et navigation desktop/mobile à leurs breakpoints | Ne pas transformer la structure commune en refonte fonctionnelle Nora ; OAuth privé et variantes non tous reçus par Morris ; aucune API/DB/migration ; `UX-002` reporté à l'ensemble 05 | Candidats locaux `a30e75c7` → `351aea96` (non déployé) → `984d77a3` ; CP01/CP02 et tests E04/F2/long-thread PASS DEV ; cutover RECETTE `3LzvYPTQc-Km7St6nF97r` ; capture et décision Morris du 17/11 ; handoff distant complet | **Accepté visuellement par Morris avec réserves le 17/11/2026** ; RECETTE sur `984d77a3` selon Cursor ; **aucun push projet/PR/merge/STABLE, Gate C OPEN**. |
-| **Travail avec Nora — composition visuelle en RECETTE, autres sujets non clôturés** | 05 : UX-002, UX-007…010 + UX-CROSS-01…10 ; **sous-corpus UAT-01…08 de composition** | Restitution conversationnelle adaptative intégrée, fidèle et lisible ; autres contrats du fil, du compositeur, de l'activité et de la visionneuse à qualifier distinctement | [Contrat technique v0.2](contrat-technique-travail-avec-nora.md) et M1–M5 validés en orientation ; droits/ACL, UX-002, activité réelle, sessionStorage, visionneuse et compatibilité PG historique non entièrement couverts par les huit UAT | UAT-01…08 examinés, corrections UX-01…07, handoffs SFIA v2.6, candidat RECETTE UAT `5c94c867` désormais ancestral de `main@b7de1fb0` (PR #681, tip `ac08b381`), [handoff final](https://github.com/mcleland147/sfia-workspace/blob/dc9fd0ba16bef2f056a4f9cc294bf3506c09fa7d/sfia-review-handoff/latest-chatgpt-review.md), [dossier](grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md). **88 oracles candidats ≠ huit UAT** | **Sous-campagne visuelle USER ACCEPTED WITH RESERVES — 18/11 ; produit mergé sur `main` (#681) ; docs PR #680 ; Ensemble 05 global NON CLOS ; Gate C OPEN ; NO STABLE/ADOPTED** |
+| **Travail avec Nora — composition visuelle en RECETTE, autres sujets non clôturés** | 05 : UX-002, UX-007…010 + UX-CROSS-01…10 ; **sous-corpus UAT-01…08 de composition** | Restitution conversationnelle adaptative intégrée, fidèle et lisible ; autres contrats du fil, du compositeur, de l'activité et de la visionneuse à qualifier distinctement | [Contrat technique v0.2](../../../architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md) et M1–M5 validés en orientation ; droits/ACL, UX-002, activité réelle, sessionStorage, visionneuse et compatibilité PG historique non entièrement couverts par les huit UAT | UAT-01…08 examinés, corrections UX-01…07, handoffs SFIA v2.6, candidat RECETTE UAT `5c94c867` désormais ancestral de `main@b7de1fb0` (PR #681, tip `ac08b381`), [handoff final](https://github.com/mcleland147/sfia-workspace/blob/dc9fd0ba16bef2f056a4f9cc294bf3506c09fa7d/sfia-review-handoff/latest-chatgpt-review.md), [dossier](../../qualification-integree/grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md). **88 oracles candidats ≠ huit UAT** | **Sous-campagne visuelle USER ACCEPTED WITH RESERVES — 18/11 ; produit mergé sur `main` (#681) ; docs PR #680 ; Ensemble 05 global NON CLOS ; Gate C OPEN ; NO STABLE/ADOPTED** |
 | **Documents et Journal — Ensemble 06** | 06 — Bibliothèque et Journal V4 | Lecture, sujets/décisions, inspection | Capacités E06 acceptées avec réserves | PR #683 MERGED ; CI PASS ; PV E06 | **MERGED avec réserves conservées** |
 | **Projet / Trajectoire / CKI — Ensemble 07** | 07 — Pilotage et cycle CADRAGE | Conduite de projet, continuité des étapes, UX Page 10 | Préserver invariants D5/D6 et provenance CKI ; LIVE Nora non prouvée | UAT ACCEPTED ; F2 50/50 PASS ; 92 fichiers PR #687, CI post-merge #44912257289 PASS | **UAT ACCEPTED / MERGED / POST-MERGE CI VERIFIED** ; réserves conservées, voir §3.13 / PV E07 |
 | *Autres ensembles suivants à constituer après arbitrages* | 08–09 | — | — | — | **Aucun GO supplémentaire implicite** |
@@ -374,25 +374,25 @@

 **État acquis au 17/11/2026 :** les ensembles **01 Connexion (UX-003)** et **02 Portefeuille (UX-004)** sont acceptés par Morris avec réserves ; **03 Sas Nora (UX-005)** est vérifié avec la réserve mineure `UX-005-R01` ; **04 Espace projet / structure commune (UX-006) est accepté visuellement avec réserves** sur RECETTE `984d77a3` / build `3LzvYPTQc-Km7St6nF97r`. Cette décision s'applique à la **structure commune et à la capture Travail effectivement examinée**, sans réception intégrale de tous les états ni adoption produit.

-**Suite engagée : Ensemble 05 — Travail avec Nora EN REVUE.** UX-002 / `S07-06-R01` reste **REPRODUITE / correction OPEN**. **Sujets 01–05 VALIDATED SPEC BY MORRIS** (UX-002, UX-007..010) ; **revue de jointure DOCUMENTED** (§3.10, [Conception Travail avec Nora v0.7 §13](conception-ux-travail-avec-nora.md)). **Aucune réalisation ni conformité runtime, streaming ou visionneuse 50/50 prouvés** par cette écriture. Suite : [page 05 Figma](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=700-38) réalisée et visuellement approuvée ; [contrat technique intégré v0.2](contrat-technique-travail-avec-nora.md) **CANDIDATE/DOCUMENTED**, [qualification technique FULL](https://github.com/mcleland147/sfia-workspace/blob/1f93c421de3263cfe9f38b2d2ff94aa0862b2900/sfia-review-handoff/latest-chatgpt-review.md) **READY WITH RESERVES**, **M1–M5 VALIDATED BY MORRIS en orientation**. Reste à établir les détails techniques et le mandat Cursor **sous GO Delivery distinct**, sans absorber Ensemble 06.
+**Suite engagée : Ensemble 05 — Travail avec Nora EN REVUE.** UX-002 / `S07-06-R01` reste **REPRODUITE / correction OPEN**. **Sujets 01–05 VALIDATED SPEC BY MORRIS** (UX-002, UX-007..010) ; **revue de jointure DOCUMENTED** (§3.10, [Conception Travail avec Nora v0.7 §13](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md)). **Aucune réalisation ni conformité runtime, streaming ou visionneuse 50/50 prouvés** par cette écriture. Suite : [page 05 Figma](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=700-38) réalisée et visuellement approuvée ; [contrat technique intégré v0.2](../../../architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md) **CANDIDATE/DOCUMENTED**, [qualification technique FULL](https://github.com/mcleland147/sfia-workspace/blob/1f93c421de3263cfe9f38b2d2ff94aa0862b2900/sfia-review-handoff/latest-chatgpt-review.md) **READY WITH RESERVES**, **M1–M5 VALIDATED BY MORRIS en orientation**. Reste à établir les détails techniques et le mandat Cursor **sous GO Delivery distinct**, sans absorber Ensemble 06.

 **La publication documentaire du contrat technique v0.2 enregistre les arbitrages M1–M5 sans adopter de schéma physique ni autoriser le développement ; Gate C reste OPEN.**

-**Actualisation au 18/11/2026 (supplante uniquement le statut opérationnel daté du 17/11, sans réécrire l'historique) :** la chaîne de **composition visuelle Nora** a été construite, déployée en RECETTE sur le candidat `5c94c867` et reçue par Morris sur les **huit scénarios UAT** avec réserves. La preuve et les limites sont au [§3.12](#312-actualisation-ensemble-05--composition-visuelle-recette-et-validation-morris-18112026) et dans le [dossier de réconciliation V0.2](grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md). La matrice C-01…22, les sources 01–05, la conception UX Travail, le contrat technique et le journal delivery ont été synchronisés sur **la branche documentaire candidate**.
+**Actualisation au 18/11/2026 (supplante uniquement le statut opérationnel daté du 17/11, sans réécrire l'historique) :** la chaîne de **composition visuelle Nora** a été construite, déployée en RECETTE sur le candidat `5c94c867` et reçue par Morris sur les **huit scénarios UAT** avec réserves. La preuve et les limites sont au [§3.12](#312-actualisation-ensemble-05--composition-visuelle-recette-et-validation-morris-18112026) et dans le [dossier de réconciliation V0.2](../../qualification-integree/grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md). La matrice C-01…22, les sources 01–05, la conception UX Travail, le contrat technique et le journal delivery ont été synchronisés sur **la branche documentaire candidate**.

 **Addendum intégration Git (même jour, v0.17) :** après remédiation CI (tests/fixtures alignés au produit actuel, Required Gate PASS run `44400455666`), le **produit ML4D a été mergé** via PR [#681](https://github.com/mcleland147/sfia-workspace/pull/681) → `main@b7de1fb0` (tip `ac08b381`). Le SHA UAT `5c94c867` / build `IEINNuPl0bHWJOWkh0ZhG` reste la **référence RECETTE immuable** (non redéployée). **Le reste des contrats de l'Ensemble 05 n'est pas réputé exhaustivement recetté** ; vérification ACL lecture seule et réconciliation documentaire encore ouvertes ; `Gate C OPEN`, `NO RELEASE`, `ADOPTED` non ; ML5 / Ensemble 06 NOT STARTED. Conserver `UX-005-R01` et les réserves UX-006.

-- [Ensemble 06 — fiche de reprise Documents/Journal](ensemble-06-documents-journal-reprise.md) — reprise only, NOT STARTED.
+- [Ensemble 06 — fiche de reprise Documents/Journal](../../../construction/chantiers-actifs/convergence-ux-ui-globale/ensemble-06-documents-journal-reprise.md) — reprise only, NOT STARTED.

 ## 7. Sources de cadrage (Git au SHA de référence)

-**Ajout Ensemble 07 (21/11/2026) :** [PV final](../../validation-qualite/ensemble-07-recette-utilisateur-20261121.md), [méthode Figma v1.1](../../ux-ui/methodologie-contrat-figma-cursor.md), [page 10 Figma](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1069-100), [Review Pack FULL L3 régularisé](https://github.com/mcleland147/sfia-workspace/blob/52e0fc1c237ac366bb45777d7e0301a9cb2b6e0f/sfia-review-handoff/latest-chatgpt-review.md), [PR #687 MERGED](https://github.com/mcleland147/sfia-workspace/pull/687), [CI post-merge #44912257289 SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/44912257289). Les instantanés antérieurs sont historiques ; leur état ne supplante pas la version v0.19 du registre.
-
-
-- [Dossier de réconciliation et préparation de réception — 18/11/2026](grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md) — campagne visuelle UAT-01…08 acceptée avec réserves ; preuves et gates, sans réception globale implicite.
-
-- [Conception intégrée Ensemble 05 — Travail avec Nora v0.7](conception-ux-travail-avec-nora.md) — Sujets 01–05 **VALIDATED SPEC** ; revue transverse §13 **DOCUMENTED** ; **9 UX002 + 25 UX-NORA + 13 UX-COMP + 16 UX-ACT + 15 UX-VIEW + 10 UX-CROSS = 88 oracles candidats**, non exécutés sur correctif ; réalisation et preuves ouvertes.
-- [Contrat technique intégré Ensemble 05 — Travail avec Nora v0.2](contrat-technique-travail-avec-nora.md) — **CANDIDATE / DOCUMENTED** sur branche documentaire ; **M1–M5 validés Morris en orientation**, CT-01..08, D3–D9, blast radius, limites V1 M2, compatibilité et preuves ; **aucun schéma ou transport physique adopté ni GO Delivery**.
+**Ajout Ensemble 07 (21/11/2026) :** [PV final](../../recettes/ensemble-07-recette-utilisateur-20261121.md), [méthode Figma v1.1](../../../ux-ui/methodologie-contrat-figma-cursor.md), [page 10 Figma](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1069-100), [Review Pack FULL L3 régularisé](https://github.com/mcleland147/sfia-workspace/blob/52e0fc1c237ac366bb45777d7e0301a9cb2b6e0f/sfia-review-handoff/latest-chatgpt-review.md), [PR #687 MERGED](https://github.com/mcleland147/sfia-workspace/pull/687), [CI post-merge #44912257289 SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/44912257289). Les instantanés antérieurs sont historiques ; leur état ne supplante pas la version v0.19 du registre.
+
+
+- [Dossier de réconciliation et préparation de réception — 18/11/2026](../../qualification-integree/grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md) — campagne visuelle UAT-01…08 acceptée avec réserves ; preuves et gates, sans réception globale implicite.
+
+- [Conception intégrée Ensemble 05 — Travail avec Nora v0.7](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md) — Sujets 01–05 **VALIDATED SPEC** ; revue transverse §13 **DOCUMENTED** ; **9 UX002 + 25 UX-NORA + 13 UX-COMP + 16 UX-ACT + 15 UX-VIEW + 10 UX-CROSS = 88 oracles candidats**, non exécutés sur correctif ; réalisation et preuves ouvertes.
+- [Contrat technique intégré Ensemble 05 — Travail avec Nora v0.2](../../../architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md) — **CANDIDATE / DOCUMENTED** sur branche documentaire ; **M1–M5 validés Morris en orientation**, CT-01..08, D3–D9, blast radius, limites V1 M2, compatibilité et preuves ; **aucun schéma ou transport physique adopté ni GO Delivery**.
 - [Qualification technique Ensemble 05 — Review Pack Full](https://github.com/mcleland147/sfia-workspace/blob/1f93c421de3263cfe9f38b2d2ff94aa0862b2900/sfia-review-handoff/latest-chatgpt-review.md) — **TECHNICAL QUALIFICATION READY WITH RESERVES**, cycle read-only, observation du candidat local rapportée ; **ne constitue ni livraison ni preuve runtime des changements E05**.
 - [Figma ML4D page 05 — Travail avec Nora (16 variantes)](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=700-38) — desktop/mobile, visionneuse lecture seule et compositeur aligné au bas du panneau ; cible visuelle approuvée en conversation, **sans démonstration runtime**.
```

### construction/ml1-entree-et-continuite/revue-coherence-technique.md -> construction/historique-livraisons/ml1-entree-et-continuite/revue-coherence-technique.md

Blob source : a1dbbe83ba4eb330a4d29d35018fc4b0827cff04
Blob final : cdbc199436e2fdcc73416556de614848ff60fef6
```diff
--- construction/ml1-entree-et-continuite/revue-coherence-technique.md
+++ construction/historique-livraisons/ml1-entree-et-continuite/revue-coherence-technique.md
@@ -68,7 +68,7 @@

 - [spécification technique ML1](specification-technique.md) : v0.2 revue, enrichie ensuite en v0.3 par un paquet de choix techniques **candidats**, non validés.
 - [matrice de traçabilité](matrice-tracabilite.md) : A11 partiellement différé, niveau LIVE Nora explicite.
-- [référence R5](../reference-delivery-r5.md) : harmonisation du gate Figma, références corrigées.
+- [référence R5](../../reference-delivery-r5.md) : harmonisation du gate Figma, références corrigées.

 **Aucune publication Git, aucun changement des décisions R4 ni des spécifications R2/R3, aucune implémentation, aucun test exécuté, aucun prompt Cursor.** L'accès natif Figma chez Cursor demeure une capacité annoncée, non vérifiée dans ce travail documentaire.
```

### construction/ml1-entree-et-continuite/specification-technique.md -> construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md

Blob source : aa996c893b6b5752acded1a3c0ead552670960ba
Blob final : adae7f2b7fe74589fbe25a9ba8e67ba0e085a899
```diff
--- construction/ml1-entree-et-continuite/specification-technique.md
+++ construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md
@@ -13,7 +13,7 @@
 | Statut | **DOCUMENTED / REVIEWED CANDIDATE WITH OPEN DECISIONS / NOT VALIDATED SPEC / NOT IMPLEMENTED** |
 | GO constaté | Morris autorise la consolidation documentaire R5 et la préparation de la spécification ML1 ; **aucune autorisation de code, PR, merge ou promotion** n'en découle ; la publication documentaire candidate est autorisée séparément le 2026-11-04 |
 | Dépôt | `mcleland147/sfia-workspace`, `main@a0b80b9ecd64149ed51f87235ae246e197e66462` ; PR #646 `MERGED` ; local/worktrees **NON OBSERVÉS** |
-| Référentiel de delivery | [`../reference-delivery-r5.md`](../reference-delivery-r5.md) — référence de préparation R5 candidate |
+| Référentiel de delivery | [`../reference-delivery-r5.md`](../../reference-delivery-r5.md) — référence de préparation R5 candidate |
 | Traçabilité | [matrice ML1](matrice-tracabilite.md) et [inventaire R2](inventaire-r2.csv) |
 | Runtime Next | **N/A — NON IMPLÉMENTÉ** ; zéro test Next exécuté, zéro preuve BROWSER/LIVE/REAL |
```

### construction/ml2-production-et-capitalisation-nora/matrice-tracabilite.md -> construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md

Blob source : 7587a3d49403731fba11e45b6fbcf3a84a357acb
Blob final : b0a792fa2144c971908f08d0f7de6147da37ad08
```diff
--- construction/ml2-production-et-capitalisation-nora/matrice-tracabilite.md
+++ construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md
@@ -297,7 +297,7 @@

 ## 9. Extension candidate de matrice — diagnostic transverse AUTH/API/DB/D1–D4 (2026-11-05)

-**VALIDATED PRODUCT INTENT MORRIS / QA CANDIDATE — NOT EXECUTED.** Réf. [contrat transverse R4 §7](../../architecture-technique/contrat-observabilite-transverse.md), R1 §10, R2 [index §25](../../conception-fonctionnelle/README.md), R3 §41, R5 §16 et [ML2 spec §16](specification-technique.md). Ce chapitre complète la qualification Nora de §8, sans remplacer COG-01..07 ni les preuves C1–C6 acquises au candidat.
+**VALIDATED PRODUCT INTENT MORRIS / QA CANDIDATE — NOT EXECUTED.** Réf. [contrat transverse R4 §7](../../../architecture-technique/contrat-observabilite-transverse.md), R1 §10, R2 [index §25](../../../conception-fonctionnelle/README.md), R3 §41, R5 §16 et [ML2 spec §16](specification-technique.md). Ce chapitre complète la qualification Nora de §8, sans remplacer COG-01..07 ni les preuves C1–C6 acquises au candidat.

 | Scénario | Source/propriétaire | Attendu observable et niveau | Statut |
 | --- | --- | --- | --- |
@@ -320,7 +320,7 @@

 ## 10. Qualification intégrée après décision Morris — cognition + observabilité avant RECETTE ML2 (2026-11-05)

-> **VALIDATED STRATEGIC SCOPE / ACCEPTANCE CONTRACT CANDIDATE / NO ADDITIONAL TEST RUN.** [Decision Record](../../governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md), [Roadmap](../../governance/roadmap.md), [ML2 spécification §17](specification-technique.md), [R5 §14 et §17](../reference-delivery-r5.md), [contrat observabilité OBS-Q](../../architecture-technique/contrat-observabilite-transverse.md). Cette décision **retient l'intégration avant RECETTE**, sans changer les cas ni inventer leurs résultats aux §§1–9. Les preuves C1–C6 As-Built sont historiques au SHA candidat, pas une preuve des nouveaux chemins cognitifs/diagnostiques.
+> **VALIDATED STRATEGIC SCOPE / ACCEPTANCE CONTRACT CANDIDATE / NO ADDITIONAL TEST RUN.** [Decision Record](../../../governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md), [Roadmap](../../../governance/roadmap.md), [ML2 spécification §17](specification-technique.md), [R5 §14 et §17](../../reference-delivery-r5.md), [contrat observabilité OBS-Q](../../../architecture-technique/contrat-observabilite-transverse.md). Cette décision **retient l'intégration avant RECETTE**, sans changer les cas ni inventer leurs résultats aux §§1–9. Les preuves C1–C6 As-Built sont historiques au SHA candidat, pas une preuve des nouveaux chemins cognitifs/diagnostiques.

 ### 10.1. Capacité → sources → oracles → gate

@@ -360,7 +360,7 @@

 ## 11. Oracles de l'architecture D3 ↔ D4 — entrée technique étape 1 (2026-11-05)

-> **ARCHITECTURE ACCEPTÉE EN VISION PAR MORRIS / QA CANDIDATE NON EXÉCUTÉE.** Rattachement au [ML2 §18](specification-technique.md), [R5 §18](../reference-delivery-r5.md), [R4 §14](../../architecture-technique/cadrage-r4.md) et aux cas existants COG-01..07 (§3) / OBS-Q01..10 (§9–10). Ce tableau détaille les oracles sans créer une campagne concurrente ni modifier les preuves historiques C1–C6.
+> **ARCHITECTURE ACCEPTÉE EN VISION PAR MORRIS / QA CANDIDATE NON EXÉCUTÉE.** Rattachement au [ML2 §18](specification-technique.md), [R5 §18](../../reference-delivery-r5.md), [R4 §14](../../../architecture-technique/cadrage-r4.md) et aux cas existants COG-01..07 (§3) / OBS-Q01..10 (§9–10). Ce tableau détaille les oracles sans créer une campagne concurrente ni modifier les preuves historiques C1–C6.

 | Scénario d'acceptation D3↔D4 | Source / invariant | Résultat discriminant | Niveau cible / statut |
 | --- | --- | --- | --- |
@@ -405,7 +405,7 @@

 ## 13. Matrice intégratrice de qualification technique D3/D4/OBS (2026-11-05)

-> **QA CANDIDATE / NOT RUN — D0 CONSOLIDATION AFTER MORRIS GO.** Complète les cas ML2 existants et regroupe leurs preuves, sans créer une seconde campagne, un verdict fictif ou un nouveau référentiel. Propriétaire du résultat : [ML2 §20](specification-technique.md) ; livraison : [R5 §20](../reference-delivery-r5.md).
+> **QA CANDIDATE / NOT RUN — D0 CONSOLIDATION AFTER MORRIS GO.** Complète les cas ML2 existants et regroupe leurs preuves, sans créer une seconde campagne, un verdict fictif ou un nouveau référentiel. Propriétaire du résultat : [ML2 §20](specification-technique.md) ; livraison : [R5 §20](../../reference-delivery-r5.md).

 | Contrat / cas existants | Oracle vérifiable, y compris négatifs | Niveau requis / verdict présent |
 | --- | --- | --- |
```

### construction/ml2-production-et-capitalisation-nora/specification-technique.md -> construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md

Blob source : 033ac2e5cf782cec75b7eea135f12555fd202f33
Blob final : d7850622179eed6bf21100ba8fa41408a79a5e48
```diff
--- construction/ml2-production-et-capitalisation-nora/specification-technique.md
+++ construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md
@@ -569,7 +569,7 @@

 ## 16. Complément technique candidat — observabilité transverse des parcours ML2 (2026-11-05)

-**VALIDATED PRODUCT INTENT MORRIS / EXTENSION TECHNIQUE CANDIDATE — NON IMPLEMENTED / NOT BEHAVIOR PROVEN.** Ne modifie ni les As-Built §§12–14 ni le périmètre v0.6 précédemment validé. Référence unique : [R4 — Contrat de diagnostic transverse](../../architecture-technique/contrat-observabilite-transverse.md), [R5 §16](../reference-delivery-r5.md) et [matrice ML2 §9](matrice-tracabilite.md).
+**VALIDATED PRODUCT INTENT MORRIS / EXTENSION TECHNIQUE CANDIDATE — NON IMPLEMENTED / NOT BEHAVIOR PROVEN.** Ne modifie ni les As-Built §§12–14 ni le périmètre v0.6 précédemment validé. Référence unique : [R4 — Contrat de diagnostic transverse](../../../architecture-technique/contrat-observabilite-transverse.md), [R5 §16](../../reference-delivery-r5.md) et [matrice ML2 §9](matrice-tracabilite.md).

 ### 16.1. Périmètre d'intégration à arbitrer

@@ -598,7 +598,7 @@

 ## 17. Contrat de reprise ML2 après arbitrage Morris — capacité cognitive instrumentée (2026-11-05)

-> **VALIDATED STRATEGIC SCOPE BY MORRIS / TECHNICAL EXECUTION CONTRACT TO QUALIFY / NO GO CURSOR.** [Décision propriétaire R5/ML2 du 2026-11-05](../../governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md), [Roadmap](../../governance/roadmap.md), [R5 delivery §17](../reference-delivery-r5.md), [matrice de QA §10](matrice-tracabilite.md), [contrat d'observabilité](../../architecture-technique/contrat-observabilite-transverse.md). Ce chapitre **arbitre la trajectoire avant RECETTE** laissée candidate aux §§15.5 et 16.4 ; il ne transforme pas les hypothèses de mécanismes de ces chapitres en paramètres API adoptés. Les As-Built §§12–14 et leurs preuves restent inchangés.
+> **VALIDATED STRATEGIC SCOPE BY MORRIS / TECHNICAL EXECUTION CONTRACT TO QUALIFY / NO GO CURSOR.** [Décision propriétaire R5/ML2 du 2026-11-05](../../../governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md), [Roadmap](../../../governance/roadmap.md), [R5 delivery §17](../../reference-delivery-r5.md), [matrice de QA §10](matrice-tracabilite.md), [contrat d'observabilité](../../../architecture-technique/contrat-observabilite-transverse.md). Ce chapitre **arbitre la trajectoire avant RECETTE** laissée candidate aux §§15.5 et 16.4 ; il ne transforme pas les hypothèses de mécanismes de ces chapitres en paramètres API adoptés. Les As-Built §§12–14 et leurs preuves restent inchangés.

 ### 17.1. Capacité et frontières à réaliser sans micro-lots

@@ -644,7 +644,7 @@

 ## 18. Architecture de conduite cognitive D3 ↔ D4 — vision validée, contrat technique candidat (2026-11-05)

-> **Morris a accepté en conversation la vision d'architecture D3↔D4 du même ML2 ; cette rédaction D2 est publiée uniquement sur branche documentaire candidate.** La conception détaillée et ses points à prouver ne sont ni implémentation ni preuve LIVE. Cette section rend opérationnels les choix de responsabilité du §17, sans modifier les As-Built §§12–14 ni les exigences R1–R4. Références : [R4 §14](../../architecture-technique/cadrage-r4.md), [R5 §18](../reference-delivery-r5.md), [matrice §11](matrice-tracabilite.md), [R2 D3 §14–15](../../conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md) et [R2 D4 §10–11](../../conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md).
+> **Morris a accepté en conversation la vision d'architecture D3↔D4 du même ML2 ; cette rédaction D2 est publiée uniquement sur branche documentaire candidate.** La conception détaillée et ses points à prouver ne sont ni implémentation ni preuve LIVE. Cette section rend opérationnels les choix de responsabilité du §17, sans modifier les As-Built §§12–14 ni les exigences R1–R4. Références : [R4 §14](../../../architecture-technique/cadrage-r4.md), [R5 §18](../../reference-delivery-r5.md), [matrice §11](matrice-tracabilite.md), [R2 D3 §14–15](../../../conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md) et [R2 D4 §10–11](../../../conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md).

 ### 18.1. Résultat, IN/OUT et propriétaires

@@ -735,7 +735,7 @@

 ## 20. Contrat d'exécution consolidé — cognition D3, accès D4 et diagnostic transverse (2026-11-05)

-> **TECHNICAL CONTRACT CANDIDATE / D0 CONSOLIDATION AFTER MORRIS GO 2026-11-05 — NOT IMPLEMENTED / NOT TESTED / NO GO CURSOR.** Cette section est le **contrat intégrateur proposé** des architectures D3↔D4 (§18) et observabilité (§19) pour le **même macro-lot ML2**. Elle n'amende ni la décision [R5/ML2 de trajectoire](../../governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md), ni les ADR R4, ni les As-Built §§12–14. [R5 §20](../reference-delivery-r5.md), [QA §13](matrice-tracabilite.md), [observabilité R4 §11](../../architecture-technique/contrat-observabilite-transverse.md). Les paramètres et interfaces publiques non encore vérifiés restent proposés, non adoptés.
+> **TECHNICAL CONTRACT CANDIDATE / D0 CONSOLIDATION AFTER MORRIS GO 2026-11-05 — NOT IMPLEMENTED / NOT TESTED / NO GO CURSOR.** Cette section est le **contrat intégrateur proposé** des architectures D3↔D4 (§18) et observabilité (§19) pour le **même macro-lot ML2**. Elle n'amende ni la décision [R5/ML2 de trajectoire](../../../governance/decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md), ni les ADR R4, ni les As-Built §§12–14. [R5 §20](../../reference-delivery-r5.md), [QA §13](matrice-tracabilite.md), [observabilité R4 §11](../../../architecture-technique/contrat-observabilite-transverse.md). Les paramètres et interfaces publiques non encore vérifiés restent proposés, non adoptés.

 ### 20.1. Produit, périmètre et propriétaires

@@ -790,13 +790,13 @@

 **Principaux risques :** divulgation interprojets/cache, fuite de trace, doubles tours HTTP, fallback streaming consommateur de deux appels, dégradation des corrections C1–C6, perte de l'ACK D4, erreurs faussement 401, faux COMPLETE, journal non consultable, choix d'outillage plus lourd que la capacité. **Exits :** DB/INTEGRATION, HTTP négatifs, LIVE Nora/OAuth borné, BROWSER et comparaison COG ; données/sources/droits/SHA/lane et anomalies tracés.

-**STOP pré-Cursor :** obtenir les valeurs de plafonds et le modèle/effort compatibles réellement vérifiés ; définir le contrat d'idempotence de tour et les mécanismes exacts de reprise ; arrêter le schéma de retour outil/état UX ; qualifier le collecteur/permissions et la rétention, les variantes de tracing et la consommation ; déterminer les fichiers impactés et la branche technique/CI sur un SHA réel. Toute évolution normative d'ADR, d'autorité, de persistance ou d'ENV-01 appelle un arbitrage Morris distinct. Voir [QA §13](matrice-tracabilite.md) et [R5 §20](../reference-delivery-r5.md).
+**STOP pré-Cursor :** obtenir les valeurs de plafonds et le modèle/effort compatibles réellement vérifiés ; définir le contrat d'idempotence de tour et les mécanismes exacts de reprise ; arrêter le schéma de retour outil/état UX ; qualifier le collecteur/permissions et la rétention, les variantes de tracing et la consommation ; déterminer les fichiers impactés et la branche technique/CI sur un SHA réel. Toute évolution normative d'ADR, d'autorité, de persistance ou d'ENV-01 appelle un arbitrage Morris distinct. Voir [QA §13](matrice-tracabilite.md) et [R5 §20](../../reference-delivery-r5.md).

 **Verdict documentaire : TECHNICAL DESIGN CONSOLIDATED AS CANDIDATE / SDK SOURCE REVIEWED / IMPLEMENTATION NOT AUTHORIZED / QA EXTENSION NOT RUN / NO PR, MERGE, RECETTE OR ADOPTED.**

 ## 21. Qualification simultanée des cinq choix — validation Morris avec réserve de calibration (2026-11-05)

-> **VALIDATED DESIGN DIRECTION BY MORRIS — 2026-11-05 / DOCUMENTARY CANDIDATE ON BRANCH.** Morris accepte conjointement les cinq orientations du ML2, **avec correction expresse : les limites chiffrées ci-dessous sont des bornes de test initiales, non des plafonds du produit cible**. Le code, la migration et le LIVE ne sont pas prouvés ; GO D3 Cursor, PR, merge et RECETTE restent distincts. Cette section précise le §20, sans modifier R4/ADR, DATA-01, ENV-01 ni les As-Built. Voir [R5 §21](../reference-delivery-r5.md) et [QA §14](matrice-tracabilite.md).
+> **VALIDATED DESIGN DIRECTION BY MORRIS — 2026-11-05 / DOCUMENTARY CANDIDATE ON BRANCH.** Morris accepte conjointement les cinq orientations du ML2, **avec correction expresse : les limites chiffrées ci-dessous sont des bornes de test initiales, non des plafonds du produit cible**. Le code, la migration et le LIVE ne sont pas prouvés ; GO D3 Cursor, PR, merge et RECETTE restent distincts. Cette section précise le §20, sans modifier R4/ADR, DATA-01, ENV-01 ni les As-Built. Voir [R5 §21](../../reference-delivery-r5.md) et [QA §14](matrice-tracabilite.md).

 ### 21.1. Modèle et effort — orientation validée en conception
```

### construction/ml4-integration-git/brief-ux-figma.md -> construction/historique-livraisons/ml4-integration-git/brief-ux-figma.md

Blob source : 28c73215d07b43f3096816c2c61a688a82f919dd
Blob final : 35dda622a209049bef64547b188f7cc1d350060d
```diff
--- construction/ml4-integration-git/brief-ux-figma.md
+++ construction/historique-livraisons/ml4-integration-git/brief-ux-figma.md
@@ -4,7 +4,7 @@
 **Fichier Figma source (vérifié en lecture native le 2026-11-07) :** https://www.figma.com/design/itgvCulInEnFY6DvgIegvP
 **Page :** `01 · Parcours produit — Référence UX R3` (`94:49`) ; **223 frames au snapshot R3 historique**, **242 après création des écrans ML4 et INDEX**.
 **Autres pages :** `00 · Fondations — Composants UI` (`120:27`) ; `02 · Contrats visuels — Nora et états` (`104:14`).
-**Limites actuelles :** écrans Figma 218–235 créés et validés en conception par Morris ; inventaire natif recontrôlé le 2026-11-07 (242 frames racines, INDEX 388:425, 36 liens et 27 entrées d'INDEX). **Aucun snapshot immuable de référence ni preuve navigateur** : l'UX VALIDATED SPEC ne vaut pas COVERAGE VERIFIED, BEHAVIOR PROVEN ou ADOPTED. Le registre détaillé fait foi : [Intégrations et publication Git](../../ux-ui/integration-git-ux-ml4.md).
+**Limites actuelles :** écrans Figma 218–235 créés et validés en conception par Morris ; inventaire natif recontrôlé le 2026-11-07 (242 frames racines, INDEX 388:425, 36 liens et 27 entrées d'INDEX). **Aucun snapshot immuable de référence ni preuve navigateur** : l'UX VALIDATED SPEC ne vaut pas COVERAGE VERIFIED, BEHAVIOR PROVEN ou ADOPTED. Le registre détaillé fait foi : [Intégrations et publication Git](../../../ux-ui/integration-git-ux-ml4.md).

 ## 1. Positionnement

@@ -111,6 +111,6 @@

 ## 8. Bilan de la phase Figma — validation Morris du 2026-11-07

-Ce brief décrivait initialement les écrans « à concevoir ». Ils sont désormais **réalisés nativement et validés** : **18 écrans 218–235**, INDEX `388:425`, 36 liens de boutons et 27 liens de revue sur la page `94:49` (242 frames racines, contre 223 avant ML4). [Registre de traçabilité](../../ux-ui/integration-git-ux-ml4.md). **VALIDATED SPEC UX** seulement : aucune preuve de comportement navigateur, permission GitHub réelle ou publication distante ; snapshot Figma immuable non encore versionné sur Git.
+Ce brief décrivait initialement les écrans « à concevoir ». Ils sont désormais **réalisés nativement et validés** : **18 écrans 218–235**, INDEX `388:425`, 36 liens de boutons et 27 liens de revue sur la page `94:49` (242 frames racines, contre 223 avant ML4). [Registre de traçabilité](../../../ux-ui/integration-git-ux-ml4.md). **VALIDATED SPEC UX** seulement : aucune preuve de comportement navigateur, permission GitHub réelle ou publication distante ; snapshot Figma immuable non encore versionné sur Git.

 **Attention :** 227→228 et 229→230 sont des passages illustratifs entre états **après décision/effet**, pas des actions techniques ni des autorisations automatiques. Les variantes en attente/révocation 222/223 sont consultables depuis l'INDEX sans callback réel.
```

### construction/ml4-integration-git/contrat-acceptation.md -> construction/historique-livraisons/ml4-integration-git/contrat-acceptation.md

Blob source : 066f165df7b461f45f269d275465d637f1738006
Blob final : 2e07d2e65520be7dd5f9da547029d053ca23f100
```diff
--- construction/ml4-integration-git/contrat-acceptation.md
+++ construction/historique-livraisons/ml4-integration-git/contrat-acceptation.md
@@ -5,7 +5,7 @@
 **Base :** `main@84bf3496a459bae9c3f9e0ac7acce4b57a595bc5`. Qualification candidate `3bb9224`, revue acceptée en conversation.
 **Propriétaire de décision et d'acceptation :** Morris. **Conception/revue :** ChatGPT. **Construction technique si autorisée :** Cursor sous SFIA v2.6.
 **Intégrateur :** à désigner au GO de construction.
-**UX :** phase Figma préalable à la validation définitive du présent contrat (voir [brief UX](brief-ux-figma.md) et [registre Figma](../../ux-ui/integration-git-ux-ml4.md)).
+**UX :** phase Figma préalable à la validation définitive du présent contrat (voir [brief UX](brief-ux-figma.md) et [registre Figma](../../../ux-ui/integration-git-ux-ml4.md)).

 ## 1. Résultat utilisateur et valeur livrable

@@ -108,4 +108,4 @@

 ## 9. Gate de préparation et UX Figma — 2026-11-07

-Le résultat Pilote, le contrat IN/OUT, les dépendances D1–D9 et les contrôles précédents restent applicables. **Morris a validé les 18 écrans Figma 218–235** ; [registre et traçabilité](../../ux-ui/integration-git-ux-ml4.md). Statuts distincts : **contenu de préparation revu / UX VALIDATED SPEC / technique DRAFT / NOT IMPLEMENTED / BUILD NOT AUTHORIZED**. Les 22 critères ML4-AT restent NOT RUN. **Suite :** intégrer le paquet documentaire, puis qualifier/construire la convergence UX ML1–ML3 sous contrat propre avant de construire Git ML4.
+Le résultat Pilote, le contrat IN/OUT, les dépendances D1–D9 et les contrôles précédents restent applicables. **Morris a validé les 18 écrans Figma 218–235** ; [registre et traçabilité](../../../ux-ui/integration-git-ux-ml4.md). Statuts distincts : **contenu de préparation revu / UX VALIDATED SPEC / technique DRAFT / NOT IMPLEMENTED / BUILD NOT AUTHORIZED**. Les 22 critères ML4-AT restent NOT RUN. **Suite :** intégrer le paquet documentaire, puis qualifier/construire la convergence UX ML1–ML3 sous contrat propre avant de construire Git ML4.
```

### construction/ml4-integration-git/matrice-acceptation.md -> construction/historique-livraisons/ml4-integration-git/matrice-acceptation.md

Blob source : c961fac36424d2b4ca3e21393f6b9d841f6e21c0
Blob final : 00e1d7c7d8cb1c364f1b3cd438a0faa157cb2744
```diff
--- construction/ml4-integration-git/matrice-acceptation.md
+++ construction/historique-livraisons/ml4-integration-git/matrice-acceptation.md
@@ -57,7 +57,7 @@

 ## 5. Traçabilité post-revue Figma — 2026-11-07

-Les repères A/B/G/H du présent tableau désignent les surfaces candidates historiquement prévues ; les références numériques ajoutées dans chaque ligne constituent **le raccord actuel approuvé**. [Registre de nœuds et parcours](../../ux-ui/integration-git-ux-ml4.md). Les 22 tests demeurent **NOT RUN**, aucune couverture réelle n'est revendiquée.
+Les repères A/B/G/H du présent tableau désignent les surfaces candidates historiquement prévues ; les références numériques ajoutées dans chaque ligne constituent **le raccord actuel approuvé**. [Registre de nœuds et parcours](../../../ux-ui/integration-git-ux-ml4.md). Les 22 tests demeurent **NOT RUN**, aucune couverture réelle n'est revendiquée.

 ## 6. Snapshot historique — DETERMINISTIC 2026-11-08 (ne pas lire comme statut courant)
```

### construction/ml4-integration-git/qualification-impact-ml4-ml5.md -> construction/historique-livraisons/ml4-integration-git/qualification-impact-ml4-ml5.md

Blob source : bb223f529899714226d67c885da89bce512a6d07
Blob final : cf708d91311cf1627df971d5669756c40fd20f4b
```diff
--- construction/ml4-integration-git/qualification-impact-ml4-ml5.md
+++ construction/historique-livraisons/ml4-integration-git/qualification-impact-ml4-ml5.md
@@ -466,4 +466,4 @@

 ## 15. Addendum de fin de qualification — Figma ML4 validé (2026-11-07)

-La qualification v0.2 est **acceptée en revue par Morris** et les arbitrages du lot demeurent les mêmes. Les paragraphes historiques décrivant Figma comme « à faire » ont été **dépassés par la construction et la validation des écrans 218–235 avec INDEX 388:425** ; voir [registre UX](../../ux-ui/integration-git-ux-ml4.md). Les analyses de 41 RG / 36 PF / 27 N, les frontières et réserves demeurent pertinentes. **Séquence confirmée :** paquet ML4 R1–R5 intégré → convergence UX du runtime ML1–ML3 sous mandat distinct → réalisation technique Git ML4. Aucun effet Git, test navigateur, STABLE ou ADOPTED n'est prouvé par ce dossier.
+La qualification v0.2 est **acceptée en revue par Morris** et les arbitrages du lot demeurent les mêmes. Les paragraphes historiques décrivant Figma comme « à faire » ont été **dépassés par la construction et la validation des écrans 218–235 avec INDEX 388:425** ; voir [registre UX](../../../ux-ui/integration-git-ux-ml4.md). Les analyses de 41 RG / 36 PF / 27 N, les frontières et réserves demeurent pertinentes. **Séquence confirmée :** paquet ML4 R1–R5 intégré → convergence UX du runtime ML1–ML3 sous mandat distinct → réalisation technique Git ML4. Aucun effet Git, test navigateur, STABLE ou ADOPTED n'est prouvé par ce dossier.
```

### construction/ml4-integration-git/specification-technique.md -> construction/historique-livraisons/ml4-integration-git/specification-technique.md

Blob source : 16ef0502d720c83657829ab1b812911becb0c9db
Blob final : 7e9497917b557613bb1367aa54552bdfbd2f078c
```diff
--- construction/ml4-integration-git/specification-technique.md
+++ construction/historique-livraisons/ml4-integration-git/specification-technique.md
@@ -146,7 +146,7 @@
 ## 9. Réserves techniques et gates

 1. **D2 :** périmètre documentaire ML4, merge sur autorisation distincte et préférence GitHub App validés en contenu Morris, addenda R1/R2/R4 sur branche ; **les détails exacts des permissions et de l'acteur effectif restent à prouver avant build**.
-2. **Figma :** 18 écrans 218–235 et INDEX 388:425 VALIDATED SPEC Morris ; [registre de nœuds](../../ux-ui/integration-git-ux-ml4.md). **Figer un snapshot immuable/les captures retenues pour transposition**, puis comparer au runtime en navigateur ; ne pas redemander une validation de conception déjà acquise.
+2. **Figma :** 18 écrans 218–235 et INDEX 388:425 VALIDATED SPEC Morris ; [registre de nœuds](../../../ux-ui/integration-git-ux-ml4.md). **Figer un snapshot immuable/les captures retenues pour transposition**, puis comparer au runtime en navigateur ; ne pas redemander une validation de conception déjà acquise.
 3. **Fournisseur :** confirmer dans un compte de test les capacités App, installation, user-to-server, callbacks compatibles, accès aux organisations, permissions et branch protection.
 4. **D6/D7 :** ne pas dégrader la persistance ML3 des décisions et restrictions ; aucun deuxième workflow d'effets.
 5. **Nora/DB :** ne pas casser les garanties ML2 de révision/corrélation/ownership, ni introduire une sync concurrente.
@@ -172,7 +172,7 @@

 ## 12. Raccord à la validation UX ML4 et suite de préparation (2026-11-07)

-[Registre Figma 218–235](../../ux-ui/integration-git-ux-ml4.md) : Intégrations 218–224, Nora/projet 225–226, publication 227–231 et responsive 232–235 ; conception validée Morris. **La spécification technique reste DOCUMENTED / DRAFT, pas VALIDATED TECHNIQUEMENT.** GitHub App, permissions de l'acteur, D7, API/DB, version D4, conflits/ACK et preuve REAL devront être éprouvés à leur gate. Les maquettes ne produisent ni consentement ni commit/merge. Après merge documentaire ML4, qualifier puis mettre en œuvre la convergence UX du shell ML1–ML3 sous mandat distinct avant le code Git ML4 ; capturer la version Figma au début de la transposition.
+[Registre Figma 218–235](../../../ux-ui/integration-git-ux-ml4.md) : Intégrations 218–224, Nora/projet 225–226, publication 227–231 et responsive 232–235 ; conception validée Morris. **La spécification technique reste DOCUMENTED / DRAFT, pas VALIDATED TECHNIQUEMENT.** GitHub App, permissions de l'acteur, D7, API/DB, version D4, conflits/ACK et preuve REAL devront être éprouvés à leur gate. Les maquettes ne produisent ni consentement ni commit/merge. Après merge documentaire ML4, qualifier puis mettre en œuvre la convergence UX du shell ML1–ML3 sous mandat distinct avant le code Git ML4 ; capturer la version Figma au début de la transposition.

 ## 13. Chat-first D4 — contrat proposition / splice / obs (AS-IMPLEMENTED local, 2026-11-09)
```

### construction/reconciliation-produit/README.md -> construction/historique-livraisons/reconciliation-produit/README.md

Blob source : 3aa8b5a50808cfb04da1ff925d21cd1c95ec47a0
Blob final : 1fb88a933855cd5372a230f9adcbcf59d09b717a
```diff
--- construction/reconciliation-produit/README.md
+++ construction/historique-livraisons/reconciliation-produit/README.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Réconciliation produit R5 (ML4B)

-> **DÉCISION DE SORTIE POSTÉRIEURE — 11/11/2026 :** Morris a **accepté le Gate B avec réserves** et considéré l'objectif documentaire de ML4B **clôturé avec réserves**, selon la [décision D2](../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) (sur branche candidate, `main` non modifiée). Le diagnostic CP1 est une **base de convergence acceptée**, pas une preuve globale de comportement : 628 références indexées, 43 étapes E2E rapprochées et huit familles X-01..X-08 conservent exactement leurs preuves, limites et réserves. Les mentions historiques `CP1 CANDIDATE / GATE B NOT HELD` ci-dessous décrivent **l'état avant cet arbitrage**. Suite autorisée : finaliser CP2 ; **aucun GO build/PR/merge/ADOPTED**.
+> **DÉCISION DE SORTIE POSTÉRIEURE — 11/11/2026 :** Morris a **accepté le Gate B avec réserves** et considéré l'objectif documentaire de ML4B **clôturé avec réserves**, selon la [décision D2](../../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) (sur branche candidate, `main` non modifiée). Le diagnostic CP1 est une **base de convergence acceptée**, pas une preuve globale de comportement : 628 références indexées, 43 étapes E2E rapprochées et huit familles X-01..X-08 conservent exactement leurs preuves, limites et réserves. Les mentions historiques `CP1 CANDIDATE / GATE B NOT HELD` ci-dessous décrivent **l'état avant cet arbitrage**. Suite autorisée : finaliser CP2 ; **aucun GO build/PR/merge/ADOPTED**.

 **Nature :** dossier de diagnostic documentaire D1, non normatif.
 **Ouverture :** 10 novembre 2026.
@@ -9,11 +9,11 @@
 **État :** `DOCUMENTED / CP1 SYNTHESIS CANDIDATE FOR MORRIS REVIEW / GATE B NOT HELD / NO PRODUCT CHANGE`.
 **Environnement local, runtime, DB et navigateur :** `NON OBSERVÉS`.

-> **MISE À JOUR DE GOUVERNANCE DU 11/11/2026 (postérieure au diagnostic CP1) :** Morris a validé **ML4C fonctionnel intégré, puis ML4D UX/UI global**, dans la [décision complémentaire](../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md). **Ce choix remplace les options A/B/C comme trajectoire de réalisation uniquement** ; les 628 références indexées, sept E2E/43 étapes, X-01..08 et leurs statuts de preuve restent inchangés. Inclure cockpit/portefeuille, accès, sas et navigation en ML4C lorsqu'un écart fonctionnel ou d'UX bloquante l'exige, puis reprendre toutes les surfaces applicables en ML4D pour la fidélité Figma. **CP1/Gate B non acceptés par ce seul arbitrage ; aucun GO de construction.**
+> **MISE À JOUR DE GOUVERNANCE DU 11/11/2026 (postérieure au diagnostic CP1) :** Morris a validé **ML4C fonctionnel intégré, puis ML4D UX/UI global**, dans la [décision complémentaire](../../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md). **Ce choix remplace les options A/B/C comme trajectoire de réalisation uniquement** ; les 628 références indexées, sept E2E/43 étapes, X-01..08 et leurs statuts de preuve restent inchangés. Inclure cockpit/portefeuille, accès, sas et navigation en ML4C lorsqu'un écart fonctionnel ou d'UX bloquante l'exige, puis reprendre toutes les surfaces applicables en ML4D pour la fidélité Figma. **CP1/Gate B non acceptés par ce seul arbitrage ; aucun GO de construction.**

 ## 1. Résultat du dossier et frontière

-Conformément à la [décision CP0](../../governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md), ML4B confronte la **vision R1, les contrats R2, la conception UX R3, l'architecture R4, les contrats R5, le code intégré, les tests et les comportements réellement prouvés**.
+Conformément à la [décision CP0](../../../governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md), ML4B confronte la **vision R1, les contrats R2, la conception UX R3, l'architecture R4, les contrats R5, le code intégré, les tests et les comportements réellement prouvés**.

 L'unité de restitution est la **fonctionnalité vérifiable** ; chaque fonctionnalité doit retrouver les exigences RG/PF individuelles, ses réalisations réelles et ses preuves ou réserves. Une synthèse au seul niveau ML1–ML4 est insuffisante.

@@ -25,11 +25,11 @@

 ## 2. Sources canoniques et hiérarchie

-- [SEF v0.2](../../governance/SEF.md) : macro-lots, niveaux D0–D3, distinction des preuves et statuts.
-- [Roadmap Next](../../governance/roadmap.md) et [décision CP0](../../governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md) : trajectoire et gates.
-- [Vision produit R1](../../cadrage/vision-produit.md), [schémas fondateurs](../../cadrage/vision-cible/README.md) : neuf domaines, E2E et expérience Pilote–Nora.
-- [Index des neuf spécifications R2](../../conception-fonctionnelle/README.md) et documents propriétaires : **texte/autorité canoniques** des règles RG et parcours PF.
-- [Référence delivery R5 §4](../reference-delivery-r5.md) : **schéma de traçabilité existant** à réutiliser, sans seconde méthode.
+- [SEF v0.2](../../../governance/SEF.md) : macro-lots, niveaux D0–D3, distinction des preuves et statuts.
+- [Roadmap Next](../../../governance/roadmap.md) et [décision CP0](../../../governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md) : trajectoire et gates.
+- [Vision produit R1](../../../cadrage/vision-produit.md), [schémas fondateurs](../../../cadrage/vision-cible/README.md) : neuf domaines, E2E et expérience Pilote–Nora.
+- [Index des neuf spécifications R2](../../../conception-fonctionnelle/README.md) et documents propriétaires : **texte/autorité canoniques** des règles RG et parcours PF.
+- [Référence delivery R5 §4](../../reference-delivery-r5.md) : **schéma de traçabilité existant** à réutiliser, sans seconde méthode.
 - Matrices et contrats propres à chaque macro-lot : [ML1](../ml1-entree-et-continuite/matrice-tracabilite.md), [ML2](../ml2-production-et-capitalisation-nora/matrice-tracabilite.md), [ML3](../ml3-pilotage-et-decisions/tracabilite-r2-r3-r4.md), [ML4](../ml4-integration-git/matrice-acceptation.md).
 - [Dossier convergence UX](../convergence-ux-parcours-pilote-nora/qualification.md) et [as-built G4](../convergence-ux-parcours-pilote-nora/as-built-g4-figma-ux-transposition-2026-11-08.md) : transposition déclarée, **pas preuve de fidélité navigateur**.
 - `web/` : fichiers d'application et de tests effectivement présents au SHA précisé.
@@ -61,7 +61,7 @@
 | --- | --- | --- |
 | **ML1 — Accès, sas, création et continuité** | [Diagnostic ML1](ml1/diagnostic-acces-preparation-creation.md), [D1 (55)](ml1/verification-detaillee-acces-portefeuille.md), [D2 (60)](ml1/verification-detaillee-sas-creation-continuite.md), [E2E01/D3–D4](ml1/reconciliation-e2e01-nora-connaissance.md), [Consolidation ML1↔ML2–ML4](ml1/consolidation-capacites-reserves-ml2-ml4.md) | **115/115 IDs D1/D2 rattachés ; 8/8 capacités ML1 et A01–A16 consolidés** avec apports ML2–ML4 et réserves. **Ni conformité LIVE globale, ni Figma, ni gate CP1** |
 | **ML2 — Production et capitalisation** | [17 capacités](ml2/diagnostic-ml2-contrats-capacites.md) · [Consolidation ML2/QA/réserves](ml2/consolidation-capacites-qa-reserves-ml2-ml4.md) · [D3 : 118 RG/PF](ml2/verification-detaillee-conduite-nora-d3.md) · [D4 : 46 RG/PF](ml2/verification-detaillee-connaissance-d4.md) · [E2E03 + E2E04](ml2/reconciliation-e2e03-e2e04-preuves.md) | **17/17 capacités, Q01–Q29, COG-01–07, OBS-Q01–12 rapprochés des preuves**, 164/164 références D3/D4 rattachées et 12 étapes E2E étudiées ; conformité LIVE globale et Figma/runtime non certifiées, CP1 ouvert |
-| **ML3 — Pilotage et décisions** | [Diagnostic détaillé D5/D6 : 136 références](ml3/diagnostic-pilotage-decisions-d5-d6.md) · [E2E02/E2E04 : continuité et autorité Git](ml3/reconciliation-e2e02-e2e04-continuite-autorite-git.md) · [Matrice ML3](../ml3-pilotage-et-decisions/tracabilite-r2-r3-r4.md) · [Décision Morris](../../governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md) | **136/136 références D5/D6 et 12/12 étapes R1 E2E02/E2E04 rapprochées**, 18 oracles QA et LIVE 8/8 + C03 requalifiés ; **4 constats transverses principaux, 2 réserves complémentaires**, preuves UX/LIVE globales manquantes |
+| **ML3 — Pilotage et décisions** | [Diagnostic détaillé D5/D6 : 136 références](ml3/diagnostic-pilotage-decisions-d5-d6.md) · [E2E02/E2E04 : continuité et autorité Git](ml3/reconciliation-e2e02-e2e04-continuite-autorite-git.md) · [Matrice ML3](../ml3-pilotage-et-decisions/tracabilite-r2-r3-r4.md) · [Décision Morris](../../../governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md) | **136/136 références D5/D6 et 12/12 étapes R1 E2E02/E2E04 rapprochées**, 18 oracles QA et LIVE 8/8 + C03 requalifiés ; **4 constats transverses principaux, 2 réserves complémentaires**, preuves UX/LIVE globales manquantes |
 | **ML4 — Collaboration et Git** | [Diagnostic capacités/22 QA/E2E07](ml4/diagnostic-capacites-qa-recette-ml4.md) · [213 références R2 D7/D8/D9](ml4/inventaire-r2-d7-d8-d9.md) · [Registre historique de RECETTE](../ml4-integration-git/recette-ml4-r01-r14-anomalies.md) | **213/213 références R2 indexées, 22/22 critères ML4-AT qualifiés, E2E07 7/7 étapes rapprochées** ; REAL documentaire borné historique, G1 ciblé ; **R12 Git/R13/R14 USER non exécutés**, merge REAL hard-blocked, UX Figma non certifiée ; **ML4 non accepté globalement** |
 | **Synthèse transverse R1 → Gate B** | [Sept parcours et 43 étapes, 628 IDs R2, options de convergence](transversal/synthese-r1-e2e-gate-b.md) | **Neuf domaines rattachés, huit familles d'écarts non dupliquées et trois options de macro-lots A/B/C** ; dossier documentaire **candidat à revue Morris**, conformité E2E/Figma globale non prouvée, gate B non tenu |
 | **UX transversal** | [G4 as-built](../convergence-ux-parcours-pilote-nora/as-built-g4-figma-ux-transposition-2026-11-08.md) | 19/20 frames **déclarées** implémentées, 1 partielle ; F2/G5 NOT RUN : aucune conformité visuelle acquise |
```

### construction/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md -> construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md

Blob source : 53850453891569f04b92d26015f920f68deafbef
Blob final : fe24fdfd27dce3279a0cd5329a973279187e4b78
```diff
--- construction/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md
+++ construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md
@@ -1,14 +1,14 @@
 # SFIA Studio Next — ML4B : synthèse transverse des sept parcours R1 et options pour le gate B

-> **DÉCISION POSTÉRIEURE AU DIAGNOSTIC — GATE B ACCEPTED WITH RESERVES (Morris, 11/11/2026)** : [enregistrement D2](../../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md). Les 628 références indexées, les 43 étapes mappées et les huit familles X-01..08 sont acceptées comme **base CP1**, non comme preuves PASS. Les options A/B/C et les questions B-01..B-06 qui suivent décrivent la préparation historique ; leur arbitrage effectif est consigné dans la décision D2. Objectif documentaire ML4B clôturé avec réserves, CP2 à finaliser, **aucun GO technique**.
+> **DÉCISION POSTÉRIEURE AU DIAGNOSTIC — GATE B ACCEPTED WITH RESERVES (Morris, 11/11/2026)** : [enregistrement D2](../../../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md). Les 628 références indexées, les 43 étapes mappées et les huit familles X-01..08 sont acceptées comme **base CP1**, non comme preuves PASS. Les options A/B/C et les questions B-01..B-06 qui suivent décrivent la préparation historique ; leur arbitrage effectif est consigné dans la décision D2. Objectif documentaire ML4B clôturé avec réserves, CP2 à finaliser, **aucun GO technique**.

 **Date :** 2026-11-11. **Nature :** dossier de diagnostic D1, **candidat à la revue Morris**, non normatif et non approuvé.
 **Source de code :** `mcleland147/sfia-workspace`, `main@deba6ee40dfe0ac395555460a0bd7d6bc48d5aa4` ; **branche documentaire :** `docs/next-reconciliation-produit-ml1-20261110`.
 **Hors observation directe :** poste/local, DB active, navigateur, captures Figma natives, fournisseur GitHub et tests rejoués. Les preuves PG/FAKE/LIVE/REAL décrites sont des preuves **historiques à SHA/lane distincts**.

-[Index ML4B](../README.md) · [Vision R1 propriétaire](../../../cadrage/vision-produit.md) · [Décision de trajectoire CP0](../../../governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md) · [Roadmap](../../../governance/roadmap.md).
+[Index ML4B](../README.md) · [Vision R1 propriétaire](../../../../cadrage/vision-produit.md) · [Décision de trajectoire CP0](../../../../governance/decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md) · [Roadmap](../../../../governance/roadmap.md).

-> **ADDENDUM D'ORIENTATION DU 11/11/2026 :** l'arbitrage Morris postérieur à cette synthèse retient **ML4C convergence fonctionnelle intégrée (cockpit/entrée/sas compris, UX fonctionnelle incluse), suivi de ML4D convergence UX/UI globale**. Voir [décision complémentaire](../../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md). Les options A/B/C ci-dessous restent **des hypothèses de classement historiques du diagnostic**, pas trois macro-lots désormais retenus. Les huit familles X-01..08, preuves, 628 références et 43 étapes ne changent pas. **Gate B encore ouvert ; pas de GO code/UX/PR/merge.**
+> **ADDENDUM D'ORIENTATION DU 11/11/2026 :** l'arbitrage Morris postérieur à cette synthèse retient **ML4C convergence fonctionnelle intégrée (cockpit/entrée/sas compris, UX fonctionnelle incluse), suivi de ML4D convergence UX/UI globale**. Voir [décision complémentaire](../../../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md). Les options A/B/C ci-dessous restent **des hypothèses de classement historiques du diagnostic**, pas trois macro-lots désormais retenus. Les huit familles X-01..08, preuves, 628 références et 43 étapes ne changent pas. **Gate B encore ouvert ; pas de GO code/UX/PR/merge.**

 ## 1. Résultat consolidé

@@ -24,7 +24,7 @@

 ## 2. Réconciliation de chacune des 43 étapes nominales de R1

-Les noms d'étapes sont extraits des [sept scénarios R1 §§2.30–2.36](../../../cadrage/vision-produit.md). Une ligne signifie **contrat retrouvé + preuve/limite assignée**, non test passé. Voir les diagnostics [E2E01](../ml1/reconciliation-e2e01-nora-connaissance.md), [E2E02/04](../ml3/reconciliation-e2e02-e2e04-continuite-autorite-git.md), [E2E03/04](../ml2/reconciliation-e2e03-e2e04-preuves.md), [E2E07](../ml4/diagnostic-capacites-qa-recette-ml4.md).
+Les noms d'étapes sont extraits des [sept scénarios R1 §§2.30–2.36](../../../../cadrage/vision-produit.md). Une ligne signifie **contrat retrouvé + preuve/limite assignée**, non test passé. Voir les diagnostics [E2E01](../ml1/reconciliation-e2e01-nora-connaissance.md), [E2E02/04](../ml3/reconciliation-e2e02-e2e04-continuite-autorite-git.md), [E2E03/04](../ml2/reconciliation-e2e03-e2e04-preuves.md), [E2E07](../ml4/diagnostic-capacites-qa-recette-ml4.md).

 ### E2E01 — créer un projet et poursuivre la conversation

@@ -117,7 +117,7 @@
 | **X-05 — Droits, rôles et sûreté des refus** | PG owners/fingerprint/revocation, T08 citation fausse non exécutoire ; Git hostile, révocation, organisations PENDING, multi-Pilotes REAL non exercés ensemble | **SOURCE IMPLEMENTED + NEGATIVE REAL INCOMPLETE**, pas de fuite ou bypass démontré ; D1/D4/D6–D9 | Cas adversariaux et retrait de droit au point d'effet, projet B sur dépôt partagé ; aucune mutation/transfert de mandat |
 | **X-06 — Valeur UX et fidélité Figma** | Sas formulaire/Markdown brut, source Git invisible dans vue Travail, G4 19/20 transpositions **déclarées** ; [F2/G5 NOT RUN](../../convergence-ux-parcours-pilote-nora/as-built-g4-figma-ux-transposition-2026-11-08.md), responsive R10 mineur différé | **ÉCART UX VÉCU + CONFORMITÉ VISUELLE NON QUALIFIÉE** ; R3/D3/facades | Captures Figma/browser à SHA, état, data, viewport, font et DPR identiques ; rail F1 246/246/240/244 et delta F2 ≤2 CSS px sur rectangles stables, décision Morris |
 | **X-07 — Erreurs/résilience/observabilité** | 401 pour exceptions non auth, cookies ENV-01, vrai restore DB/PG-DBFAIL-03, streaming progressif et `modelApplied` non vérifiés | **RISQUE / PROOF GAP**, pas incident global attesté ; propriétaires selon effet | Insérer tests discriminants dans parcours A/C et R6, garder dette/exit, refuser un nouveau chantier de tests décoratif |
-| **X-08 — Limite de périmètre ML5/merge** | `mergePullRequest` REAL hard-blocked ; R1 E2E05/06 nécessite Cursor ; [décision ML4/ML5](../../../governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md) | **KNOWN GAP / OUT CONTRACTUEL**, pas échec du non-test R13/R14 | Morris tranche si merge REAL reste différé ou reçoit un mandat distinct ; ML5 reste séparé, pas de contournement |
+| **X-08 — Limite de périmètre ML5/merge** | `mergePullRequest` REAL hard-blocked ; R1 E2E05/06 nécessite Cursor ; [décision ML4/ML5](../../../../governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md) | **KNOWN GAP / OUT CONTRACTUEL**, pas échec du non-test R13/R14 | Morris tranche si merge REAL reste différé ou reçoit un mandat distinct ; ML5 reste séparé, pas de contournement |

 **Regroupement sans doublon :** `ML4-REC-08` = X-01 même si ML2/ML4 le mentionnent ; `R-UX-01` = X-03 ; `ML4-REC-07` ancien FAIL puis G1 ciblé PASS ; `ML4-AT-13` = X-08. `NOT RUN` n'est pas `FAIL`.
```

### validation-qualite/ensemble-07-recette-utilisateur-20261121.md -> validation-qualite/recettes/ensemble-07-recette-utilisateur-20261121.md

Blob source : e749701ad79c4fa76fdb000211738df5ce14e7ad
Blob final : 28d75e046caa7090caad4239874e905341670095
```diff
--- validation-qualite/ensemble-07-recette-utilisateur-20261121.md
+++ validation-qualite/recettes/ensemble-07-recette-utilisateur-20261121.md
@@ -269,10 +269,10 @@
 ## 11. Références / traçabilité

 Sources de gouvernance et conception :
-- [SEF](../governance/SEF.md), [Roadmap](../governance/roadmap.md), décisions ML4D applicables.
-- [Nora — conduite gouvernée](../conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md).
-- [D6 — décisions](../conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md).
-- [D5 — trajectoire](../conception-fonctionnelle/trajectoire-cycles-et-guidance-cki.md).
+- [SEF](../../governance/SEF.md), [Roadmap](../../governance/roadmap.md), décisions ML4D applicables.
+- [Nora — conduite gouvernée](../../conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md).
+- [D6 — décisions](../../conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md).
+- [D5 — trajectoire](../../conception-fonctionnelle/trajectoire-cycles-et-guidance-cki.md).
 - [Contrat fonctionnel/UX Ensemble 07](https://github.com/mcleland147/sfia-workspace/blob/docs/next-ensemble07-r2-cursor-contract-20261120/projects/sfia-studio-next/construction/convergence-ux-ui-globale/ensemble-07-projet-trajectoire-conception-fonctionnelle-contrat-ux.md).
 - [Review Pack E07 RECETTE](https://github.com/mcleland147/sfia-workspace/blob/2dc3e178fd70a8d8a793e0ec863b917c50055737/sfia-review-handoff/latest-chatgpt-review.md).
```

### construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md -> construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md

Blob source : 5855a52c9ba75343291ca2ce6d2db8ce32861026
Blob final : a4bb20988c6dd315e0204e578ac187e3ed6d23f8
```diff
--- construction/convergence-ux-parcours-pilote-nora/contrat-acceptation.md
+++ construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md
@@ -118,7 +118,7 @@

 ## 7. Gates de décision

-1. **Morris — G1 VALIDATED SPEC :** P1 (liste A1), P2 (révision D4 dans l'espace projet), P3 (shell avec variantes) ainsi que F1 et F2 sont validés dans [la décision applicable](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). Le G2 (L2 complet, calibration image, références immuables) reste à satisfaire avant le code concerné.
+1. **Morris — G1 VALIDATED SPEC :** P1 (liste A1), P2 (révision D4 dans l'espace projet), P3 (shell avec variantes) ainsi que F1 et F2 sont validés dans [la décision applicable](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). Le G2 (L2 complet, calibration image, références immuables) reste à satisfaire avant le code concerné.
 2. **Après validation seulement :** synchroniser ce contrat dans le dossier documentaire du lot, mettre à jour la traçabilité R3/R5 sur une branche sous mandat Git distinct ; vérification diff/SHA, aucun merge tacite.
 3. **Préparation technique ultérieure :** préciser les API/types et modèles existants, les composants et variantes Figma réellement utiles, intégrateur, plan QA, risques ENV-01, critères STOP et dépendances ; consulter routage + template Git SFIA v2.6 seulement pour un prompt Cursor autorisé.
 4. **GO construction indépendant :** Cursor construit code/tests/docs, recettage navigateur/LIVE adapté, revue Morris, PR/merge puis promotion éventuelle sous autorisations propres.
@@ -128,7 +128,7 @@

 ## 8. Complément contractuel D0 — Fidélité Figma mesurée pour la convergence

-Le [protocole complémentaire R3 candidat](../../ux-ui/protocole-fidelite-figma-runtime.md) constitue l'annexe préparatoire de la future synchronisation Git. Son contenu **ne remplace pas** le contrat R3 validé tant que Morris n'a pas approuvé les choix de seuils et de fondation.
+Le [protocole complémentaire R3 candidat](../../../ux-ui/protocole-fidelite-figma-runtime.md) constitue l'annexe préparatoire de la future synchronisation Git. Son contenu **ne remplace pas** le contrat R3 validé tant que Morris n'a pas approuvé les choix de seuils et de fondation.

 **Obligations proposées avant code :** sélectionner les frames réellement utiles à `CU-01..16`, extraire les descendants implémentables L2 avec parenté et géométrie, figer un export Figma de référence par état et viewport, fournir la mapping des composants/states/tokens, identifier les différences de fondation (dont rail 240/246 px), puis seulement lancer la réalisation technique.

@@ -138,22 +138,22 @@

 **Statut :** contrat et protocole publiés en préparation documentaire candidate ; aucun snapshot Figma immuable, aucun pack L2 complet, aucun token partagé validé, code, capture navigateur ni preuve LIVE issus de cette révision. Les tolérances et le rail 240/246 px demeurent ouverts à décision Morris.

-**Relevé géométrique de départ :** [11 frames L1 partielles](../../ux-ui/releves-geometriques-convergence-l1.json). Ce relevé ne suffit pas à construire les composants sans extraction L2 et arbitrages G1/G2.
+**Relevé géométrique de départ :** [11 frames L1 partielles](../../../ux-ui/releves-geometriques-convergence-l1.json). Ce relevé ne suffit pas à construire les composants sans extraction L2 et arbitrages G1/G2.

 ---

 ## 9. Validation Morris de la sécurisation UX (2026-11-07)
-**Décision de référence :** [P1–P3/F1/F2](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). Cette section **prime sur les mentions candidates historiques** de la v0.3 sans effacer les versions ni l'historique documentaire.
+**Décision de référence :** [P1–P3/F1/F2](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). Cette section **prime sur les mentions candidates historiques** de la v0.3 sans effacer les versions ni l'historique documentaire.
 - **P1 validé** : liste `OPEN` sans lien projet, filtrée par propriétaire côté serveur, tri `createdAt DESC` / `id`, reprise du même `preparationId` sans POST.
 - **P2 validé** : `Documents → Bibliothèque → Inspection → Révision → Historique` dans le projet ; service D4 `reviseDocument` avec `baseRevisionId` et `correlationKey`, refus/conflit/résultat incertain prouvés.
 - **P3/F1 validés** : navigation commune par responsabilités avec variantes Figma `personnel:246`, `projet:246`, `conversation:240`, `inspection:244` CSS px ; accès mobile 390/320, clavier et retour contextuel obligatoires.
 - **F2 validé en politique** : cible géométrique **0 CSS px**, borne **≤2 CSS px** pour `x/y/w/h` des rectangles stables contractés à même fixture, viewport et état. Style/typographie exacte quand spécifiée ; aucune troncature/chevauchement/débordement inattendu. Diff d'image global **non calibré**, aucune tolérance implicite sur les effets ou les actes métier.
-- **G2 reste ouvert** : [relevé L2 8 frames/55 nœuds PARTIAL](../../ux-ui/releves-geometriques-convergence-l2-partiel.json), [dossier de sécurisation](securisation-parcours-fidelite.md) ; les descendants utiles, exports Figma immuables/hashés, calibration régionale, code et preuves navigateur sont **NOT READY/NOT RUN**.
+- **G2 reste ouvert** : [relevé L2 8 frames/55 nœuds PARTIAL](../../../ux-ui/releves-geometriques-convergence-l2-partiel.json), [dossier de sécurisation](securisation-parcours-fidelite.md) ; les descendants utiles, exports Figma immuables/hashés, calibration régionale, code et preuves navigateur sont **NOT READY/NOT RUN**.
 **Règle pour Cursor :** aucune propriété Figma devinée ; le pack L2 est un **gate d'entrée de réalisation pour les composants concernés**. Le résultat utilisateur reste un **seul macro-résultat** avec code/tests/docs intégrés lorsque le mandat technique sera accordé. Aucun GO Cursor n'est donné par la présente validation.

 ## 10. Extension F1 — variante Inspection validée (2026-11-07)

-**Autorité Morris :** [amendement F1 validé](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) ; la présente section actualise les références v0.4 sans rouvrir P1–P3, A1–A3, F2 ni la matrice `UXC-01..14`.
+**Autorité Morris :** [amendement F1 validé](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) ; la présente section actualise les références v0.4 sans rouvrir P1–P3, A1–A3, F2 ni la matrice `UXC-01..14`.

 | Variante du même composant de rail | Largeur native | Références Figma | Contrat de fidélité |
 | --- | ---: | --- | --- |
@@ -166,4 +166,4 @@

 **Recette UXC-13 :** les quatre variantes doivent être comparées aux frames natives et aux rectangles DOM, à même fixture et viewport ; l'objectif 0/borne 2 CSS px F2 reste valable pour leurs boîtes stables, ainsi que l'interdiction d'overlap/clipping. Les mesures précises des descendants et les références visuelles immuables manquent encore au **G2**.

-**Trajectoire :** [protocole R3](../../ux-ui/protocole-fidelite-figma-runtime.md) ; [dossier technique G2/G3 candidat](preparation-technique-g2-g3.md). La validation du seul amendement F1 et son merge **ne valent ni G2 READY, ni G3 validé, ni GO Cursor**.
+**Trajectoire :** [protocole R3](../../../ux-ui/protocole-fidelite-figma-runtime.md) ; [dossier technique G2/G3 candidat](preparation-technique-g2-g3.md). La validation du seul amendement F1 et son merge **ne valent ni G2 READY, ni G3 validé, ni GO Cursor**.
```

### construction/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md -> construction/historique-livraisons/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md

Blob source : 27fedd500ed5377a48fd36650cb996109b5ab2f9
Blob final : 95dd6a25ed587dee3bd69a77dda0414bbb1c6441
```diff
--- construction/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md
+++ construction/historique-livraisons/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md
@@ -62,7 +62,7 @@
 - Frame **19** (`100:39`) « Rapport et preuves — inspection » : navigation `100:41` = **244 px**, même famille ; **frame D8 hors convergence UX ML1–ML3** mais à préserver comme référence future.
 - Frames **89** (`160:175`) et **92** (`160:391`) : navigation projet = **246 px** ; hiérarchie et contenus du rail distincts des écrans 04/18/19.

-**F1-244 VALIDATED SPEC** : les écrans 04/18/19 appartiennent à une famille native « inspection » distincte des rails de projet standard, au sein d'un même composant partagé. Les normaliser automatiquement à 246 px violerait la fidélité demandée ; ajouter une variante sans décision violerait F1. **Décision Morris : F1 est étendu à la quatrième variante `inspection=244 px` au sein du *même composant* de navigation, avec paddings/gaps natifs ; aucun deuxième moteur de navigation.** Amendement enregistré dans [la décision canonique](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). Option alternative : retoucher les trois frames Figma 04/18/19 à 246 px avec mise à jour géométrique contrôlée et validation UX ; ne jamais faire seulement l'un des deux côtés. **Aucune modification Figma ou Git n'est effectuée ici.**
+**F1-244 VALIDATED SPEC** : les écrans 04/18/19 appartiennent à une famille native « inspection » distincte des rails de projet standard, au sein d'un même composant partagé. Les normaliser automatiquement à 246 px violerait la fidélité demandée ; ajouter une variante sans décision violerait F1. **Décision Morris : F1 est étendu à la quatrième variante `inspection=244 px` au sein du *même composant* de navigation, avec paddings/gaps natifs ; aucun deuxième moteur de navigation.** Amendement enregistré dans [la décision canonique](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). Option alternative : retoucher les trois frames Figma 04/18/19 à 246 px avec mise à jour géométrique contrôlée et validation UX ; ne jamais faire seulement l'un des deux côtés. **Aucune modification Figma ou Git n'est effectuée ici.**

 ### Autres vigilances G2

@@ -109,7 +109,7 @@

 ## 7. Suite après décision F1 et publication documentaire (2026-11-07)

-**F1-Inspection est VALIDATED SPEC**, avec nav 244 px (04/18/19), padding top/right/bottom/left 23/19/22/19 et gap 11 ; ne modifier aucune autre variante et ne pas créer de moteur UI concurrent. Le [contrat UX v0.5](contrat-acceptation.md), la [décision](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) et [l'observation nav Figma](../../ux-ui/releves-geometriques-convergence-l2-partiel.json) sont les références courantes ; les remarques « F1 non arbitré » au-dessus ont valeur **historique** uniquement.
+**F1-Inspection est VALIDATED SPEC**, avec nav 244 px (04/18/19), padding top/right/bottom/left 23/19/22/19 et gap 11 ; ne modifier aucune autre variante et ne pas créer de moteur UI concurrent. Le [contrat UX v0.5](contrat-acceptation.md), la [décision](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) et [l'observation nav Figma](../../../ux-ui/releves-geometriques-convergence-l2-partiel.json) sont les références courantes ; les remarques « F1 non arbitré » au-dessus ont valeur **historique** uniquement.

 **G2 PARTIAL** : faire compléter les descendants, les états et variantes du lot, les exports immuables/digests, les mappings CSS et la calibration du différentiel image. **G3 CANDIDATE** : le présent document qualifie les APIs et le blast radius, mais ne remplace pas la spécification technique et l'instanciation SFIA v2.6. **G4 NOT AUTHORIZED** : le GO de publication documentaire/merge n'est pas un GO de code, de mise à disposition RECETTE ou de travaux Cursor.
```

### construction/convergence-ux-parcours-pilote-nora/qualification.md -> construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md

Blob source : 99d8130a42ee6812a6567cc6dd477c81673e628e
Blob final : ad2c85fdf855040e63e2ad94e7d388836267a6b1
```diff
--- construction/convergence-ux-parcours-pilote-nora/qualification.md
+++ construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md
@@ -5,9 +5,9 @@
 **Dépôt et référence :** `mcleland147/sfia-workspace`, `main@d37ea0882ee9256ec206e2f0523a71bf13674e88` — SHA Git distant observé.
 **État local, staged/untracked, déploiement et session navigateur :** `NON OBSERVÉ`. Les deux captures runtime sont celles communiquées par Morris, pas des captures reproductibles sur un SHA identifié.
 **Source UX :** fichier Figma `itgvCulInEnFY6DvgIegvP`, page `01 · Parcours produit — Référence UX R3` (`94:49`), consultée en lecture native. Page à **242 frames** dont écrans ML4 218–235 et INDEX déjà validés ; aucune mutation Figma réalisée lors de cette qualification.
-**Autorité :** Morris a validé **A1, A2, A3** et autorisé le **versement documentaire borné** sur une branche Git ainsi que les addenda de traçabilité R3/R5. Aucun GO code/DB/Figma, aucune PR, aucun merge, aucune promotion ou adoption. Voir [décision des arbitrages](../../governance/decisions/2026-11-07-convergence-ux-arbitrages.md).
+**Autorité :** Morris a validé **A1, A2, A3** et autorisé le **versement documentaire borné** sur une branche Git ainsi que les addenda de traçabilité R3/R5. Aucun GO code/DB/Figma, aucune PR, aucun merge, aucune promotion ou adoption. Voir [décision des arbitrages](../../../governance/decisions/2026-11-07-convergence-ux-arbitrages.md).

-> **ADDENDUM DE TRAJECTOIRE DU 11/11/2026 — PÉRIMÈTRE HISTORIQUE CONSERVÉ :** la présente qualification date du 07/11 et reste le dossier propriétaire des décisions A1–A3, P1–P3, F1/F2, des contrats et des preuves G1–G5 à leur portée. La [décision complémentaire R5](../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md) retient ensuite **ML4C convergence fonctionnelle intégrée avec UX indispensable aux parcours**, puis **ML4D convergence UX/UI globale des surfaces effectivement construites ML1–ML4**. Cette qualification ne constitue **ni** l'inventaire complet ML4D, **ni** une preuve F2/G5, **ni** un GO Figma/code ; sa chronologie pré-ML4 ne prévaut pas sur l'addendum R5 du 11/11.
+> **ADDENDUM DE TRAJECTOIRE DU 11/11/2026 — PÉRIMÈTRE HISTORIQUE CONSERVÉ :** la présente qualification date du 07/11 et reste le dossier propriétaire des décisions A1–A3, P1–P3, F1/F2, des contrats et des preuves G1–G5 à leur portée. La [décision complémentaire R5](../../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md) retient ensuite **ML4C convergence fonctionnelle intégrée avec UX indispensable aux parcours**, puis **ML4D convergence UX/UI globale des surfaces effectivement construites ML1–ML4**. Cette qualification ne constitue **ni** l'inventaire complet ML4D, **ni** une preuve F2/G5, **ni** un GO Figma/code ; sa chronologie pré-ML4 ne prévaut pas sur l'addendum R5 du 11/11.

 ## 1. Décision de trajectoire applicable

@@ -153,7 +153,7 @@
 ---

 ## 11. Suite de qualification — décisions P1/P2/P3/F1/F2 (2026-11-07)
-Les arbitrages de modalités **P1, P2, P3, F1, F2** ont été **validés en contenu par Morris** et sont enregistrés dans [la décision applicable](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). Les 16 parcours `CU` et les 14 oracles `UXC` restent inchangés en numérotation ; G1 = **VALIDATED SPEC**. Pour le contrat applicable lire [v0.4](contrat-acceptation.md) ; le [relevé L2](../../ux-ui/releves-geometriques-convergence-l2-partiel.json) reste **partiel**. Pas de reprise de construction Cursor, ni de preuve BROWSER ou LIVE. Les mentions antérieures « candidat / non mergé » se rapportent aux snapshots précédents.
+Les arbitrages de modalités **P1, P2, P3, F1, F2** ont été **validés en contenu par Morris** et sont enregistrés dans [la décision applicable](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). Les 16 parcours `CU` et les 14 oracles `UXC` restent inchangés en numérotation ; G1 = **VALIDATED SPEC**. Pour le contrat applicable lire [v0.4](contrat-acceptation.md) ; le [relevé L2](../../../ux-ui/releves-geometriques-convergence-l2-partiel.json) reste **partiel**. Pas de reprise de construction Cursor, ni de preuve BROWSER ou LIVE. Les mentions antérieures « candidat / non mergé » se rapportent aux snapshots précédents.

 ---
```

### construction/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md -> construction/historique-livraisons/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md

Blob source : 240a2291ae92e05050f8b99719e1b667c078b6c3
Blob final : 7ca1d787a1e0bf42ef933b12797e9ee45812770a
```diff
--- construction/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md
+++ construction/historique-livraisons/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md
@@ -6,7 +6,7 @@
 **Git observé :** `mcleland147/sfia-workspace`, `main@9435f4c181c94ac5fbdfacd3e1941c82dd874162`.
 **Figma lu en natif :** `itgvCulInEnFY6DvgIegvP`, page `94:49`, nœuds précis ci-dessous.
 **État local, application déployée, DOM runtime, captures navigateur :** `NON OBSERVÉ`.
-**Autorité :** Morris a explicitement approuvé **P1, P2, P3, F1 et le principe F2**, puis donné GO à l'intégration et au merge documentaires. Le [record de décision](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) prévaut sur les mentions historiques « proposé / à valider » de cette revue. **Aucun GO code/DB/Figma/Cursor, STABLE ou ADOPTED**.
+**Autorité :** Morris a explicitement approuvé **P1, P2, P3, F1 et le principe F2**, puis donné GO à l'intégration et au merge documentaires. Le [record de décision](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) prévaut sur les mentions historiques « proposé / à valider » de cette revue. **Aucun GO code/DB/Figma/Cursor, STABLE ou ADOPTED**.

 ## 1. Situation actuelle, périmètre et résultat attendu

@@ -181,15 +181,15 @@

 ## 8. Décision post-revue et traçabilité Git (2026-11-07)

-**P1/P2/P3 et F1/F2 sont désormais VALIDATED SPEC par Morris.** Leur libellé comme « propositions » dans les sections de travail précédentes conserve la trace de l'étape de revue ; pour la décision applicable, utiliser le [record normatif](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). La recommandation de variantes n'est plus ouverte : un seul composant de navigation, trois variantes avec les largeurs observées, les règles responsive à prouver.
+**P1/P2/P3 et F1/F2 sont désormais VALIDATED SPEC par Morris.** Leur libellé comme « propositions » dans les sections de travail précédentes conserve la trace de l'étape de revue ; pour la décision applicable, utiliser le [record normatif](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md). La recommandation de variantes n'est plus ouverte : un seul composant de navigation, trois variantes avec les largeurs observées, les règles responsive à prouver.

 **F2 est validé pour les boîtes stables uniquement :** objectif 0 px, limite contractuelle 2 CSS px à viewport/état/fixture comparables, exactitude des propriétés native mesurables, aucun débordement ni chevauchement accepté. Le **seuil image global** n'est pas fixé ; le calibrer par région/fixtures et faire valider le résultat avant recette. Un écart non exprimable en CSS dû au raster de police ne modifie pas la géométrie contractuelle.

-**Ce dossier n'est pas un pack prêt pour coder** : les 8 frames / 55 nœuds du [relevé L2](../../ux-ui/releves-geometriques-convergence-l2-partiel.json) sont **partiels** ; produire le pack L2 des seules zones réellement implémentées, exports et digests source figés, ainsi que les preuves navigateur au SHA cible. La décision de publication/merge documentaire n'autorise pas la construction.
+**Ce dossier n'est pas un pack prêt pour coder** : les 8 frames / 55 nœuds du [relevé L2](../../../ux-ui/releves-geometriques-convergence-l2-partiel.json) sont **partiels** ; produire le pack L2 des seules zones réellement implémentées, exports et digests source figés, ainsi que les preuves navigateur au SHA cible. La décision de publication/merge documentaire n'autorise pas la construction.

 ## 9. Arbitrage complémentaire F1 — Inspection 244 px, validé (2026-11-07)

-Morris a validé l'extension F1 à **quatre variantes dans le même composant de navigation** : `personnel=246`, `projet=246`, `conversation=240`, **`inspection=244` CSS px**. L'amendement applicable est consigné dans [le record de décision](../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md).
+Morris a validé l'extension F1 à **quatre variantes dans le même composant de navigation** : `personnel=246`, `projet=246`, `conversation=240`, **`inspection=244` CSS px**. L'amendement applicable est consigné dans [le record de décision](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md).

 **Source géométrique Figma native :** 04 nav `94:372`, 18 nav `97:361`, 19 nav `100:41`. Pour les trois : `244×970`, padding `23/19/22/19`, gap `11`, auto-layout vertical. La frame 19 appartient au domaine D8 et n'entre **pas** dans la convergence fonctionnelle ML1–ML3.
```

## Autres références documentaires de cette passe

Six liens courts préexistants de construction/reference-delivery-r5.md pointaient vers construction/integration-git/<fichier>, chemin absent. Le paragraphe est l'addendum ML4. Les six feuilles existent sous construction/historique-livraisons/ml4-integration-git/. La correction ne change que ces URL.

```diff
--- construction/reference-delivery-r5.md
+++ construction/reference-delivery-r5.md
- qualification-impact : integration-git/qualification-impact-ml4-ml5.md
+ qualification-impact : historique-livraisons/ml4-integration-git/qualification-impact-ml4-ml5.md
- contrat : integration-git/contrat-acceptation.md
+ contrat : historique-livraisons/ml4-integration-git/contrat-acceptation.md
- matrice : integration-git/matrice-acceptation.md
+ matrice : historique-livraisons/ml4-integration-git/matrice-acceptation.md
- brief : integration-git/brief-ux-figma.md
+ brief : historique-livraisons/ml4-integration-git/brief-ux-figma.md
- specification : integration-git/specification-technique.md
+ specification : historique-livraisons/ml4-integration-git/specification-technique.md
- revue : integration-git/revue-preparation-ml4.md
+ revue : historique-livraisons/ml4-integration-git/revue-preparation-ml4.md
```

Les autres fichiers déjà réécrits pendant la passe 1 et retouchés ici ne changent que les URL dont la cible est l'un des 50 chemins. Leur diff de passe 1 reste dans le handoff 87f4dc9b. Le texte hors de ces URL n'est pas repris.

## Réserve R1 — ascendance

Constat Git, sans réparation :
- git rev-parse --is-shallow-repository : true
- .git/shallow : 35 commits
- git merge-base d265611b d885b97e : code 1, aucune base affichée
- git merge-base --is-ancestor 0f1d37c3 d265611b : code 0
- git merge-base --is-ancestor 0f1d37c3 d885b97e : code 1
- git merge-base --is-ancestor 997897fd 0f1d37c3 : code 0
- git rev-list --count 997897fd..0f1d37c3 : 18
- 7e59f327 est dans .git/shallow. Son objet commit conserve parent 70ea57534689dd2ea69afd1447b6364575bf95ae, absent du clone.
- grafts vide, replace refs 0

Lecture : l'absence de merge-base dans ce clone est une observation d'historique incomplet, pas une preuve d'absence définitive de base commune. 0f1d37c3 reste un ancêtre vérifié du HEAD produit, 18 commits après main. Aucune autre base n'est affirmée. Les historiques n'ont pas été fusionnés.

Correction éditoriale bornée, distincte des URL, dans construction/chantiers-actifs/consolidation-harmonisation-referentiel-documentaire.md :

```diff
- Main est ancêtre des candidats ; leur base commune `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` est à 18 commits après main (compare vérifié).
+ Main est ancêtre du HEAD produit ; `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` est à 18 commits après main et ancêtre du HEAD produit (compare produit vérifié). Cette base n'est pas confirmée pour la branche documentaire dans le clone local, qui est shallow : `git merge-base` entre les deux HEAD retourne le code 1, `7e59f3271b40cc17f84d455d4ff49849f11d6773` est une frontière shallow dont l'objet conserve le parent `70ea57534689dd2ea69afd1447b6364575bf95ae` absent localement, sans graft ni replace ref. Aucune autre base n'est affirmée et aucune réparation d'historique n'a été faite.
```

Blob final du document de conception : cbc8983b97e3250deb568f1f5fa80334cfaccb6d
Blob source immuable : 9134e1f702eaff209d1609889764f0966ea17241

## Réserve R2 — liens

Le handoff 87f4dc9b enregistre 15 liens cassés après la passe précédente et nomme l'UUID 28376cd8-26ca-4d04-95ec-34395679e40f. Il ne liste pas les 14 autres URL.

Recontrôle du corpus final, liens Markdown et définitions de référence, cibles fichiers :
- 1 cible absente.
- Document : validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md
- URL : ../../construction/28376cd8-26ca-4d04-95ec-34395679e40f
- Type : référence d'inventaire sans fichier. Préexistante. Aucune URL inventée. Réserve maintenue.
- Critère de sortie : Morris désigne la cible réelle de Inventory A01-I11.

Correction autorisée et faite : les six liens courts integration-git/ de reference-delivery-r5.md, décrits ci-dessus. Ils résolvent maintenant.

Aucun nouveau lien cassé. Les ancres des liens réécrits dans les fichiers de gouvernance et dans les 50 fichiers déplacés sont inchangées.

## Réserve R3 — preuves

Empreintes : la table des 522 donne blob source et blob final. Les fichiers IDENTICAL se reconstruisent par git cat-file du blob source à d265611b ou d885b97e. Les fichiers REWRITTEN de cette passe ont leur diff complet ci-dessus, ou, pour la gouvernance, le diff HEAD. Les réécritures de la passe précédente restent dans 87f4dc9b.

Compléments, 20/20. Ref documentaire d885b97e17f40b3aef63f3e93af4c7aac608de43.

| Source | Destination | Blob source | Blob final |
| --- | --- | --- | --- |
| architecture-technique/allocation-cognitive-recherche-web-et-finops.md | architecture-technique/allocation-cognitive-recherche-web-et-finops.md | 6835e9e3f501644669831965edcec6663a53fb6c | 74af30d2cf86cc3d5425285c74f5b715bdf785b4 |
| conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md | conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md | e1c2461754e0b9173e07c2d1daf612bf7038688d | 35d46d2439a36afdbc2d4678f0e370b5785ba3ec |
| conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md | conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md | 1a5f822f650442ba8325287dcfc65c81e9113e6e | 1a1c80036df66412b3b3fce521ebf74cb8d93c69 |
| construction/allocation-cognitive-adaptative-et-finops.md | construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md | fb860c3eea08f1f17564de55c50a15e2e01d2451 | 4ca3efc8f8a72f4bf2b9729a9e814ea379d93e6e |
| construction/consolidation-harmonisation-referentiel-documentaire.md | construction/chantiers-actifs/consolidation-harmonisation-referentiel-documentaire.md | 9134e1f702eaff209d1609889764f0966ea17241 | cbc8983b97e3250deb568f1f5fa80334cfaccb6d |
| construction/convergence-openai-studio/bilan-integre-20261127.md | construction/as-built/convergence-openai-studio/bilan-integre-20261127.md | 5c0fee5cce9d3cd43504b77af497fc8f2c22322e | a06d330ddbd961dcd88b15d08a643374a024fa5f |
| construction/convergence-realisation-gouvernee-et-resultats.md | construction/chantiers-actifs/convergence-realisation-gouvernee-et-resultats.md | 5baf8e93798b996650ef138b7d49ba5f54cf7131 | f655c487c408eaafb95cfca3fdca9caaa1a28e64 |
| construction/dossier-preparation-qualification-integree.md | validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md | a37074e2d87a2cf3fe195a78a1557b973a775c76 | 278a9493c5796dc9df055db155af378bc906c2bf |
| construction/ml5-registre-couverture-et-revue-de-developpement.md | validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md | b5679f83e1f1fd75e367bc33a35e4f596b429688 | aef3e28ddd0bf2028c8f0e48b30f0b9a42808163 |
| construction/ml5-revue-approfondie-conformite-post-c14.md | validation-qualite/qualification-integree/ml5-revue-approfondie-conformite-post-c14.md | ee363f24082e5e398b5413bf98cac4955c41e8a6 | 1941988d579f00c2c1f152844fef336d33f685e1 |
| construction/recette-metier-ml5-e2e-post-correctif-20261127.md | validation-qualite/recettes/recette-metier-ml5-e2e-post-correctif-20261127.md | 88474002768d1705258e5db3ad0510c21deb6fe4 | 7224d5bef7e8bd66eb25e5b5d63b1517433fd733 |
| construction/recette-metier-ml5-integree-atelierflux-20261128.md | validation-qualite/recettes/recette-metier-ml5-integree-atelierflux-20261128.md | 58d0d5bbe815ca9ce83742dbd67814512a886ecd | 58d0d5bbe815ca9ce83742dbd67814512a886ecd |
| construction/recette-utilisateur-ml5-assettrack-20261125.md | validation-qualite/recettes/recette-utilisateur-ml5-assettrack-20261125.md | 48288156d8dc124a7ad9e9b1e3794d00cad175d7 | a04135df93839ce124144e26f3d57f761a0d607c |
| construction/recette-utilisateur-ml5-interventiontrack-20261125.md | validation-qualite/recettes/recette-utilisateur-ml5-interventiontrack-20261125.md | 0e7c82e8a9fe5b4225a81c85b295e7efbf62228b | c0a7b697218c75da7292b3dbbd69c0d3f85fba5f |
| construction/recette-utilisateur-ml5-maintiplan-20261127.md | validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md | 8f4c36fac28e56504ed14f0bd8607986ecf543d4 | 5b2de4630f7e8eca615b2e2bbd5db1f051902921 |
| construction/recette-utilisateur-ml5-pilotage-360-20261124.md | validation-qualite/recettes/recette-utilisateur-ml5-pilotage-360-20261124.md | 5ad77a801e64137913325d935119f827977ae0c6 | 66336f58f5a9f0d71b5da5ff22d6bd0e3c1976bd |
| construction/recette-utilisateur-ml5-roombooking-20261125.md | validation-qualite/recettes/recette-utilisateur-ml5-roombooking-20261125.md | d428b3d1166eeb74f13dc38bcb595419dd5ac732 | d23e2ee03c93fe4009486bcd59a0f862c2760d5b |
| construction/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md | construction/chantiers-actifs/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md | 64196bd322690283cc9fd5953b0955bd97e0ba49 | 1d6369a21f2e81505a09fb01bbf97fdfb368472d |
| construction/suivi-realisation-gouvernee-et-resultats-ml5.md | construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md | 39bf774cfc656b9213e5fa3917e41c96adb19400 | e89b11b1093cbf21094671174d282d9d164921e8 |
| construction/suivi-trajectoire-corrective-post-recette-equipeo.md | construction/chantiers-actifs/suivi-trajectoire-corrective-post-recette-equipeo.md | 91a8d3ea609abda248060a719e222db8d5158f2e | 597e1183a5223099a8390c034c279bbcdaeb233e |

Variantes, 25/25. Le blob documentaire n'est pas copié dans l'arbre. git cat-file -t réussit pour chacun.

| Source produit | Blob variante | Taille | Type |
| --- | --- | --- | --- |
| architecture-technique/conducteur-cognitif-et-production-nora.md | 2fd0f3b07cefeae084fc6a24cc06e31feb74725f | 49100 | blob |
| architecture-technique/contrat-observabilite-transverse.md | 31480c7e47a81a50e52a7119925181d0cda25d59 | 34616 | blob |
| architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md | 89272da5187f3aa48bfdd2ad8e0983ec6dfb5d76 | 225224 | blob |
| cadrage/vision-produit.md | 9305cba47a56ad08f3d1045e044d9b0dfce24006 | 232864 | blob |
| conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md | e1190a9d5fe7a583f85cc836e036c7510f0054fd | 100672 | blob |
| construction/README.md | c8a64e82dc52f3945c4fcae18474b4657634aaea | 2938 | blob |
| construction/as-built-ensemble-06-journal-20261119.md | 3b99f2bd5c2745c09ceaefab8395955a8bdc8e58 | 9523 | blob |
| construction/as-built-ensemble-06-journal-documents-20261120.md | 792a0bd6b5b33b3fd77a6a50ff0f49cc4d3c31ad | 1864 | blob |
| construction/cahier-recette-integree-ml5-convergence-20261127.md | a375c2a614ff77892de0890675c8f584814bc34a | 14600 | blob |
| construction/contrat-acceptation-cognition-et-realisation-gouvernee.md | 3f80ccb6be26559d4f04ea1172314b89cf24ef6f | 41843 | blob |
| construction/convergence-openai-studio/cadrage.md | 228c681e30f700edc786b77ebdcb5a05b12c7c86 | 14612 | blob |
| construction/convergence-openai-studio/cloture-macro-lot-1.md | 50c02da8f3f30e1750475665daa1e039c76d6236 | 11964 | blob |
| construction/convergence-openai-studio/contrat-fonctionnel.md | facededb46fd70a61fdfedc15b2130bd55c9517b | 18399 | blob |
| construction/convergence-openai-studio/contrat-technique.md | 25f7426204f8938be87902176104367d9b0e7ee7 | 34521 | blob |
| construction/convergence-ux-ui-globale/ensemble-06-statut-sortie-contrats-20261120.md | c69fa529979739dccf6097b02733b26886c86aa6 | 3060 | blob |
| construction/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md | 7319abd05c2cea90856f1664c668734763b5c407 | 7848 | blob |
| construction/convergence-ux-ui-globale/ensemble-07-projet-trajectoire-conception-fonctionnelle-contrat-ux.md | d0cdd1ee0912583b31e3c52cece224e668634527 | 50318 | blob |
| construction/convergence-ux-ui-globale/registre-central-revues.md | d3c6be51fa396e0e6582ecb144152cc500398231 | 94361 | blob |
| construction/delivery-history.md | ffb64e00e2500eb7563f9f08c2837d42e18ba3aa | 280962 | blob |
| construction/ensemble-08-git-et-publications/as-built.md | eb38b0ced824a4e3e22d64f4a4bfdaee60bf7ea9 | 23484 | blob |
| construction/ml5-as-built-cursor-realization.md | 67caa2e7b4fb11c8d10d2ffb0e1de790a1529558 | 11207 | blob |
| construction/ml5-recette-cutover-manifest-20261127.md | 2206405b5a1c52b466d50ccbae18c5f0235786be | 6577 | blob |
| construction/ml5-registre-couverture-et-revue-developpement.md | 64e216db76c44360e82bcd2b581c7774a05d9edc | 103712 | blob |
| governance/roadmap.md | e5f479d9fe9f0d5f0a0cbf8dffb888bcb076e559 | 91946 | blob |
| ux-ui/methodologie-contrat-figma-cursor.md | a983889f0e68d7e3e49761b0f7117daa892b8d22 | 20452 | blob |

Binaires G2 : VERIFY PASS rejoué, voir plus haut. Les octets du paquet n'ont pas été modifiés pendant cette passe : les 122 fichiers avaient déjà leur destination.

Exception de volumétrie : les 522 corps IDENTICAL et les diffs de la passe 1 ne sont pas recopiés. La revue reste rejouable par blob source, diff de ce pack, et handoff 87f4dc9b. Aucun second registre permanent n'est créé.

## Exceptions techniques — 143 actifs

- Ensemble 08, 46 actifs. Emplacement : construction/ensemble-08-git-et-publications/. Destination logique : construction/historique-livraisons/ensemble-08-git-et-publications/. Consommateurs : web/tests/e2e/ensemble08-integrations-1106.spec.ts, ensemble08-git-preview-unavailable.spec.ts, ensemble08-g5-captures.spec.ts. Maintien : ces tests lisent les chemins. Impact : le paquet reste visible dans construction/. Sortie : un mandat qui met à jour ces trois tests en même temps que le déplacement.
- Evidence, 78 actifs. Emplacement : construction/evidence/. Destination logique : validation-qualite/preuves/. Consommateurs : web/tests/qualify/ml5-e5-discriminating-browser.spec.ts et web/scripts/page12-viewport-capture.mjs, page12-q1-q2-browser.mjs, page12-authority-browser.mjs. Maintien : chemins de preuves lus par les tests et scripts. Sortie : mandat technique sur ces quatre fichiers.
- Qualification ML2, 19 actifs. Emplacement : construction/convergence-openai-studio/ml2-qualification/. Destination logique : validation-qualite/preuves/convergence-openai-studio/ml2-qualification/. Consommateurs : web/scripts/ml2-seed-synthetic-journal-baseline.mts, ml2-i2-integrated-delivery-qualify.mts, ml2-i2-bounded-live-campaign.mts. Maintien : oracles et corpus lus par ces scripts. Sortie : mandat technique sur ces trois scripts.
- Total maintenu : 143.

Aucun des 50 déplacements n'exige de modifier ces paquets, leurs manifestes ou leurs empreintes. Le contrôle G2 reste PASS.

## Non-impact

- web/ : arbre d962f889d8c24a5df30264f94345d75241edc832, porcelain 0, identique à HEAD.
- code, tests, CI, method, prompts, scripts, .github, cki, SEF : aucun diff hors des neuf fichiers de gouvernance listés.
- worktree CI /Users/morris/Projects/sfia-wt-next-ml5-20261123 : non ouvert, non modifié.
- aucun commit projet, aucun push de la branche documentaire, aucune PR.

## Réserves et verdict

- R1 : passage factuel corrigé. L'historique shallow empêche de conclure à une base commune. Réserve de connaissance, plus une réserve de texte faux.
- R2 : un lien résiduel nommé, l'UUID 28376cd8. Pas de cible inventée. Aucun nouveau lien cassé.
- R3 : table des 522, diffs de cette passe, compléments, variantes et G2 fournis. Les corps identiques et la passe 1 restent accessibles par blob et par 87f4dc9b.
- Les 143 maintiens sont une exception technique gouvernée.
- La clôture formelle de l'étape 2 n'est pas prononcée. L'étape 3 n'est pas engagée.

DOCUMENTARY RESTRUCTURING FINALIZATION — COMPLETE AT QUALIFIED STRUCTURAL SCOPE.
DOCUMENTARY INTEGRITY — VERIFIED.
GOVERNANCE REFERENCES — MECHANICAL UPDATE VERIFIED.
READY WITH DOCUMENTED RESERVES.
READY FOR INDEPENDENT CHATGPT REVIEW.

R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

END OF REVIEW PACK
