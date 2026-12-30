# Review Pack FULL — E4 activation configuration GitHub App DEV

Date : 2026-12-30 06:55 CET
Cycle : 08 Delivery / implémentation — continuation E4
Profil : Critical
Typologie : INC
Mandat : D3
Review Pack : FULL
Review Handoff : REQUIRED / PUBLISH-IN-CYCLE
Product versioning : NO RELEASE

## Verdict

E4 DEV CONFIGURATION VERIFIED — DEV RUNTIME OPERATIONAL — READY FOR MORRIS CONTROLLED REAL QUALIFICATION — WITH CARRIED RESERVES.

E1 ACCEPTED AND INTEGRATED.
E2 ACCEPTED AND INTEGRATED.
E3 ACCEPTED AND INTEGRATED.
E4 IMPLEMENTED.
E4 MORRIS ACCEPTANCE PENDING.
E4 REAL QUALIFICATION PENDING.
E4 RECETTE TRANSITION NOT AUTHORIZED.
E4 NOT INTEGRATED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

REAL BOUNDARY PROVEN : non.
END-TO-END REAL PROVEN : non.

## 1. Git Truth

- Worktree `/Users/morris/Projects/sfia-wt-next-ml5-e4`
- Branche `fix/next-ml5-consolidation-e4`
- HEAD `bdd1fede228103b3a105509a6a8d3db7001bfc04`
- Arbre web commité `f9a203cd075c2af562db391ef98b01a0da58e091`
- Base `origin/main@88989a8570a6aa8ad09ce8395a64b1e45645be26`
- Handoff d'entrée `5dd6b6deba274b32666732f547cc7f4e8d54d36a` blob `494688fde2eb0d1483557dd52200f0293271af22`
- Modifications locales attendues : docs E4-CONFIG, Setup URL, `.env.local` hors Git
- Aucun fichier staged
- Branche projet non poussée

## 2. Sources consultées

Routing v2.6, template, checklist validation, operating model, rules, SEF, roadmap, naming, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, décisions 16/12 et 06/12, dossier E `@a0f5a7a4` §§8–9, as-built E4, manifeste E4-CONFIG, handoff E4 précédent, code E4 local.

## 3. Configuration non secrète vérifiée

| Contrôle | Résultat |
| --- | --- |
| STUDIO_LANE=DEV | vérifié |
| BETTER_AUTH_URL=:3100 | vérifié |
| GITHUB_APP_ID=6460584 | vérifié |
| GITHUB_APP_CLIENT_ID=Iv23liXYkvr68U7B2mo9 | vérifié |
| Callback `:3100` | vérifié |
| STUDIO_GITHUB_PROVIDER=real | vérifié |
| STUDIO_GITHUB_USER_OAUTH=real | vérifié |
| Client Secret présent | oui, longueur 40, valeur non affichée |
| PEM présent / fichier / lisible | oui |
| PEM openssl | valide |
| PEM header | PRIVATE KEY |
| PEM path historique DEV | non |
| PEM path RECETTE | non |
| App ID / Client ID historiques absents | oui |
| JWT GET `/app` | HTTP 200, id 6460584, slug sfia-studio-dev, owner Sfia-Studio |
| Helpers runtime | oauthConfigured true, readConfigured true, slug sfia-studio-dev |
| Secret ou PEM dans Git | non |
| Setup URL GitHub.com | déclarée Morris, NON OBSERVÉE directement |
| Webhook / OAuth during installation | déclarés, NON OBSERVÉS directement |

Reliquats `.env.local` encore présents : installation `179935689`, owner `mcleland147`, repo `mcleland147/chantiers360`. Le code nominal ne les utilise plus comme gates. `installationPinned=true` uniquement parce que la variable historique est encore renseignée.

PEM local mode `0644`.

## 4. Runtime avant / après

Avant : DEV pid qualify 26625, build `WUbqcK3m3HSi3zj6w5nXp`, login 200. RECETTE pid 34287, build `5cmuWvh7hVo1RDR5yBkbS`, HEAD `aa609affbbec136d94abf130d4f4e9b784259483`, login 200.

Après : DEV pid listener 39659, cwd worktree E4, build `WUbqcK3m3HSi3zj6w5nXp`, log `github=REAL lane=DEV`, login 200. RECETTE inchangée, login 200, schéma sans colonne `app_id`.

DEV schéma 037 (`app_id` présent). Patrimoine portefeuille : 250 projets, 59 préparations.

macOS n'expose pas l'environnement du processus `next-server`. La prise en compte runtime est établie par cwd, `.env.local`, helpers de config, log REAL/DEV, et redirect OAuth vers le Client ID `Iv23liXYkvr68U7B2mo9`.

## 5. Preuves DEV

- Intégrations : `REQUIRES_REAUTH`, pas de faux CONNECTED
- `Connecter GitHub` : redirect GitHub OAuth, client_id nouveau, PKCE S256, callback DEV, state présent. Autorisation GitHub non terminée par Cursor.
- Setup URL avec session : retour `/settings/integrations?setup=1`, `installation_id` ignoré
- Setup URL sans session : redirect login
- D1/E3 : session DEV test observée ; login GitHub D1 REAL non rejoué dans ce cycle
- Captures : `.tmp-sfia-review/e4-captures/e4-dev-activation-setup-return.png`

## 6. RECETTE

Port 3200, build `5cmuWvh7hVo1RDR5yBkbS`, construction `aa609affb`, login 200, pas de migration 037, pas de redéploiement.

## 7. Fichiers créés

Aucun nouveau fichier source. Captures et pack locaux hors Git.

## 8. Modifications locales — diffs utiles

### `projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md`

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md b/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
index e966e0ba7..8a407d2bd 100644
--- a/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
+++ b/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
@@ -1,6 +1,7 @@
 # Exemple de configuration DEV E4 — sans secret

 Ne pas committer `.env.local`. Renseigner les secrets uniquement en local.
+Le 30/12/2026, Morris a déclaré le Client Secret et le chemin PEM renseignés dans `.env.local`. Les valeurs ne figurent pas ici.

 ```
 STUDIO_LANE=DEV
@@ -16,4 +17,6 @@ STUDIO_GITHUB_USER_OAUTH=real

 `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` ne sont plus requis sur le chemin nominal.

+Setup URL DEV : `http://127.0.0.1:3100/api/integrations/github/setup`.
+
 RECETTE n'est pas basculée : conserver App ID `5677465` et callback `:3200`.
```

### `projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md`

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
index 6a29a176b..e07c915b3 100644
--- a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
@@ -1,6 +1,6 @@
 # E4 — Intégration GitHub ouverte as-built

-Date : 30/12/2026. Statut : E4 CONSTRUCTION IN PROGRESS — NOT ACCEPTED — NOT INTEGRATED.
+Date : 30/12/2026. Statut : E4 IMPLEMENTED — DEV CONFIGURATION VERIFIED — REAL QUALIFICATION PENDING — NOT ACCEPTED — NOT INTEGRATED.
 Schéma 037. NO RELEASE.

 ## Architecture
@@ -19,7 +19,11 @@ Les lectures et mutations produit utilisent le jeton utilisateur du Pilote. Un r
 `Connecter GitHub` démarre l'OAuth D9 avec state à usage unique, liaison session/Pilote et PKCE.
 Le callback ignore tout `installation_id` navigateur.
 S'il n'existe aucune installation accessible, le statut est `INSTALLATION_REQUIRED`, jamais `CONNECTED`.
-La Setup URL GitHub, si Morris la renseigne plus tard, aboutit à `/api/integrations/github/setup`, distincte du callback OAuth, et ne constitue pas une preuve d'autorité.
+La Setup URL DEV est `http://127.0.0.1:3100/api/integrations/github/setup`. Elle est distincte du callback OAuth. Elle ignore `installation_id` et ne constitue pas une preuve d'autorité. Sans session, elle renvoie vers `/login`.
+
+## Activation DEV — 30/12/2026
+
+Morris a déclaré le Client Secret et le chemin PEM renseignés. Contrôles locaux : secret présent, PEM lisible et valide, JWT `/app` = `6460584` / `sfia-studio-dev` / `Sfia-Studio`. DEV redémarré. `Connecter GitHub` ouvre l'OAuth GitHub du Client ID `Iv23liXYkvr68U7B2mo9`. L'ancien grant DEV est `REQUIRES_REAUTH`. Aucune installation REAL exécutée.

 ## Transition

@@ -30,7 +34,9 @@ Les fixtures SCRIPTED restent séparées.

 ## Réserves

-REAL DEV non basculé tant que le Client Secret et le chemin de clé privée de `sfia-studio-dev` ne sont pas renseignés par Morris.
 Installation de la nouvelle App non réalisée.
 Qualification REAL à deux comptes non exécutée.
+Réglages GitHub.com hors identité `/app` : déclarés, NON OBSERVÉS directement.
+Reliquats d'environnement historiques encore présents, non utilisés comme gates nominaux.
+Fichier PEM local en mode `0644`.
 RECETTE non redéployée.
```

### `projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md`

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
index cc0808d43..969df382b 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
@@ -4,25 +4,24 @@ Date : 30/12/2026.
 Lane : DEV.
 Aucune valeur secrète.

-| Champ | Valeur |
-| --- | --- |
-| Organisation propriétaire | Sfia-Studio |
-| Nom / slug | sfia-studio-dev |
-| App ID | 6460584 |
-| Client ID | Iv23liXYkvr68U7B2mo9 |
-| Visibilité | publique |
-| Homepage | https://github.com/Sfia-Studio |
-| Callback OAuth | http://127.0.0.1:3100/api/integrations/github/callback |
-| Setup URL | non renseignée — besoin éventuel : `http://127.0.0.1:3100/api/integrations/github/setup` |
-| Webhook | désactivé |
-| OAuth during installation | désactivé |
-| Installation réalisée | non |
+| Champ | Valeur | Qualification |
+| --- | --- | --- |
+| Organisation propriétaire | Sfia-Studio | JWT `/app` observé |
+| Nom / slug | sfia-studio-dev | JWT `/app` observé |
+| App ID | 6460584 | local + JWT `/app` |
+| Client ID | Iv23liXYkvr68U7B2mo9 | local + démarrage OAuth DEV |
+| Visibilité | publique | déclarée Morris ; champ `public` JWT NON OBSERVÉ |
+| Homepage | https://github.com/Sfia-Studio | déclarée |
+| Callback OAuth | http://127.0.0.1:3100/api/integrations/github/callback | local + redirect OAuth |
+| Setup URL | http://127.0.0.1:3100/api/integrations/github/setup | déclarée Morris ; route Studio vérifiée |
+| Webhook | désactivé | déclaré, NON OBSERVÉ sur GitHub.com |
+| OAuth during installation | désactivé | déclaré, NON OBSERVÉ sur GitHub.com |
+| Installation réalisée | non | REAL NOT RUN |
+| Client Secret | présent en local | valeur non lue dans ce manifeste |
+| Clé privée | présente, lisible, PEM valide | contenu non lu dans ce manifeste |

-Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule.
+Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule. Extension : aucune.

-Prérequis opérateur restants :
-- renseigner `GITHUB_APP_CLIENT_SECRET` de la nouvelle App ;
-- fournir le chemin local de la clé privée de `sfia-studio-dev` dans `GITHUB_APP_PRIVATE_KEY_PATH` ;
-- ne pas réutiliser la clé de l'App historique `5670639`.
+Reliquats locaux encore présents, hors chemin nominal : `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER`, `GITHUB_APP_ALLOWED_REPO` historiques.

-Repli : conserver l'ancienne configuration DEV hors Git jusqu'à qualification REAL. RECETTE inchangée.
+Repli : `.env.local.historical-github-app` et dump `.tmp-sfia-review/sfia_next_dev-before-037.dump`, hors Git. RECETTE inchangée.
```

### `projects/sfia-studio-next/construction/delivery-history.md`

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 30b130cc2..00eefb6a9 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 30/12/2026 — construction E4 intégration GitHub ouverte
+## ÉTAT COURANT — 30/12/2026 — activation configuration GitHub App DEV E4
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 IMPLEMENTED on `fix/next-ml5-consolidation-e4` candidat `bdd1fede228103b3a105509a6a8d3db7001bfc04`. DEV App `sfia-studio-dev` App ID `6460584` configuration locale vérifiée. DEV redémarré. REAL QUALIFICATION PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. RECETTE not switched. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 30/12/2026 — construction E4 intégration GitHub ouverte

 E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 CONSTRUCTION IN PROGRESS on `fix/next-ml5-consolidation-e4`. DEV App `sfia-studio-dev` App ID `6460584`. Schéma 037. RECETTE not switched. REAL DEV credentials pending Morris. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```

### `projects/sfia-studio-next/web/src/app/api/integrations/github/setup/route.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/app/api/integrations/github/setup/route.ts b/projects/sfia-studio-next/web/src/app/api/integrations/github/setup/route.ts
index 5c88a1447..e62f93bb7 100644
--- a/projects/sfia-studio-next/web/src/app/api/integrations/github/setup/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/integrations/github/setup/route.ts
@@ -1,9 +1,9 @@
 import { NextResponse } from "next/server";
 import { requireStudioSession } from "@/domains/identity/session";
-import { studioErrorResponse } from "@/lib/http-errors";

 /**
- * Optional GitHub App Setup URL landing.
+ * GitHub App Setup URL landing for DEV:
+ * http://127.0.0.1:3100/api/integrations/github/setup
  * Distinct from the OAuth callback. A browser installation_id is ignored
  * and never treated as proof of authority.
  */
@@ -14,8 +14,7 @@ export async function GET(req: Request) {
     return NextResponse.redirect(
       new URL("/settings/integrations?setup=1", url.origin),
     );
-  } catch (e) {
-    const mapped = studioErrorResponse(e);
-    return NextResponse.json(mapped.body, { status: mapped.status });
+  } catch {
+    return NextResponse.redirect(new URL("/login", url.origin));
   }
 }
```

### `projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts`

```diff
diff --git a/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts b/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
index a60c7e190..cd50b160f 100644
--- a/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
@@ -74,6 +74,8 @@ describe("E4 open GitHub integration contracts", () => {
       "utf8",
     );
     expect(setup).toContain("installation_id is ignored");
+    expect(setup).toContain("/settings/integrations?setup=1");
+    expect(setup).toContain("/login");
     expect(setup).not.toContain("completeGitHubAuthorization");
     expect(callback).toContain("ignore scripted=1 and installation_id");
     expect(callback).toContain("installation_required");
```

## 9. Matrice REAL — préparée, NOT RUN

Utiliser deux profils navigateur indépendants sur `http://127.0.0.1:3100`. Ne pas installer l'App à la place de Morris. Aucune mutation externe sans GO.

| ID | Action Morris | Attendu | État |
| --- | --- | --- | --- |
| REAL-01 | Login GitHub D1, Intégrations, Connecter GitHub, autoriser puis installer sfia-studio-dev | Parcours honnête, pas de faux CONNECTED | NOT RUN |
| REAL-02 | Sélection compte/org et dépôts dans GitHub, retour Setup URL, actualiser | Inventaire = droits GitHub | NOT RUN |
| REAL-03 | Lire un dépôt autorisé | Lecture OK | NOT RUN |
| REAL-04 | Tenter un dépôt non autorisé | Refus | NOT RUN |
| REAL-05 | Ajouter/retirer un dépôt dans GitHub puis actualiser | Inventaire à jour | NOT RUN |
| REAL-06 | Déconnexion locale puis reconnexion | Déconnexion ≠ désinstallation | NOT RUN |
| REAL-07 | Second compte, autre profil navigateur, même DEV | Session distincte | NOT RUN |
| REAL-08 | Installation indépendante du second compte | Installations distinctes | NOT RUN |
| REAL-09 | Comparer portefeuilles/projets/autorisations | Isolation Studio | NOT RUN |
| REAL-10 | Lecture Git + publication gouvernée si GO | D6/D7 conservés | NOT RUN |

Procédure courte REAL-01/02 :
1. Ouvrir un profil navigateur dédié sur http://127.0.0.1:3100
2. S'authentifier avec GitHub
3. Paramètres / Intégrations
4. Connecter GitHub et autoriser sfia-studio-dev
5. Si demandé, Installer l'application GitHub, choisir compte ou organisation et les dépôts
6. Revenir par la Setup URL
7. Actualiser les accès
8. Vérifier la liste des dépôts
9. Répéter avec le second compte dans un autre profil, sans partager cookies

## 10. Fake / Real

DETERMINISTIC PROVEN : preuves d'entrée E4.
POSTGRESQL PROVEN : preuves d'entrée E4.
BROWSER PROVEN : CI 16/16 d'entrée + smoke activation DEV.
Configuration DEV vérifiée : oui.
Runtime DEV opérationnel : oui.
REAL BOUNDARY PROVEN : non.
END-TO-END REAL PROVEN : non.

CI 76/76 et navigateur 16/16 non rejoués : arbre web commité inchangé. Complément Setup URL vérifié en runtime et test unitaire ciblé 5/5.

## 11. Réserves

- REAL NOT RUN
- Installation App NOT RUN
- Réglages GitHub.com hors JWT `/app` NON OBSERVÉS
- Reliquats env historiques
- PEM 0644
- Session smoke = adaptateur DEV, pas D1 REAL
- Cookies same-host
- Modifications locales non commitées
- Réserves E antérieures

## 12. Instruction ChatGPT

Consulter `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md` avant toute réponse à Morris.
