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
