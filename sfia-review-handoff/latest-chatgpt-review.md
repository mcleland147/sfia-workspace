# Review Pack FULL — Point d'entrée d'ajout d'installation GitHub

Date : 2027-01-02 16:10 CET
Cycle : 08 — Delivery / Implémentation
Typologie : INC
Profil : Standard
Mandat : D3
Trajectoire : R6 — Ensemble A — Qualification intégrée du produit
Méthode : SFIA v2.6
Review Pack : FULL
Review Handoff engineering : required / publish-in-cycle
ENV-01 : REQUIRED, blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
Product Versioning : REQUIRED, blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, NO RELEASE
Modèle demandé : non spécifié autrement que le cycle Standard
Modèle réellement utilisé : Grok 4.7
Effort demandé : non spécifié
Effort attesté : non attesté
Handoff précédent : `8b2dbf1f82db7ed1be2a9266d19c9c4042e3453e`

## Verdict

READY FOR MORRIS TARGETED R08 RECETTE — CANDIDATE DELIVERED TO DEV AND RECETTE — WITH CARRIED RESERVES

E4 ACCEPTED AND INTEGRATED WITH CARRIED RESERVES.
ML5 CLOSED WITH CARRIED RESERVES.
R5 COMPLETED WITH CARRIED RESERVES.
R08 FINAL TARGETED RECETTE PENDING.
TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.
R6 QUALIFICATION PREPARATION.
NO PROJECT PUSH. NO PR. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 1. Git Truth Check initial

| Contrôle | Observé |
| --- | --- |
| Dépôt | `mcleland147/sfia-workspace` |
| Remote | `origin` GitHub |
| origin/main | `faa0c1c93047834b6ba301964efa7be4bdc1a65d` |
| PR #722 | présente sur origin/main |
| Worktree de construction | `/Users/morris/Projects/sfia-wt-next-github-installation-entrypoint` |
| Branche | `fix/next-github-installation-entrypoint` créée depuis origin/main |
| Collision de branche | absente avant création |
| Worktree main opérateur | divergé, non réinitialisé |
| DEV initial | `:3100` non en écoute |
| RECETTE initiale | `:3200` build `EscYVOIOKyq4YW5TKxVOg`, worktree `sfia-wt-recette-ec1f2775a` |

## 2. Sources consultées

Guide de routage, template v2.6, operating model, rules and guardrails, SEF, Roadmap, naming, ENV-01, product versioning, décisions 30/12 et 06/12, as-built E4, dossier et suivi E, PV RECETTE Morris 30/12, registre de couverture, contrat UX Git, delivery-history, handoff `8b2dbf1f`.
Code : `IntegrationsPanel.tsx`, `integration-return.ts`, setup route, `authorization-service.ts`, `github-app-config.ts`, `github-app-user-oauth.ts`, tests E4.

## 3. Diagnostic démontré

- `getIntegrationStatus` construit déjà `installUrl` via `githubAppInstallUrl()`, soit `https://github.com/apps/{slug}/installations/new` selon la lane.
- `CONNECTED` est projeté dès qu'un grant courant existe ; les dépôts listés sont ceux du Pilote, y compris un dépôt partagé.
- `IntegrationsPanel` n'affichait `installUrl` que pour `INSTALLATION_REQUIRED`.
- L'état `CONNECTED` proposait Actualiser, Gérer les installations, Déconnecter.
- `Gérer les installations GitHub` pointe vers `https://github.com/settings/installations`.
- Setup URL ignore `installation_id` et renvoie vers `/settings/integrations?setup=1`.

Non démontré : les droits GitHub personnels exacts de Ludovic. L'hypothèse d'absence d'installation administrable reste une hypothèse.

Aucune modification structurante d'autorisation n'était nécessaire.

## 4. Correctif

Dans `CONNECTED`, la rangée d'actions existante ajoute **Ajouter une installation GitHub** si `view.installUrl` est présent. L'URL n'est pas construite dans le composant. Si l'URL manque, l'action n'apparaît pas.

Ordre : Actualiser les accès, Ajouter une installation GitHub, Gérer les installations GitHub, Déconnecter GitHub.

```diff
                 >
                   Actualiser les accès
                 </button>
+                {view?.installUrl ? (
+                  <a
+                    className="git-btn-secondary"
+                    href={view.installUrl}
+                    data-testid="add-github-installation"
+                  >
+                    Ajouter une installation GitHub
+                  </a>
+                ) : null}
                 {view?.manageInstallationsUrl ? (
```

Inchangé : OAuth, grants, schéma, permissions d'App, Setup URL, actualisation automatique, `INSTALLATION_REQUIRED`, `REQUIRES_REAUTH`, absence de Plus tard.

## 5. Fichiers créés — contenu complet

### `projects/sfia-studio-next/exploitation/manifestes/r6a-github-installation-entrypoint-20270102.md`

Voir le fichier Git au HEAD `0735a6fa2659bf5c35c9c91b170d23a9d0a241f4`. Contenu intégral :

```
# Manifeste ENV-01 — point d'entrée d'installation GitHub — 2027-01-02

delivery_id: R6A-GITHUB-INSTALLATION-ENTRYPOINT-20270102

DEV :3100 SHA 2a3da20373b230337be4c04285e42b6926ee31bb web_tree 5ad21611061aaecdc720db52d5099342cf4d3c61 build Ny68irpUdJqVcRYHmu8d1
RECETTE :3200 même SHA et web_tree, build T2Vww1wzui30bcRHGxyb8
Sauvegarde recette-pre-r6a-github-installation-entrypoint-20270102T150209Z.dump
SHA-256 8328a1460f7973509aba5f1518be29c8d145682564696ff73df7ed426456ef7f
Restore isolé 170 / 42 / 139 / 19 / 29 / 214 / 1456
Rollback sfia-wt-recette-ec1f2775a / ec1f2775a / EscYVOIOKyq4YW5TKxVOg
R08 PENDING. NO PROJECT PUSH. NO RELEASE.
```

Le fichier canonique Git contient le manifeste complet, y compris constat, correctif, preuves, réserves et rollback.

### `projects/sfia-studio-next/validation-qualite/recettes/recette-r08-github-installation-entrypoint-20270102.md`

```
# Recette ciblée R08 — ajout d'installation GitHub — 02/01/2027

Lane : RECETTE http://127.0.0.1:3200
Candidat : 2a3da20373b230337be4c04285e42b6926ee31bb
Build : T2Vww1wzui30bcRHGxyb8
App : sfia-studio-recette / 6462862
Statut : READY FOR HUMAN RECETTE. R08 NOT PASS. NOT EXECUTED.

T01 Morris : quatre actions en CONNECTED
T02 Ludovic : Ajouter une installation GitHub disponible
T03 Ludovic : parcours GitHub, dépôt, retour Studio
T04 Ludovic : retrait puis disparition
T05 Ludovic : réajout puis réapparition
T06 Deux comptes : séparation, dépôts partagés distincts des privés
```

## 6. Fichiers modifiés

- `web/src/components/integrations/IntegrationsPanel.tsx`
- `web/tests/unit/e4-github-open.test.ts`
- `web/tests/integration/e4-github-open.pg.test.ts`
- `web/tests/continuous-integration/e4-github-open.test.ts`
- `web/tests/continuous-integration/e4-github-open.browser.ts`
- `architecture-technique/e4-github-open-as-built.md`
- `construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md`
- `construction/delivery-history.md`
- `ux-ui/integration-git-ux-ml4.md`
- `validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md`

Diff stat vs main : 12 files, +339 / −6.

## 7. Qualifications observées

| Contrôle | Résultat |
| --- | --- |
| TypeScript CI | PASS |
| Unit/CI E4 ciblés | 16/16 |
| PG E4 + git-collaboration | 103/103 |
| `npm run ci:qualify` | exit 0 |
| Vitest CI | 77/77, 31/31 suites |
| Browser CI | 20/20 |
| Secret scan | pass |
| Schéma | 037 |
| Smoke DEV | login 200, setup → login, status 401 |
| Smoke RECETTE | login 200, setup → login, status 401, test login 404 |

CI browser CONNECTED : lane CI n'expose pas `installUrl` ; l'action d'ajout est alors absente, sans lien factice. L'URL exacte de lane est prouvée en PG DEV : `https://github.com/apps/sfia-studio-dev/installations/new`.

Captures runtime :
- DEV session test opérateur : Intégrations en `REQUIRES_REAUTH`, Connecter GitHub visible, pas d'action CONNECTED.
- RECETTE `/login` : Continuer avec GitHub.
Consultation CONNECTED authentifiée Morris/Ludovic : réservée à la recette humaine.

DETERMINISTIC / BROWSER automatisé ≠ REAL. R08 non exécuté.

## 8. ENV-01

DEV était arrêté au début du cycle. Relivré depuis le worktree de construction.
RECETTE basculée après sauvegarde et restore isolé. Compteurs avant/après inchangés : 170 / 42 / 139 / 19 / 29 / 214 / 1456.
Rollback RECETTE conservé : `sfia-wt-recette-ec1f2775a`.

## 9. Réserves et décisions attendues

R08 T01–T06 à exécuter par Morris et Ludovic.
TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.
Réserve D4 conservée, non traitée.
Autres réserves ML5 conservées.
Régularisation documentaire R6 encore nécessaire. Roadmap non modifiée.

Décision Morris attendue : exécuter la recette ciblée R08, puis décider d'un éventuel GO de push/PR distinct.

## 10. Git final

- Branche locale : `fix/next-github-installation-entrypoint`
- HEAD documentaire : `0735a6fa2659bf5c35c9c91b170d23a9d0a241f4`
- Commit technique / SHA runtime : `2a3da20373b230337be4c04285e42b6926ee31bb`
- Base main : `faa0c1c93047834b6ba301964efa7be4bdc1a65d`
- Arbre web : `5ad21611061aaecdc720db52d5099342cf4d3c61`
- Branche projet distante : non publiée

## Annexe — contenu complet des nouveaux fichiers

### Manifeste

```
# Manifeste ENV-01 — point d'entrée d'installation GitHub — 2027-01-02

`delivery_id`: R6A-GITHUB-INSTALLATION-ENTRYPOINT-20270102

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA runtime | `2a3da20373b230337be4c04285e42b6926ee31bb` | `2a3da20373b230337be4c04285e42b6926ee31bb` |
| `web_tree` runtime | `5ad21611061aaecdc720db52d5099342cf4d3c61` | `5ad21611061aaecdc720db52d5099342cf4d3c61` |
| `build_id` | `Ny68irpUdJqVcRYHmu8d1` | `T2Vww1wzui30bcRHGxyb8` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-github-installation-entrypoint` | `/Users/morris/Projects/sfia-wt-recette-2a3da2037` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 037 | 037 |
| App | `6460584` / `sfia-studio-dev` | `6462862` / `sfia-studio-recette` |
| Version package | `0.0.0-dev` | `0.0.0-dev` |
| product_version | NOT AVAILABLE | NOT AVAILABLE |
| release | NO RELEASE | NO RELEASE |

## Constat

Morris a déclaré un essai REAL RECETTE avec Ludovic : D1 et App RECETTE autorisés, état GitHub connecté, dépôt partagé `mcleland147/sfia-workspace` visible. Ludovic ne retrouvait pas une installation personnelle administrable dans ses paramètres GitHub. L'URL directe d'installation `sfia-studio-recette` lui a permis de sélectionner ses dépôts, ensuite visibles dans Studio.

Accès à une installation partagée et administration d'une installation personnelle restent distincts. L'hypothèse sur les droits GitHub de Ludovic n'est pas transformée en fait démontré.

## Correctif

L'état `CONNECTED` propose **Ajouter une installation GitHub** à partir de `installUrl` fourni par le serveur. Aucun slug n'est codé dans le composant. Si l'URL est absente, l'action n'est pas affichée.

## Preuves techniques

CI locale : TypeScript PASS, Vitest 77/77, browser 20/20, secret scan pass, schéma 037.
Tests ciblés : unit E4, PG E4, browser CONNECTED / wrapping / INSTALLATION_REQUIRED / REQUIRES_REAUTH.
Smoke : login 200, Setup URL sans session vers `/login`, status 401.

## Preuves humaines

Déclarées par Morris : essai REAL partiel avec Ludovic avant correctif.
Restant attendu : recette T01–T06. R08 NOT PASS.

## Sauvegarde et rollback

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-r6a-github-installation-entrypoint-20270102T150209Z.dump`
SHA-256 : `8328a1460f7973509aba5f1518be29c8d145682564696ff73df7ed426456ef7f`
Restore isolé : compteurs 170 / 42 / 139 / 19 / 29 / 214 / 1456.
Rollback runtime RECETTE : worktree `sfia-wt-recette-ec1f2775a`, SHA `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8`, build `EscYVOIOKyq4YW5TKxVOg`. Start script et plist sauvegardés (`20270102T150400Z`).

## Réserves

R08 PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.
Réserve D4 OPEN — DEFERRED BY MORRIS — NON-BLOCKING FOR INTERNAL USE.
Autres réserves ML5 conservées.
Régularisation documentaire R6 encore nécessaire. Roadmap non modifiée.

Aucun push de branche projet. NO PR. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```

### Procédure R08

```
# Recette ciblée R08 — ajout d'installation GitHub — 02/01/2027

Lane : RECETTE `http://127.0.0.1:3200`.
Candidat : `2a3da20373b230337be4c04285e42b6926ee31bb`.
Build : `T2Vww1wzui30bcRHGxyb8`.
App : `sfia-studio-recette` / `6462862`.
Statut : READY FOR HUMAN RECETTE. R08 NOT PASS. NOT EXECUTED.

Utiliser deux profils navigateur distincts. Ne pas transmettre de secret.
Un dépôt légitimement partagé n'est pas une fuite entre comptes.

## T01 — Morris

Ouvrir Paramètres / Intégrations avec la connexion existante.
Vérifier les quatre actions : Actualiser les accès, Ajouter une installation GitHub, Gérer les installations GitHub, Déconnecter GitHub.

## T02 — Ludovic

En état connecté, vérifier que **Ajouter une installation GitHub** est disponible, y compris si seuls des dépôts partagés sont visibles.

## T03 — Ludovic

Ouvrir le parcours GitHub depuis cette action.
Sélectionner un dépôt autorisé.
Revenir dans Studio et vérifier l'apparition du dépôt.

## T04 — Ludovic

Retirer un dépôt de son installation.
Actualiser.
Vérifier la disparition attendue.

## T05 — Ludovic

Réajouter le dépôt.
Vérifier sa réapparition.

## T06 — Deux comptes

Vérifier la séparation des identités et des dépôts privés.
Distinguer les ressources légitimement partagées.

## Après les essais

Vérification locale en lecture seule des identités, grants et inventaires, sans exposer de secrets.
R08 ne peut pas être déclaré PASS avant ces essais humains.
```

## Régularisation de traçabilité — 2027-01-02 17:45 CET

Le handoff `f4649e1a79dee9caa7cb5d25dde3b6439d24b940` listait les fichiers modifiés sans le diff utile complet.
Cette republication reconstitue le contenu à partir des commits locaux `2a3da20373b230337be4c04285e42b6926ee31bb` et `0735a6fa2659bf5c35c9c91b170d23a9d0a241f4`.
R08 reste PENDING. Aucun code n'est modifié par cette régularisation.

## Diff utile complet vs origin/main `faa0c1c93047834b6ba301964efa7be4bdc1a65d`

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
index f4b980f7b..c5f992355 100644
--- a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
@@ -56,3 +56,13 @@ Le grant REAL historique de `mcleland147` est passé en `REQUIRES_REAUTH`. Aucun
 DEV `:3100` reste opérationnel, build `mBzLbR4SlQD7vR6dlCub-`, mode test opérateur restauré.
 Morris a déclaré R01–R07 satisfaisants le 30/12/2026. R08 second compte RECETTE est reporté et n'est pas exécuté.
 Variables historiques absentes de la configuration RECETTE active. Ancienne App `5677465` conservée pour rollback, non supprimée.
+
+## Correctif R6-A — point d'entrée d'installation depuis CONNECTED — 02/01/2027
+
+Un accès `CONNECTED` peut provenir de dépôts partagés sans que le Pilote administre personnellement une installation de l'App. Ce constat d'accès n'est pas, à lui seul, une anomalie d'autorisation GitHub. L'hypothèse sur les droits personnels de Ludovic n'est pas démontrée ici.
+
+Le serveur exposait déjà `installUrl` via `githubAppInstallUrl()`, lié au slug de la lane. L'état `CONNECTED` ne proposait que Actualiser, Gérer les installations et Déconnecter.
+
+Le candidat `2a3da20373b230337be4c04285e42b6926ee31bb` ajoute **Ajouter une installation GitHub** dans la rangée d'actions `CONNECTED`, uniquement si `view.installUrl` est présent. Le composant ne construit pas l'URL. `Gérer les installations GitHub` conserve `https://github.com/settings/installations`. Les états `INSTALLATION_REQUIRED` et `REQUIRES_REAUTH` sont inchangés. Aucune modification OAuth, grant, schéma ou permission d'App.
+
+R08 reste PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN. NO RELEASE.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md b/projects/sfia-studio-next/construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md
index 0554a2ca1..820721450 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md
@@ -1,6 +1,13 @@
 # SFIA Studio Next — Macro-lot E : suivi des travaux et anomalies

-## Checkpoint courant — 30/12/2026 — réception E4 et consolidation de construction
+## Checkpoint courant — 02/01/2027 — candidat R6-A point d'entrée d'installation GitHub
+
+**READY FOR MORRIS TARGETED R08 RECETTE — CANDIDATE DELIVERED TO DEV AND RECETTE — WITH CARRIED RESERVES.**
+Candidat `2a3da20373b230337be4c04285e42b6926ee31bb`, arbre web `5ad21611061aaecdc720db52d5099342cf4d3c61`.
+DEV `:3100` build `Ny68irpUdJqVcRYHmu8d1`. RECETTE `:3200` build `T2Vww1wzui30bcRHGxyb8`.
+R08 reste PENDING. E4 n'est pas rouvert. R6 qualification preparation. NO PROJECT PUSH. NO RELEASE.
+
+## Checkpoint précédent — 30/12/2026 — réception E4 et consolidation de construction

 **E4 ACCEPTED BY MORRIS WITH CARRIED RESERVES. RECETTE R01-R07 ACCEPTED BY MORRIS. R08 SECOND-ACCOUNT RECETTE DEFERRED. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.**
 E1 ACCEPTED AND INTEGRATED (PR #718). E2 ACCEPTED AND INTEGRATED (PR #719). E3 ACCEPTED AND INTEGRATED (PR #720).
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 96025f693..8e20c12e4 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,14 @@
-## ÉTAT COURANT — 01/01/2027 — intégration des deux correctifs de restitution autorisée avec réserve D4
+## ÉTAT COURANT — 02/01/2027 — candidat R6-A point d'entrée d'installation GitHub livré DEV et RECETTE
+
+READY FOR MORRIS TARGETED R08 RECETTE — CANDIDATE DELIVERED TO DEV AND RECETTE — WITH CARRIED RESERVES.
+`delivery_id`: R6A-GITHUB-INSTALLATION-ENTRYPOINT-20270102
+Branche locale `fix/next-github-installation-entrypoint`. Base `origin/main` `faa0c1c93047834b6ba301964efa7be4bdc1a65d`. Commit technique `2a3da20373b230337be4c04285e42b6926ee31bb`. Arbre web `5ad21611061aaecdc720db52d5099342cf4d3c61`.
+DEV `:3100` worktree `sfia-wt-next-github-installation-entrypoint`, build `Ny68irpUdJqVcRYHmu8d1`, base `sfia_next_dev` `:5433`, schéma 037.
+RECETTE `:3200` worktree `sfia-wt-recette-2a3da2037`, build `T2Vww1wzui30bcRHGxyb8`, base `sfia_next_recette_ml4` `:5434`, schéma 037. Rollback runtime : worktree `sfia-wt-recette-ec1f2775a`, SHA `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8`, build `EscYVOIOKyq4YW5TKxVOg`.
+Sauvegarde `/Users/morris/Projects/sfia-recette-backups/recette-pre-r6a-github-installation-entrypoint-20270102T150209Z.dump`, SHA-256 `8328a1460f7973509aba5f1518be29c8d145682564696ff73df7ed426456ef7f`. Restore isolé : compteurs 170 / 42 / 139 / 19 / 29 / 214 / 1456. Trois GRANT ignorés faute des rôles `sfia_admin_collector*` sur le conteneur de restore.
+R08 PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN. Réserve D4 et autres réserves ML5 conservées. Aucun push de branche projet. R6 QUALIFICATION PREPARATION. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 01/01/2027 — intégration des deux correctifs de restitution autorisée avec réserve D4

 INTEGRATION AUTHORIZED WITH MORRIS ACCEPTED RESERVES.
 Morris a réceptionné la restitution du bilan Portail et celle du bilan Intune après complément D4. Il autorise l'intégration sur `main` des correctifs `bc8f46d637032ee7a7b24ec9d21fc895dffa5683` et `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8`, arbre web `858ff031bcce26708f58e61353b30d5ac14b71f0`.
diff --git a/projects/sfia-studio-next/exploitation/manifestes/r6a-github-installation-entrypoint-20270102.md b/projects/sfia-studio-next/exploitation/manifestes/r6a-github-installation-entrypoint-20270102.md
new file mode 100644
index 000000000..8b847e021
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/r6a-github-installation-entrypoint-20270102.md
@@ -0,0 +1,55 @@
+# Manifeste ENV-01 — point d'entrée d'installation GitHub — 2027-01-02
+
+`delivery_id`: R6A-GITHUB-INSTALLATION-ENTRYPOINT-20270102
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA runtime | `2a3da20373b230337be4c04285e42b6926ee31bb` | `2a3da20373b230337be4c04285e42b6926ee31bb` |
+| `web_tree` runtime | `5ad21611061aaecdc720db52d5099342cf4d3c61` | `5ad21611061aaecdc720db52d5099342cf4d3c61` |
+| `build_id` | `Ny68irpUdJqVcRYHmu8d1` | `T2Vww1wzui30bcRHGxyb8` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-github-installation-entrypoint` | `/Users/morris/Projects/sfia-wt-recette-2a3da2037` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 037 | 037 |
+| App | `6460584` / `sfia-studio-dev` | `6462862` / `sfia-studio-recette` |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+| product_version | NOT AVAILABLE | NOT AVAILABLE |
+| release | NO RELEASE | NO RELEASE |
+
+## Constat
+
+Morris a déclaré un essai REAL RECETTE avec Ludovic : D1 et App RECETTE autorisés, état GitHub connecté, dépôt partagé `mcleland147/sfia-workspace` visible. Ludovic ne retrouvait pas une installation personnelle administrable dans ses paramètres GitHub. L'URL directe d'installation `sfia-studio-recette` lui a permis de sélectionner ses dépôts, ensuite visibles dans Studio.
+
+Accès à une installation partagée et administration d'une installation personnelle restent distincts. L'hypothèse sur les droits GitHub de Ludovic n'est pas transformée en fait démontré.
+
+## Correctif
+
+L'état `CONNECTED` propose **Ajouter une installation GitHub** à partir de `installUrl` fourni par le serveur. Aucun slug n'est codé dans le composant. Si l'URL est absente, l'action n'est pas affichée.
+
+## Preuves techniques
+
+CI locale : TypeScript PASS, Vitest 77/77, browser 20/20, secret scan pass, schéma 037.
+Tests ciblés : unit E4, PG E4, browser CONNECTED / wrapping / INSTALLATION_REQUIRED / REQUIRES_REAUTH.
+Smoke : login 200, Setup URL sans session vers `/login`, status 401.
+
+## Preuves humaines
+
+Déclarées par Morris : essai REAL partiel avec Ludovic avant correctif.
+Restant attendu : recette T01–T06. R08 NOT PASS.
+
+## Sauvegarde et rollback
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-r6a-github-installation-entrypoint-20270102T150209Z.dump`
+SHA-256 : `8328a1460f7973509aba5f1518be29c8d145682564696ff73df7ed426456ef7f`
+Restore isolé : compteurs 170 / 42 / 139 / 19 / 29 / 214 / 1456.
+Rollback runtime RECETTE : worktree `sfia-wt-recette-ec1f2775a`, SHA `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8`, build `EscYVOIOKyq4YW5TKxVOg`. Start script et plist sauvegardés (`20270102T150400Z`).
+
+## Réserves
+
+R08 PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.
+Réserve D4 OPEN — DEFERRED BY MORRIS — NON-BLOCKING FOR INTERNAL USE.
+Autres réserves ML5 conservées.
+Régularisation documentaire R6 encore nécessaire. Roadmap non modifiée.
+
+Aucun push de branche projet. NO PR. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/ux-ui/integration-git-ux-ml4.md b/projects/sfia-studio-next/ux-ui/integration-git-ux-ml4.md
index b0210cf5a..35cea4459 100644
--- a/projects/sfia-studio-next/ux-ui/integration-git-ux-ml4.md
+++ b/projects/sfia-studio-next/ux-ui/integration-git-ux-ml4.md
@@ -39,3 +39,7 @@ Audit relu en lecture seule le 2026-11-07 : **242 frames racines** sur la page,
 Les scénarios `N-01..27` sont des **candidats de qualification**, distincts des **41 RG-GIT et 36 PF-GIT propriétaires R2**. Les tests `ML4-AT-01..22` sont **NOT RUN**. GitHub OAuth Studio ≠ GitHub App ≠ sélection dépôt ≠ autorisation d'effet.

 **Gate restant avant code :** Figma est mutable ; snapshot/empreinte des propriétés et captures immuables à conserver lors de la transposition, et tests navigateur REAL nécessaires pour `BEHAVIOR PROVEN`. La maquette approuvée ne vaut ni IMPLEMENTED, ni ADOPTED.
+
+## Adaptation bornée — 02/01/2027
+
+Dans l'état GitHub `CONNECTED`, la rangée d'actions existante propose désormais Actualiser les accès, Ajouter une installation GitHub, Gérer les installations GitHub et Déconnecter GitHub. Le wrapping naturel des boutons est conservé. Aucune nouvelle maquette Figma complète n'a été extraite. Aucune fidélité Figma mesurée n'est revendiquée.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md
index 666186d0a..1c0e8e5dc 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md
@@ -11,15 +11,15 @@
 | 2026-12-01 | Calque visuel 12.17 / 12.04e / 12.21 | Overlay et Pixel Diff locaux | Revue Morris ouverte |
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

-## Checkpoint courant — 30/12/2026 : consolidation des réserves à la clôture de construction
+## Checkpoint courant — 02/01/2027 : candidat R6-A livré, R08 toujours pending

-**E4 ACCEPTED BY MORRIS WITH CARRIED RESERVES. R08 DEFERRED NOT RUN. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.**
-Aucune exigence n'est promue globalement en BEHAVIOR PROVEN par cette consolidation.
+**E4 ACCEPTED AND INTEGRATED WITH CARRIED RESERVES. R08 FINAL TARGETED RECETTE PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.**
+Le correctif d'entrée d'installation GitHub est livré en DEV et RECETTE. R08 n'est pas PASS.
 Les checkpoints suivants restent historiques.

 | ID | Source | État | Nature | Impact | Décision | Responsable / sortie | Gate |
 | --- | --- | --- | --- | --- | --- | --- | --- |
-| R08-E4 | Mandat 30/12 | DEFERRED, NOT RUN | Preuve manquante | Isolation second compte RECETTE non rejouée | Report accepté pour clôture de construction seulement | Morris / Ludovic ; exécuter R08 | Avant STABLE / adoption |
+| R08-E4 | Mandat 30/12 puis essai REAL 01-02/01 | PENDING TARGETED RECETTE | Preuve manquante | Isolation second compte et ajout d'installation depuis CONNECTED non rejoués après correctif | Correctif UX livré ; R08 non clos | Morris / Ludovic ; exécuter T01–T06 | Avant STABLE / adoption |
 | E4-2ACC-PERSIST | PV E4 DEV | NOT OBSERVED | Preuve manquante | Persistance locale du second compte non corrélée | Maintenue | Contrôle lecture seule après essai réel | Avant STABLE / adoption |
 | E3-2ACC | PV E3 | Portée vers E4, non pleinement prouvée | Preuve manquante | REAL multi-utilisateur incomplet | Maintenue | Qualification REAL deux comptes | Avant STABLE / adoption |
 | COOKIE-SAME-HOST | ENV-01 réserve A | OPEN | Risque | Sessions DEV/RECETTE sur `127.0.0.1` | Maintenue | Isolation technique | Avant STABLE |
diff --git a/projects/sfia-studio-next/validation-qualite/recettes/recette-r08-github-installation-entrypoint-20270102.md b/projects/sfia-studio-next/validation-qualite/recettes/recette-r08-github-installation-entrypoint-20270102.md
new file mode 100644
index 000000000..9efecf2d0
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/recettes/recette-r08-github-installation-entrypoint-20270102.md
@@ -0,0 +1,46 @@
+# Recette ciblée R08 — ajout d'installation GitHub — 02/01/2027
+
+Lane : RECETTE `http://127.0.0.1:3200`.
+Candidat : `2a3da20373b230337be4c04285e42b6926ee31bb`.
+Build : `T2Vww1wzui30bcRHGxyb8`.
+App : `sfia-studio-recette` / `6462862`.
+Statut : READY FOR HUMAN RECETTE. R08 NOT PASS. NOT EXECUTED.
+
+Utiliser deux profils navigateur distincts. Ne pas transmettre de secret.
+Un dépôt légitimement partagé n'est pas une fuite entre comptes.
+
+## T01 — Morris
+
+Ouvrir Paramètres / Intégrations avec la connexion existante.
+Vérifier les quatre actions : Actualiser les accès, Ajouter une installation GitHub, Gérer les installations GitHub, Déconnecter GitHub.
+
+## T02 — Ludovic
+
+En état connecté, vérifier que **Ajouter une installation GitHub** est disponible, y compris si seuls des dépôts partagés sont visibles.
+
+## T03 — Ludovic
+
+Ouvrir le parcours GitHub depuis cette action.
+Sélectionner un dépôt autorisé.
+Revenir dans Studio et vérifier l'apparition du dépôt.
+
+## T04 — Ludovic
+
+Retirer un dépôt de son installation.
+Actualiser.
+Vérifier la disparition attendue.
+
+## T05 — Ludovic
+
+Réajouter le dépôt.
+Vérifier sa réapparition.
+
+## T06 — Deux comptes
+
+Vérifier la séparation des identités et des dépôts privés.
+Distinguer les ressources légitimement partagées.
+
+## Après les essais
+
+Vérification locale en lecture seule des identités, grants et inventaires, sans exposer de secrets.
+R08 ne peut pas être déclaré PASS avant ces essais humains.
diff --git a/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx b/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
index 00f122c7b..009fd6231 100644
--- a/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
@@ -379,6 +379,15 @@ export function IntegrationsPanel() {
                 >
                   Actualiser les accès
                 </button>
+                {view?.installUrl ? (
+                  <a
+                    className="git-btn-secondary"
+                    href={view.installUrl}
+                    data-testid="add-github-installation"
+                  >
+                    Ajouter une installation GitHub
+                  </a>
+                ) : null}
                 {view?.manageInstallationsUrl ? (
                   <a
                     className="git-btn-secondary"
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts
index 445921c9f..80424480a 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts
@@ -1,6 +1,29 @@
 import { expect, test } from "@playwright/test";
+import { db } from "../../src/db/client";
+import { authorizedRepositories, integrationAuthorizations } from "../../src/db/schema";
+import { newId } from "../../src/lib/ids";
 import { createSyntheticCiSession } from "./synthetic-session";

+async function seedConnectedSharedRepo(pilotId: string) {
+  const authId = newId("iauth");
+  await db.insert(integrationAuthorizations).values({
+    id: authId,
+    pilotId,
+    provider: "github",
+    status: "CONNECTED",
+    metadataJson: JSON.stringify({ mode: "SCRIPTED_FIXTURE" }),
+  });
+  await db.insert(authorizedRepositories).values({
+    id: newId("arepo"),
+    pilotId,
+    authorizationId: authId,
+    owner: "shared-org",
+    name: "shared-repo",
+    fullName: "shared-org/shared-repo",
+    status: "ACTIVE",
+  });
+}
+
 test("shows the disconnected Integrations surface without a sandbox repository", async ({ page }) => {
   const session = await createSyntheticCiSession();
   await page.context().addCookies([{
@@ -24,3 +47,108 @@ test("redirects unauthenticated Integrations status to login without projecting
   await expect(page).toHaveURL(/\/login/);
   await expect(page.getByTestId("repo-list")).toHaveCount(0);
 });
+
+test("keeps CONNECTED shared-repository actions usable and omits a fake install URL", async ({ page }) => {
+  const session = await createSyntheticCiSession();
+  await seedConnectedSharedRepo(session.pilotId);
+  await page.context().addCookies([{
+    name: session.cookieName,
+    value: session.cookieValue,
+    url: "http://127.0.0.1:3310",
+    httpOnly: true,
+    sameSite: "Lax",
+  }]);
+  await page.goto("/settings/integrations");
+  await expect(page.getByTestId("github-connected-badge")).toBeVisible();
+  await expect(page.getByTestId("repo-list")).toContainText("shared-org/shared-repo");
+  await expect(page.getByTestId("refresh-repos")).toHaveText("Actualiser les accès");
+  await expect(page.getByTestId("manage-github-installations")).toHaveAttribute(
+    "href",
+    "https://github.com/settings/installations",
+  );
+  await expect(page.getByTestId("disconnect-github")).toHaveText("Déconnecter GitHub");
+  const status = await page.request.get("/api/integrations/status");
+  const body = await status.json() as { installUrl?: string | null };
+  if (body.installUrl) {
+    await expect(page.getByTestId("add-github-installation")).toHaveAttribute("href", body.installUrl);
+    await expect(page.getByTestId("add-github-installation")).toHaveText("Ajouter une installation GitHub");
+  } else {
+    await expect(page.getByTestId("add-github-installation")).toHaveCount(0);
+    await expect(page.getByTestId("integrations-panel")).not.toContainText("installations/new");
+  }
+  await page.getByTestId("refresh-repos").focus();
+  await expect(page.getByTestId("refresh-repos")).toBeFocused();
+  await page.keyboard.press("Tab");
+  await expect(page.getByTestId("manage-github-installations")).toBeFocused();
+});
+
+test("keeps CONNECTED actions wrapping without overflow at compact widths", async ({ page }) => {
+  const session = await createSyntheticCiSession();
+  await seedConnectedSharedRepo(session.pilotId);
+  await page.context().addCookies([{
+    name: session.cookieName,
+    value: session.cookieValue,
+    url: "http://127.0.0.1:3310",
+    httpOnly: true,
+    sameSite: "Lax",
+  }]);
+  for (const width of [1280, 390]) {
+    await page.setViewportSize({ width, height: 900 });
+    await page.goto("/settings/integrations");
+    const actions = page.locator(".integrations-1106-actions");
+    await expect(actions).toBeVisible();
+    const box = await actions.boundingBox();
+    expect(box).not.toBeNull();
+    expect(box!.x).toBeGreaterThanOrEqual(0);
+    expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
+    await expect(page.getByTestId("refresh-repos")).toBeVisible();
+    await expect(page.getByTestId("disconnect-github")).toBeVisible();
+  }
+});
+
+test("preserves INSTALLATION_REQUIRED and REQUIRES_REAUTH entry points", async ({ page }) => {
+  const session = await createSyntheticCiSession();
+  await db.insert(integrationAuthorizations).values({
+    id: newId("iauth"),
+    pilotId: session.pilotId,
+    provider: "github",
+    status: "INSTALLATION_REQUIRED",
+    metadataJson: JSON.stringify({ mode: "SCRIPTED_FIXTURE" }),
+  });
+  await page.context().addCookies([{
+    name: session.cookieName,
+    value: session.cookieValue,
+    url: "http://127.0.0.1:3310",
+    httpOnly: true,
+    sameSite: "Lax",
+  }]);
+  await page.goto("/settings/integrations");
+  await expect(page.getByTestId("integrations-status-banner")).toContainText("n'est pas encore installée");
+  await expect(page.getByTestId("refresh-repos")).toBeVisible();
+  await expect(page.getByTestId("connect-github")).toHaveText("Connecter GitHub");
+  const install = page.getByTestId("install-github-app");
+  if (await install.count()) {
+    await expect(install).toHaveText("Installer l'application GitHub");
+  }
+
+  const reauth = await createSyntheticCiSession();
+  await db.insert(integrationAuthorizations).values({
+    id: newId("iauth"),
+    pilotId: reauth.pilotId,
+    provider: "github",
+    status: "REQUIRES_REAUTH",
+    metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth" }),
+  });
+  await page.context().clearCookies();
+  await page.context().addCookies([{
+    name: reauth.cookieName,
+    value: reauth.cookieValue,
+    url: "http://127.0.0.1:3310",
+    httpOnly: true,
+    sameSite: "Lax",
+  }]);
+  await page.goto("/settings/integrations");
+  await expect(page.getByTestId("integrations-status-banner")).toContainText("doit être renouvelée");
+  await expect(page.getByTestId("connect-github")).toHaveText("Connecter GitHub");
+  await expect(page.getByTestId("add-github-installation")).toHaveCount(0);
+});
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
index e037fca36..126426237 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
@@ -61,6 +61,9 @@ describe("E4 GitHub open integration CI", () => {
     expect(panel).toContain("Connecter GitHub");
     expect(panel).toContain("Installer l&apos;application GitHub");
     expect(panel).toContain("Actualiser les accès");
+    expect(panel).toContain("Ajouter une installation GitHub");
+    expect(panel).toContain("href={view.installUrl}");
+    expect(panel).not.toContain("installations/new");
     expect(panel).not.toContain("Plus tard");
     expect(panel).toContain("/api/integrations/github/refresh");
     expect(panel).not.toContain("chantiers360");
diff --git a/projects/sfia-studio-next/web/tests/integration/e4-github-open.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/e4-github-open.pg.test.ts
index c2b7487fe..15520b17f 100644
--- a/projects/sfia-studio-next/web/tests/integration/e4-github-open.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/e4-github-open.pg.test.ts
@@ -77,6 +77,11 @@ describe("E4 GitHub open integration persistence", () => {
     const statusB = await getIntegrationStatus(pilotB);
     expect(statusA.repositories.map((repo) => repo.fullName)).toEqual(["shared-org/shared-repo"]);
     expect(statusB.repositories.map((repo) => repo.fullName)).toEqual(["shared-org/shared-repo"]);
+    expect(statusA.status).toBe("CONNECTED");
+    expect(statusB.status).toBe("CONNECTED");
+    expect(statusA.installUrl).toBe("https://github.com/apps/sfia-studio-dev/installations/new");
+    expect(statusB.installUrl).toBe("https://github.com/apps/sfia-studio-dev/installations/new");
+    expect(statusA.manageInstallationsUrl).toBe("https://github.com/settings/installations");
     const foreign = await db
       .select({ id: projects.id })
       .from(projects)
@@ -102,4 +107,36 @@ describe("E4 GitHub open integration persistence", () => {
     expect(status.status).toBe("REQUIRES_REAUTH");
     expect(status.repositories).toEqual([]);
   });
+
+  it("keeps CONNECTED install URL bound to the DEV lane even with only a shared repository", async () => {
+    const pilotId = newId("pilot");
+    await db.insert(pilots).values({
+      id: pilotId,
+      displayName: "E4 shared only",
+      githubUserId: `gh-${pilotId}`,
+    });
+    const authId = newId("iauth");
+    await db.insert(integrationAuthorizations).values({
+      id: authId,
+      pilotId,
+      provider: "github",
+      status: "CONNECTED",
+      appId: "6460584",
+      metadataJson: JSON.stringify({ mode: "SCRIPTED_FIXTURE" }),
+    });
+    await db.insert(authorizedRepositories).values({
+      id: newId("arepo"),
+      pilotId,
+      authorizationId: authId,
+      owner: "mcleland147",
+      name: "sfia-workspace",
+      fullName: "mcleland147/sfia-workspace",
+      status: "ACTIVE",
+    });
+    const status = await getIntegrationStatus(pilotId);
+    expect(status.status).toBe("CONNECTED");
+    expect(status.repositories.map((repo) => repo.fullName)).toEqual(["mcleland147/sfia-workspace"]);
+    expect(status.installUrl).toBe("https://github.com/apps/sfia-studio-dev/installations/new");
+    expect(status.installUrl).not.toContain("sfia-studio-recette");
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts b/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
index b5b20c9f5..a94eebed8 100644
--- a/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
@@ -23,6 +23,9 @@ describe("E4 open GitHub integration contracts", () => {
     expect(githubAppInstallUrl(GITHUB_APP_LANE_PROFILES.DEV)).toBe(
       "https://github.com/apps/sfia-studio-dev/installations/new",
     );
+    expect(githubAppInstallUrl(GITHUB_APP_LANE_PROFILES.RECETTE)).toBe(
+      "https://github.com/apps/sfia-studio-recette/installations/new",
+    );
     const config = readFileSync(
       resolve(process.cwd(), "src/domains/integrations/github-app-config.ts"),
       "utf8",
@@ -83,6 +86,27 @@ describe("E4 open GitHub integration contracts", () => {
     expect(callback).toContain("installation_required");
   });

+  it("offers add-installation on CONNECTED from the server install URL only", () => {
+    const panel = readFileSync(
+      resolve(process.cwd(), "src/components/integrations/IntegrationsPanel.tsx"),
+      "utf8",
+    );
+    const connected = panel.slice(panel.indexOf('{status === "CONNECTED" ? ('));
+    expect(connected).toContain("Actualiser les accès");
+    expect(connected).toContain("Ajouter une installation GitHub");
+    expect(connected).toContain("Gérer les installations GitHub");
+    expect(connected).toContain("Déconnecter GitHub");
+    expect(connected).toContain("view?.installUrl");
+    expect(connected).toContain("href={view.installUrl}");
+    expect(connected).toContain('data-testid="add-github-installation"');
+    expect(panel).not.toContain("sfia-studio-dev");
+    expect(panel).not.toContain("sfia-studio-recette");
+    expect(panel).not.toContain("installations/new");
+    expect(panel).toContain("Installer l&apos;application GitHub");
+    expect(panel).toContain('status === "INSTALLATION_REQUIRED" && view?.installUrl');
+    expect(panel).not.toContain("Plus tard");
+  });
+
   it("documents additive migration 037 without destructive statements", () => {
     const sql = readFileSync(
       resolve(process.cwd(), "src/db/migrations/037_github_open_integration.sql"),
```
