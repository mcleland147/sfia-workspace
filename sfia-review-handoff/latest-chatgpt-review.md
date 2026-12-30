# Review Pack LIGHT — E4 DEV configuration cleanup

Date : 2026-12-30 07:05 CET
Cycle : 08 Delivery / implémentation — continuation E4
Profil : Critical
Typologie : INC
Mandat : D3
Review Pack : LIGHT
Review Handoff : REQUIRED / PUBLISH-IN-CYCLE
Product versioning : NO RELEASE

## Verdict

E4 DEV CONFIGURATION CLEANUP COMPLETE — HISTORICAL ENVIRONMENT DEPENDENCIES REMOVED — PRIVATE KEY SECURED — READY FOR MORRIS CONTROLLED REAL QUALIFICATION.

E1 ACCEPTED AND INTEGRATED.
E2 ACCEPTED AND INTEGRATED.
E3 ACCEPTED AND INTEGRATED.
E4 REAL QUALIFICATION PENDING.
E4 MORRIS ACCEPTANCE PENDING.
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
- Base `origin/main@88989a8570a6aa8ad09ce8395a64b1e45645be26`
- Arbre web commité `f9a203cd075c2af562db391ef98b01a0da58e091`
- Handoff d'entrée `ed1b5eb59d06dabb2d8c3e2b764347c3680890cc` blob `3e58ba5d7fb9e412ea5275134232030ea4a5e67f`
- Modifications locales E4 précédentes préservées : Setup URL, tests, docs
- `.env.local` hors Git, non commité
- Aucun commit projet, aucun push projet

## 2. Sources consultées

Routing et template SFIA v2.6, SEF, Roadmap, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, décision Git natif 16/12 et complément 17/12, dossier E §§8–9, as-built E4, manifeste E4-CONFIG, handoff précédent.

## 3. PEM

- Chemin inchangé, fichier présent
- Mode `0600`
- Propriétaire `morris`
- Lisible
- openssl valide
- Header PRIVATE KEY
- Contenu non affiché
- chmod non réappliqué : déjà `0600`

## 4. Variables historiques retirées

Retirées de `.env.local` DEV actif :
- `GITHUB_APP_INSTALLATION_ID`
- `GITHUB_APP_EXPECTED_OWNER`
- `GITHUB_APP_ALLOWED_REPO`

Non réinjectées par `scripts/qualify-dev.sh` ni `scripts/export-dev-env-for-live.mjs`.
`qualify-session.env` absent.

Conservées : STUDIO_LANE=DEV, App ID 6460584, Client ID Iv23liXYkvr68U7B2mo9, Client Secret présent, chemin PEM présent, callback `:3100`, provider real, user OAuth real.
Setup URL conservée : `http://127.0.0.1:3100/api/integrations/github/setup`.
Sauvegarde historique `.env.local.historical-github-app` conservée hors Git.

Autre dépendance signalée, hors modification : `web/.env.example` local ignoré par Git mentionne encore ces trois clés en commentaires. Non chargée par le runtime DEV.

## 5. Configuration effective non secrète

- oauthConfigured=true
- readConfigured=true
- installationPinned=false
- expectedOwner vide
- allowedFullName vide
- JWT `/app` HTTP 200 : id 6460584, slug sfia-studio-dev, owner Sfia-Studio
- DEV log `github=REAL lane=DEV`

## 6. Runtime avant / après

Avant : DEV pid 39659, build `WUbqcK3m3HSi3zj6w5nXp`, login 200. RECETTE pid 34287, build `5cmuWvh7hVo1RDR5yBkbS`, HEAD `aa609affbbec136d94abf130d4f4e9b784259483`, login 200.

Après : DEV pid qualify 47391, build `WUbqcK3m3HSi3zj6w5nXp`, login 200, schéma 037. RECETTE pid 34287 inchangé, build et HEAD inchangés, schéma sans `app_id`.

Patrimoine : 250 projets, 59 préparations.
Intégrations : `REQUIRES_REAUTH`, pas de faux CONNECTED.
Connecter GitHub : OAuth Client ID `Iv23liXYkvr68U7B2mo9`, PKCE S256, state présent. Autorisation non terminée.

## 7. Fichiers créés

Aucun.

## 8. Modifications documentaires — diffs utiles

### `projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md`

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
index cc0808d43..61c4d85c1 100644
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
+| Clé privée | présente, lisible, PEM valide, mode `0600`, propriétaire `morris` | contenu non lu dans ce manifeste |

-Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule.
+Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule. Extension : aucune.

-Prérequis opérateur restants :
-- renseigner `GITHUB_APP_CLIENT_SECRET` de la nouvelle App ;
-- fournir le chemin local de la clé privée de `sfia-studio-dev` dans `GITHUB_APP_PRIVATE_KEY_PATH` ;
-- ne pas réutiliser la clé de l'App historique `5670639`.
+Variables historiques retirées de `.env.local` DEV le 30/12/2026 : `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER`, `GITHUB_APP_ALLOWED_REPO`. `installationPinned=false`.

-Repli : conserver l'ancienne configuration DEV hors Git jusqu'à qualification REAL. RECETTE inchangée.
+Repli : `.env.local.historical-github-app` et dump `.tmp-sfia-review/sfia_next_dev-before-037.dump`, hors Git. RECETTE inchangée.
```

### `projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md`

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
index 6a29a176b..256111582 100644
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
+Variables historiques `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` retirées de la configuration DEV active. `installationPinned=false`.
+Fichier PEM local en mode `0600`, propriétaire `morris`.
 RECETTE non redéployée.
```

## 9. Réserves

- REAL utilisateur et deux comptes : NOT RUN
- Installation / autorisation App : NOT RUN
- `.env.example` local commenté encore présent, non actif
- Session smoke = adaptateur DEV
- CI complète à rejouer sur l'arbre final avant intégration
- Modifications locales non commitées

## 10. Instruction ChatGPT

Consulter `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md` avant toute réponse à Morris.
