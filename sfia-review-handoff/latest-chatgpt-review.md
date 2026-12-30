# Review Pack FULL — E4 DEV final candidate

Date : 2026-12-30 08:36 CET
Cycle : 08 Delivery / implémentation
Famille : Projet
Profil : Critical
Typologie : INC
Mandat : D3
Review Pack : FULL
Review Handoff : REQUIRED / PUBLISH-IN-CYCLE
Product versioning : NO RELEASE

## Verdict

E4 DEV FINAL CANDIDATE QUALIFIED
— TWO-ACCOUNT HUMAN REAL RECETTE CONSOLIDATED AS DECLARED
— LOCAL SECOND-ACCOUNT PERSISTENCE NOT OBSERVED
— RECETTE TRANSITION ARBITRATION DEFERRED TO MORRIS
— WITH CARRIED RESERVES.

E1 ACCEPTED AND INTEGRATED.
E2 ACCEPTED AND INTEGRATED.
E3 ACCEPTED AND INTEGRATED.
E4 DEV FINAL QUALIFICATION : candidat DEV qualifié techniquement ; recette humaine deux comptes déclarée ; corrélation locale du second compte NON OBSERVÉE.
E4 RECETTE TRANSITION NOT YET AUTHORIZED.
E4 NOT FINALLY ACCEPTED.
E4 NOT INTEGRATED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

REAL BOUNDARY PROVEN : partiel — traces locales Morris observées ; second compte déclaré, non persisté localement.
END-TO-END REAL PROVEN : non automatisé.

## 1. Git Truth Check

- Repository `mcleland147/sfia-workspace`
- Worktree `/Users/morris/Projects/sfia-wt-next-ml5-e4`
- Branche `fix/next-ml5-consolidation-e4`
- HEAD d'entrée `bdd1fede228103b3a105509a6a8d3db7001bfc04`
- Arbre web d'entrée `f9a203cd075c2af562db391ef98b01a0da58e091`
- Base `origin/main@88989a8570a6aa8ad09ce8395a64b1e45645be26`
- Handoff d'entrée `5343f0bfcb3a2c496bd8a31888423ec00deffd11` blob `66bbd11092d31c301e1997758451c8785c9ea46c`
- Modifications locales E4 d'entrée conservées : Setup URL, manifeste, as-built, exemple DEV, tests, delivery-history
- HEAD final `245bae8981cfe1393710e993f8fc005806e46359`
- Arbre commit `54c887054cc528b10c29f569f510a9f3bf28e732`
- Arbre web final `2cc4f3335ed0381b35c104856bce00b915dcad75`
- Commit local uniquement. Aucun push projet, PR, merge ou release.

## 2. Sources et décisions

SFIA v2.6 : routing v1.4, template v2.6, SEF, Roadmap, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, naming, décision Git natif 16/12 et complément 17/12.
Dossier E `origin/docs/next-ml5-consolidation-e@a0f5a7a4a261697d302970be2a5880dbfcaed1c4`, sections 8.6 à 8.8, référence de contenu validé, non mergée.
As-built E4, manifeste E4-CONFIG, handoffs E4 précédents.

Décisions appliquées : D1 distinct de D9 ; pas d'installation_id navigateur comme autorité ; pas de fallback jeton d'installation ; GitHub facultatif ; pas de refonte graphique ; pas de migration nouvelle.

## 3. Diagnostic des finitions

E4-R01 : `Plus tard` était encore rendu dans l'état non CONNECTED. Retiré, sans remplacement.
E4-R02 : le message Setup restait après actualisation, déconnexion ou changement d'état ; les query `setup`/`error` restaient dans l'URL. Nettoyage d'état et d'URL ajouté.
E4-R03 : le retour Setup demandait une actualisation manuelle. Le panneau appelle désormais `POST /api/integrations/github/refresh`, une seule fois, avec indication d'actualisation en cours. Le bouton manuel est conservé.
Réserve shell : hors session, `/api/integrations/status` répond 401 ; le panneau redirige vers `/login` ; aucune liste de dépôts n'est projetée. CI navigateur le vérifie.

## 4. Matrice REAL

| Cas | Niveau | Résultat |
| --- | --- | --- |
| D1 Morris | HUMAN DECLARED + traces locales | login `mcleland147`, id `295557155`, avatar présent, sessions `github-oauth` |
| D9 Morris | HUMAN DECLARED + traces locales | App `6460584`, installation `199302770`, CONNECTED |
| Inventaire Morris | HUMAN DECLARED + traces locales | `mcleland147/chantiers360`, `mcleland147/sfia-notion-sync` ; `sfia-workspace` absent |
| Retrait/réajout, disconnect D9, reconnect | HUMAN DECLARED | PASS déclaré ; non rejoué ici |
| Redirect on update | HUMAN DECLARED | activé et validé par Morris ; NON OBSERVÉ directement sur GitHub.com |
| Second compte Ludovic | HUMAN DECLARED | PASS déclaré par Morris |
| Persistance locale second compte | LOCAL READ | NON OBSERVÉE : 3 users, 1 account GitHub, aucun second login |
| Isolation test vs Morris | RUNTIME DEV | Pilot A test : `REQUIRES_REAUTH`, repos vides ; grant Morris reste CONNECTED |
| Lecture Git REAL complémentaire | REAL | NOT PROVEN hors déclaration Morris |
| Preuves visuelles Morris | HUMAN | non jointes |

Les déclarations Morris ne sont pas transformées en PASS automatisé.

## 5. Preuves par niveau

Déterministe : tests unitaires E4 et cycle de retour ; CI TypeScript vide d'erreur ; secret scan pass.
PostgreSQL : E4 isolation, E3 profil, identity-session, git-collaboration 100, git-transverse-access. Cible mutative `sfia_next_e2e`, pas la base opérateur.
Navigateur CI : 17/17, dont absence de `Plus tard` et redirection hors session.
Navigateur DEV : panneau Intégrations en accès de test, sans `Plus tard`, sans dépôts Morris ; retour `setup=1` actualise puis affiche la réauthentification nécessaire.
REAL fournisseur : JWT `/app` déjà établi ; aucune mutation GitHub fabriquée dans ce cycle.
Recette humaine : PV `recette-e4-github-20261230.md`.

## 6. Résultats des tests

- TypeScript CI : PASS
- Unitaires ciblés E4/E3 : PASS
- PG ciblés : 115/115
- D6/D7 unitaires ciblés : 11/11
- CI canonique : 77/77
- Navigateur CI : 17/17
- Secret scan : pass
- Lint fichiers touchés : PASS
- `tsc` hors config CI : échecs historiques hors périmètre, non utilisés comme oracle

## 7. Runtime final

DEV : `http://127.0.0.1:3100`, qualify pid `5229`, listen pid `5265`, build `mBzLbR4SlQD7vR6dlCub-`, digest `a2715025bdb64360af97c5d53013b421f3213faa979797c3cb8aaf84c5f34e12`
Auth DEV restaurée : `testLoginAvailable=true`, `autoSessionAvailable=true`, label `Accès de test (non OAuth) — lane autorisée`
`qualify-session.env` retiré. `STUDIO_DEV_TEST_LOGIN=1`, `STUDIO_DEV_AUTO_SESSION=1`
D9 conservé : App `6460584`, client `Iv23liXYkvr68U7B2mo9`, provider real. Variables historiques absentes.
RECETTE : pid `34287`, build `5cmuWvh7hVo1RDR5yBkbS`, HEAD `aa609affbbec136d94abf130d4f4e9b784259483`, login 200. Inchangée.
Schéma DEV : 037, colonne `app_id` présente.

Comptages DEV :
- entrée de cycle après REAL : users 3, sessions 623, accounts 1, projects 268, preparations 327, pilots 20, auths 6, repos 3
- après restauration et contrôles test : sessions 625, autres compteurs inchangés
- l'écart sessions correspond aux connexions de test opérateur, pas à une perte de patrimoine
- données REAL Morris conservées

## 8. Prérequis future transition RECETTE

- arbitrage Morris explicite
- corrélation locale du second compte ou réserve acceptée
- sauvegarde RECETTE
- App RECETTE distincte, pas de bascule silencieuse
- conservation de l'App DEV et des installations
- CI post-intégration
- aucune release

## 9. Décisions Morris attendues

1. Accepter ou non la réserve de persistance locale du second compte.
2. Décider si l'arbitrage de transition RECETTE peut s'ouvrir.
3. Acceptation finale E4 : non donnée par ce cycle.
4. Intégration Git : non autorisée par ce cycle.

## 10. Réserves et écarts

- Persistance locale Ludovic NON OBSERVÉE
- Preuves visuelles Morris non jointes
- Redirect on update et OAuth during installation non observés directement sur GitHub.com
- Lecture Git REAL non rejouée dans ce cycle
- 14+ échecs unitaires historiques hors CI, inchangés
- E4 NOT FINALLY ACCEPTED / NOT INTEGRATED

## 11. Fichiers créés — contenu complet

### `projects/sfia-studio-next/web/src/components/integrations/integration-return.ts`

```
export const SETUP_REFRESH_IN_PROGRESS =
  "Actualisation des accès GitHub en cours.";
export const SETUP_REFRESH_FAILED =
  "L'actualisation des accès GitHub n'a pas abouti. Les droits précédents ne sont pas confirmés.";
export const SETUP_REAUTH_REQUIRED =
  "La connexion GitHub doit être renouvelée pour cette application.";

const SETUP_REFRESH_FLAG = "sfia-e4-setup-refresh";

export function integrationCallbackMessage(code: string | null): string | null {
  switch (code) {
    case "access_denied":
      return "GitHub n'a pas confirmé cette autorisation.";
    case "installation_required":
      return "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.";
    case "identity_conflict":
      return "L'identité GitHub ne correspond pas à votre session Studio.";
    case "session_mismatch":
      return "La session Studio ne correspond plus à cette demande. Recommencez depuis cette page.";
    case "invalid_state":
      return "Cette demande d'autorisation a expiré. Recommencez.";
    case "missing_code":
      return "GitHub n'a pas renvoyé de confirmation. Recommencez.";
    case "not_configured":
      return "La connexion GitHub App n'est pas configurée sur cet environnement.";
    case "conflict":
      return "Cette demande a déjà été utilisée. Recommencez.";
    case "failed":
      return "La connexion GitHub n'a pas abouti. Recommencez depuis la même adresse.";
    default:
      return null;
  }
}

export function readIntegrationsReturn(search: string): {
  error: string | null;
  setup: boolean;
} {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  return {
    error: params.get("error"),
    setup: params.get("setup") === "1",
  };
}

export function cleanedIntegrationsPath(pathname: string, search: string): string {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  params.delete("setup");
  params.delete("error");
  params.delete("connected");
  const next = params.toString();
  return next ? `${pathname}?${next}` : pathname;
}

export function shouldStartSetupRefresh(
  setup: boolean,
  storage: Pick<Storage, "getItem" | "setItem">,
): boolean {
  if (!setup) return false;
  if (storage.getItem(SETUP_REFRESH_FLAG) === "1") return false;
  storage.setItem(SETUP_REFRESH_FLAG, "1");
  return true;
}

export function clearSetupRefreshFlag(storage: Pick<Storage, "removeItem">): void {
  storage.removeItem(SETUP_REFRESH_FLAG);
}

export function noticeAfterIntegrationState(input: {
  message: string | null;
  status: string;
}): string | null {
  const message = input.message;
  if (!message) return null;
  if (message === SETUP_REFRESH_IN_PROGRESS) return message;
  const status = input.status;
  const setupLike =
    message.startsWith("Retour d'installation") ||
    message.startsWith("Autorisation reçue.");
  if (status === "CONNECTED" && setupLike) return null;
  if (
    (status === "DISCONNECTED" || status === "REVOKED" || status === "ACCESS_REMOVED") &&
    (setupLike || message === SETUP_REFRESH_IN_PROGRESS)
  ) {
    return null;
  }
  if (status === "REQUIRES_REAUTH" && setupLike) return SETUP_REAUTH_REQUIRED;
  return message;
}

export function refreshFailureNotice(input: {
  status: number;
  error?: unknown;
  message?: unknown;
}): string {
  if (input.status === 401) return "Session invalide";
  if (input.error === "ACCESS_DENIED") return SETUP_REAUTH_REQUIRED;
  if (typeof input.message === "string") {
    const text = input.message.trim().replace(/\s+/g, " ");
    if (text && text.length <= 180 && !/token|secret|verifier|cookie|bearer|password/i.test(text)) {
      return text;
    }
  }
  return SETUP_REFRESH_FAILED;
}
```

### `projects/sfia-studio-next/web/tests/unit/e4-integrations-return.test.ts`

```
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  SETUP_REFRESH_FAILED,
  SETUP_REFRESH_IN_PROGRESS,
  SETUP_REAUTH_REQUIRED,
  cleanedIntegrationsPath,
  integrationCallbackMessage,
  noticeAfterIntegrationState,
  readIntegrationsReturn,
  refreshFailureNotice,
  shouldStartSetupRefresh,
} from "@/components/integrations/integration-return";

describe("E4 Integrations return lifecycle", () => {
  it("removes Plus tard and auto-refreshes through the canonical refresh route", () => {
    const panel = readFileSync(
      resolve(process.cwd(), "src/components/integrations/IntegrationsPanel.tsx"),
      "utf8",
    );
    expect(panel).not.toContain("Plus tard");
    expect(panel).toContain("/api/integrations/github/refresh");
    expect(panel).toContain("shouldStartSetupRefresh");
    expect(panel).toContain("Actualiser les accès");
    expect(panel).toContain('router.replace("/login")');
  });

  it("reads setup and error returns without treating installation_id as authority", () => {
    expect(readIntegrationsReturn("?setup=1&installation_id=199302770")).toEqual({
      error: null,
      setup: true,
    });
    expect(readIntegrationsReturn("error=access_denied")).toEqual({
      error: "access_denied",
      setup: false,
    });
    expect(cleanedIntegrationsPath("/settings/integrations", "?setup=1&error=failed")).toBe(
      "/settings/integrations",
    );
    expect(integrationCallbackMessage("installation_required")).toMatch(/Installez/);
  });

  it("starts setup refresh once and refuses a repeated automatic call", () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    };
    expect(shouldStartSetupRefresh(true, storage)).toBe(true);
    expect(shouldStartSetupRefresh(true, storage)).toBe(false);
    expect(shouldStartSetupRefresh(false, storage)).toBe(false);
  });

  it("clears obsolete setup notices after CONNECTED, disconnect or reauth", () => {
    expect(
      noticeAfterIntegrationState({
        message: "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.",
        status: "CONNECTED",
      }),
    ).toBeNull();
    expect(
      noticeAfterIntegrationState({
        message: "Retour d'installation GitHub. Actualisez les accès pour vérifier les dépôts réellement accordés.",
        status: "REVOKED",
      }),
    ).toBeNull();
    expect(
      noticeAfterIntegrationState({
        message: "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.",
        status: "REQUIRES_REAUTH",
      }),
    ).toBe(SETUP_REAUTH_REQUIRED);
    expect(
      noticeAfterIntegrationState({
        message: SETUP_REFRESH_FAILED,
        status: "CONNECTED",
      }),
    ).toBe(SETUP_REFRESH_FAILED);
    expect(
      noticeAfterIntegrationState({
        message: SETUP_REFRESH_IN_PROGRESS,
        status: "CONNECTED",
      }),
    ).toBe(SETUP_REFRESH_IN_PROGRESS);
    expect(
      noticeAfterIntegrationState({
        message: "GitHub n'a pas confirmé cette autorisation.",
        status: "DISCONNECTED",
      }),
    ).toBe("GitHub n'a pas confirmé cette autorisation.");
  });

  it("maps refresh failures without inventing CONNECTED or leaking secrets", () => {
    expect(refreshFailureNotice({ status: 403, error: "ACCESS_DENIED" })).toBe(
      SETUP_REAUTH_REQUIRED,
    );
    expect(
      refreshFailureNotice({
        status: 500,
        message: "token secret leaked",
      }),
    ).toBe(SETUP_REFRESH_FAILED);
    expect(refreshFailureNotice({ status: 404, message: "Intégration non connectée" })).toBe(
      "Intégration non connectée",
    );
  });
});
```

### `projects/sfia-studio-next/validation-qualite/recettes/recette-e4-github-20261230.md`

```
# SFIA Studio Next — PV de recette E4 GitHub

Date : 30/12/2026. Autorité : Morris. Consolidation : cycle 08 D3.
Lane : DEV `http://127.0.0.1:3100`. NO RELEASE.

**E4 HUMAN REAL RECETTE DECLARED. E4 NOT FINALLY ACCEPTED. E4 NOT INTEGRATED.**
E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED.
TWO-ACCOUNT HUMAN REAL RECETTE DECLARED BY MORRIS.
LOCAL SECOND-ACCOUNT PERSISTENCE NOT OBSERVED.
E4 RECETTE TRANSITION NOT AUTHORIZED.

Ce procès-verbal enregistre une recette humaine déclarée. Il ne transforme pas ces essais en preuves automatisées.

## 1. Déclaration Morris

Morris confirme : « on vient de faire tous les tests c'est ok ».

### Compte Morris — déclaré PASS

- Authentification D1 GitHub réelle.
- Projection du login et de l'avatar.
- Autorisation D9 de `sfia-studio-dev`.
- Installation autonome sur son compte personnel.
- Sélection des dépôts `chantiers360` et `sfia-notion-sync`.
- Découverte exacte des dépôts sélectionnés.
- Absence de `sfia-workspace` dans l'inventaire affiché.
- Retrait puis réajout dynamique d'un dépôt.
- Déconnexion locale D9 sans déconnexion D1.
- Reconnexion D9 sans réinstallation de l'App.

### Configuration administrative — déclaré

- Activation de Redirect on update dans `sfia-studio-dev`.
- Retour automatique dans Studio après modification des dépôts GitHub.
- Tests de retrait et de réajout déclarés PASS après cette activation.

### Second compte Ludovic — déclaré PASS

- Authentification réelle sur la même instance DEV.
- Identité personnelle distincte.
- Portefeuille indépendant.
- Autorisation et installation de la même GitHub App sur son propre compte.
- Découverte de ses propres dépôts.
- Cloisonnement des comptes et indépendance des accès.

## 2. Corrélation locale en lecture seule

Observé dans `sfia_next_dev` après la recette, sans jeton ni secret :

- Utilisateur GitHub `mcleland147`, identifiant numérique `295557155`, PilotId `pilot_8932fb1d-7d06-438b-a170-88eda1606ee2`, avatar présent.
- Sessions D1 `github-oauth` uniquement pour cet utilisateur au moment du contrôle.
- Autorisation CONNECTED `iauth_9b31d04c-77ce-4775-9793-9bd9e46365a5`, App ID `6460584`, installation `199302770`, jeton présent sous forme scellée, login `mcleland147`.
- Inventaire ACTIVE : `mcleland147/chantiers360`, `mcleland147/sfia-notion-sync`. `sfia-workspace` absent.
- Anciennes autorisations Morris `REVOKED`, dont un grant App `6460584` antérieur et les grants historiques d'installation `179935689`.
- Grant historique Pilot A DEV : `REQUIRES_REAUTH`, dépôt `mcleland147/chantiers360` en `REMOVED`.

Non observé dans la même base au moment du contrôle :

- utilisateur, compte Better Auth, PilotId, session D1 ou autorisation D9 du second compte ;
- installation distincte du second compte ;
- inventaire de dépôts du second compte.

La déclaration humaine du second compte est conservée comme recette Morris. Elle n'est pas requalifiée en preuve locale de persistance.

## 3. Finitions UX de ce cycle

- E4-R01 : bouton `Plus tard` retiré.
- E4-R02 : messages de retour caducs nettoyés après changement d'état.
- E4-R03 : retour Setup URL déclenche l'actualisation canonique des accès.

Ces finitions sont postérieures à la déclaration Morris. Leur vérification navigateur relève de la qualification technique du candidat final.

## 4. Réserves

- Preuve locale de persistance du second compte : NOT OBSERVED.
- Preuves visuelles Morris : non jointes à ce PV.
- Lecture Git REAL complémentaire hors déclaration : NOT PROVEN dans ce cycle si non rejouée.
- Transition RECETTE non autorisée.
- E4 non accepté définitivement.

## 5. Décision attendue

Morris peut arbitrer plus tard l'acceptation finale E4 et une éventuelle transition RECETTE. Ce PV ne vaut ni l'une ni l'autre.
```

## 12. Diff utile complet des fichiers modifiés

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md b/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
index e966e0ba7..25f19a199 100644
--- a/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
+++ b/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
@@ -1,6 +1,7 @@
 # Exemple de configuration DEV E4 — sans secret

 Ne pas committer `.env.local`. Renseigner les secrets uniquement en local.
+Le 30/12/2026, Morris a déclaré le Client Secret et le chemin PEM renseignés dans `.env.local`. Les valeurs ne figurent pas ici.

 ```
 STUDIO_LANE=DEV
@@ -16,4 +17,7 @@ STUDIO_GITHUB_USER_OAUTH=real

 `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` ne sont plus requis sur le chemin nominal.

+Setup URL DEV : `http://127.0.0.1:3100/api/integrations/github/setup`.
+Redirect on update : déclaré activé par Morris.
+
 RECETTE n'est pas basculée : conserver App ID `5677465` et callback `:3200`.
diff --git a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
index 6a29a176b..b59534158 100644
--- a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
@@ -1,6 +1,6 @@
 # E4 — Intégration GitHub ouverte as-built

-Date : 30/12/2026. Statut : E4 CONSTRUCTION IN PROGRESS — NOT ACCEPTED — NOT INTEGRATED.
+Date : 30/12/2026. Statut : E4 DEV FINAL CANDIDATE — TWO-ACCOUNT HUMAN REAL RECETTE DECLARED — LOCAL SECOND-ACCOUNT TRACES NOT OBSERVED — NOT FINALLY ACCEPTED — NOT INTEGRATED.
 Schéma 037. NO RELEASE.

 ## Architecture
@@ -19,7 +19,18 @@ Les lectures et mutations produit utilisent le jeton utilisateur du Pilote. Un r
 `Connecter GitHub` démarre l'OAuth D9 avec state à usage unique, liaison session/Pilote et PKCE.
 Le callback ignore tout `installation_id` navigateur.
 S'il n'existe aucune installation accessible, le statut est `INSTALLATION_REQUIRED`, jamais `CONNECTED`.
-La Setup URL GitHub, si Morris la renseigne plus tard, aboutit à `/api/integrations/github/setup`, distincte du callback OAuth, et ne constitue pas une preuve d'autorité.
+La Setup URL DEV est `http://127.0.0.1:3100/api/integrations/github/setup`. Elle est distincte du callback OAuth. Elle ignore `installation_id` et ne constitue pas une preuve d'autorité. Sans session, elle renvoie vers `/login`.
+Après retour Setup URL (`setup=1`), Studio actualise automatiquement les accès via `POST /api/integrations/github/refresh`, service canonique existant. Le bouton `Actualiser les accès` reste disponible.
+Le bouton `Plus tard` est retiré de Paramètres / Intégrations. L'intégration GitHub reste facultative.
+
+## Activation DEV — 30/12/2026
+
+Morris a déclaré le Client Secret et le chemin PEM renseignés. Contrôles locaux : secret présent, PEM lisible et valide, JWT `/app` = `6460584` / `sfia-studio-dev` / `Sfia-Studio`. DEV redémarré. `Connecter GitHub` ouvre l'OAuth GitHub du Client ID `Iv23liXYkvr68U7B2mo9`.
+
+## Recette humaine REAL — 30/12/2026
+
+Morris a déclaré PASS les essais des deux comptes. Voir `validation-qualite/recettes/recette-e4-github-20261230.md`.
+Traces locales observées pour le compte Morris uniquement. Persistance locale du second compte : NON OBSERVÉE.

 ## Transition

@@ -30,7 +41,10 @@ Les fixtures SCRIPTED restent séparées.

 ## Réserves

-REAL DEV non basculé tant que le Client Secret et le chemin de clé privée de `sfia-studio-dev` ne sont pas renseignés par Morris.
-Installation de la nouvelle App non réalisée.
-Qualification REAL à deux comptes non exécutée.
+Persistance locale du second compte Ludovic non observée dans `sfia_next_dev`.
+Réglages GitHub.com hors identité `/app` : déclarés par Morris, NON OBSERVÉS directement ici, sauf JWT `/app`.
+Redirect on update : déclaré activé et validé par Morris.
+OAuth during installation : configuration existante conservée, NON OBSERVÉE directement dans ce cycle.
+Variables historiques `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` retirées de la configuration DEV active. `installationPinned=false`.
+Fichier PEM local en mode `0600`, propriétaire `morris`.
 RECETTE non redéployée.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
index cc0808d43..b9d65516f 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
@@ -4,25 +4,26 @@ Date : 30/12/2026.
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
+| Callback OAuth D9 | http://127.0.0.1:3100/api/integrations/github/callback | local + redirect OAuth |
+| Setup URL | http://127.0.0.1:3100/api/integrations/github/setup | déclarée Morris ; route Studio vérifiée |
+| Redirect on update | activé | déclaré par Morris ; comportement de retour validé en recette humaine |
+| Webhook | désactivé | déclaré, NON OBSERVÉ sur GitHub.com |
+| OAuth during installation | configuration existante conservée | déclaré antérieurement désactivé, NON OBSERVÉ dans ce cycle |
+| Installation Morris | réalisée | recette humaine déclarée ; installation `199302770` observée en base DEV |
+| Installation second compte | déclarée | recette humaine ; persistance locale NON OBSERVÉE |
+| Client Secret | présent en local | valeur non lue dans ce manifeste |
+| Clé privée | présente, lisible, PEM valide, mode `0600`, propriétaire `morris` | contenu non lu dans ce manifeste |

-Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule.
+Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule. Extension : aucune.

-Prérequis opérateur restants :
-- renseigner `GITHUB_APP_CLIENT_SECRET` de la nouvelle App ;
-- fournir le chemin local de la clé privée de `sfia-studio-dev` dans `GITHUB_APP_PRIVATE_KEY_PATH` ;
-- ne pas réutiliser la clé de l'App historique `5670639`.
+Aucune dépendance nominale à `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` ou `GITHUB_APP_ALLOWED_REPO`. Ces variables restent absentes de `.env.local` DEV. `installationPinned=false`.

-Repli : conserver l'ancienne configuration DEV hors Git jusqu'à qualification REAL. RECETTE inchangée.
+Repli : `.env.local.historical-github-app` et dump `.tmp-sfia-review/sfia_next_dev-before-037.dump`, hors Git. RECETTE inchangée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 30b130cc2..4720427f7 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,12 @@
-## ÉTAT COURANT — 30/12/2026 — construction E4 intégration GitHub ouverte
+## ÉTAT COURANT — 30/12/2026 — candidat final DEV E4 et recette humaine REAL
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 DEV final candidate on `fix/next-ml5-consolidation-e4`. Recette humaine REAL deux comptes déclarée par Morris. Traces locales observées pour `mcleland147` / App `6460584` / installation `199302770`. Persistance locale du second compte NON OBSERVÉE. Finitions E4-R01/R02/R03. E4 NOT FINALLY ACCEPTED. E4 NOT INTEGRATED. RECETTE not switched. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. PV `validation-qualite/recettes/recette-e4-github-20261230.md`.
+
+## ÉTAT PRÉCÉDENT — 30/12/2026 — activation configuration GitHub App DEV E4
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 IMPLEMENTED on `fix/next-ml5-consolidation-e4` candidat `bdd1fede228103b3a105509a6a8d3db7001bfc04`. DEV App `sfia-studio-dev` App ID `6460584` configuration locale vérifiée. DEV redémarré. REAL QUALIFICATION PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. RECETTE not switched. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 30/12/2026 — construction E4 intégration GitHub ouverte

 E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 CONSTRUCTION IN PROGRESS on `fix/next-ml5-consolidation-e4`. DEV App `sfia-studio-dev` App ID `6460584`. Schéma 037. RECETTE not switched. REAL DEV credentials pending Morris. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 8f906c661..928c4bc92 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant sur branche candidate — 30/12/2026 — acceptation Morris E3 et intégration autorisée
+## Checkpoint courant sur branche candidate — 30/12/2026 — candidat final DEV E4 et recette humaine REAL
+
+**E4 DEV FINAL CANDIDATE. TWO-ACCOUNT HUMAN REAL RECETTE DECLARED BY MORRIS. LOCAL SECOND-ACCOUNT PERSISTENCE NOT OBSERVED. E4 NOT FINALLY ACCEPTED. E4 NOT INTEGRATED.** Morris a déclaré PASS les essais REAL des deux comptes sur DEV. Les traces locales confirment le compte `mcleland147`, l'App `6460584` et l'installation `199302770`. Aucun utilisateur, session ou grant du second compte n'était persisté dans `sfia_next_dev` au contrôle. Finitions : retrait de `Plus tard`, messages de retour caducs, actualisation automatique après Setup URL. Transition RECETTE non autorisée. [PV](../validation-qualite/recettes/recette-e4-github-20261230.md). [As-built](../architecture-technique/e4-github-open-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**
+
+## Checkpoint précédent sur branche candidate — 30/12/2026 — acceptation Morris E3 et intégration autorisée

 **E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED.** Première recette KO, correctif E3-R01 livré, recette corrective PASS. Morris : « c'est carré on valide ». Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. Recette REAL utilisateur sur un compte, non automatisée. TWO-ACCOUNT REAL QUALIFICATION NOT RUN, portée vers E4. [PV](../validation-qualite/recettes/recette-e3-identite-20261229.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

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
diff --git a/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx b/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
index ea4d069d3..00f122c7b 100644
--- a/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
@@ -1,6 +1,20 @@
 "use client";

-import { useCallback, useEffect, useState } from "react";
+import { useCallback, useEffect, useRef, useState } from "react";
+import { useRouter } from "next/navigation";
+import {
+  SETUP_REAUTH_REQUIRED,
+  SETUP_REFRESH_IN_PROGRESS,
+  cleanedIntegrationsPath,
+  clearSetupRefreshFlag,
+  integrationCallbackMessage,
+  noticeAfterIntegrationState,
+  readIntegrationsReturn,
+  refreshFailureNotice,
+  shouldStartSetupRefresh,
+} from "./integration-return";
+
+export { integrationCallbackMessage };

 type IntegrationView = {
   provider: string;
@@ -60,31 +74,6 @@ function safeIntegrationNotice(value: unknown): string | null {
   return text;
 }

-export function integrationCallbackMessage(code: string | null): string | null {
-  switch (code) {
-    case "access_denied":
-      return "GitHub n'a pas confirmé cette autorisation.";
-    case "installation_required":
-      return "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.";
-    case "identity_conflict":
-      return "L'identité GitHub ne correspond pas à votre session Studio.";
-    case "session_mismatch":
-      return "La session Studio ne correspond plus à cette demande. Recommencez depuis cette page.";
-    case "invalid_state":
-      return "Cette demande d'autorisation a expiré. Recommencez.";
-    case "missing_code":
-      return "GitHub n'a pas renvoyé de confirmation. Recommencez.";
-    case "not_configured":
-      return "La connexion GitHub App n'est pas configurée sur cet environnement.";
-    case "conflict":
-      return "Cette demande a déjà été utilisée. Recommencez.";
-    case "failed":
-      return "La connexion GitHub n'a pas abouti. Recommencez depuis la même adresse.";
-    default:
-      return null;
-  }
-}
-
 const SCOPE_CARDS: Array<{ title: string; body: string }> = [
   {
     title: "Votre compte GitHub",
@@ -101,26 +90,26 @@ const SCOPE_CARDS: Array<{ title: string; body: string }> = [
 ];

 export function IntegrationsPanel() {
+  const router = useRouter();
   const [view, setView] = useState<IntegrationView | null>(null);
   const [busy, setBusy] = useState(false);
   const [message, setMessage] = useState<string | null>(null);
   const [confirmDisconnect, setConfirmDisconnect] = useState(false);
+  const statusRef = useRef("DISCONNECTED");

   const refresh = useCallback(async () => {
     const res = await fetch("/api/integrations/status");
-    if (res.ok) setView(await res.json());
-  }, []);
-
-  useEffect(() => {
-    void refresh();
-    const params = new URLSearchParams(window.location.search);
-    const error = params.get("error");
-    const text = integrationCallbackMessage(error);
-    if (text) setMessage(text);
-    else if (params.get("setup") === "1") {
-      setMessage("Retour d'installation GitHub. Actualisez les accès pour vérifier les dépôts réellement accordés.");
+    if (res.status === 401) {
+      router.replace("/login");
+      return null;
     }
-  }, [refresh]);
+    if (!res.ok) return null;
+    const body = (await res.json()) as IntegrationView;
+    setView(body);
+    statusRef.current = body.status;
+    setMessage((current) => noticeAfterIntegrationState({ message: current, status: body.status }));
+    return body;
+  }, [router]);

   async function connect() {
     setBusy(true);
@@ -132,6 +121,10 @@ export function IntegrationsPanel() {
         body: JSON.stringify({ returnPath: "/settings/integrations" }),
       });
       const j = await res.json().catch(() => ({}));
+      if (res.status === 401) {
+        router.replace("/login");
+        return;
+      }
       if (!res.ok || (!j.authorizeUrl && !j.state)) {
         setMessage(
           j.error === "NOT_CONFIGURED"
@@ -154,6 +147,7 @@ export function IntegrationsPanel() {
           return;
         }
         setView(statusBody);
+        if (typeof statusBody?.status === "string") statusRef.current = statusBody.status;
         return;
       }
       if (!j.authorizeUrl || typeof j.authorizeUrl !== "string") {
@@ -168,8 +162,13 @@ export function IntegrationsPanel() {

   async function disconnectConfirmed() {
     setBusy(true);
+    setMessage(null);
     try {
-      await fetch("/api/integrations/github/disconnect", { method: "POST" });
+      const res = await fetch("/api/integrations/github/disconnect", { method: "POST" });
+      if (res.status === 401) {
+        router.replace("/login");
+        return;
+      }
       await refresh();
       setConfirmDisconnect(false);
     } finally {
@@ -177,17 +176,63 @@ export function IntegrationsPanel() {
     }
   }

-  async function refreshRepos() {
+  const refreshRepos = useCallback(async () => {
     setBusy(true);
-    setMessage(null);
-    const res = await fetch("/api/integrations/github/refresh", { method: "POST" });
-    if (!res.ok) {
+    setMessage(SETUP_REFRESH_IN_PROGRESS);
+    try {
+      const res = await fetch("/api/integrations/github/refresh", { method: "POST" });
       const body = await res.json().catch(() => ({}));
-      setMessage(safeIntegrationNotice(body.message) ?? "L'actualisation des accès GitHub n'a pas abouti. Les droits précédents ne sont pas confirmés.");
+      if (res.status === 401) {
+        router.replace("/login");
+        return;
+      }
+      if (!res.ok) {
+        setMessage(
+          statusRef.current === "REQUIRES_REAUTH"
+            ? SETUP_REAUTH_REQUIRED
+            : refreshFailureNotice({
+                status: res.status,
+                error: body.error,
+                message: body.message,
+              }),
+        );
+      } else if (body && typeof body.status === "string") {
+        setView(body as IntegrationView);
+        statusRef.current = body.status;
+        setMessage(null);
+      } else {
+        setMessage(null);
+      }
+      await refresh();
+    } finally {
+      setBusy(false);
     }
-    await refresh();
-    setBusy(false);
-  }
+  }, [refresh, router]);
+
+  useEffect(() => {
+    let cancelled = false;
+    void (async () => {
+      const returned = readIntegrationsReturn(window.location.search);
+      const text = integrationCallbackMessage(returned.error);
+      if (text) setMessage(text);
+      await refresh();
+      if (cancelled) return;
+      if (shouldStartSetupRefresh(returned.setup, window.sessionStorage)) {
+        await refreshRepos();
+      }
+      if (returned.setup || returned.error) {
+        window.history.replaceState(
+          {},
+          "",
+          cleanedIntegrationsPath(window.location.pathname, window.location.search),
+        );
+        clearSetupRefreshFlag(window.sessionStorage);
+      }
+    })();
+    return () => {
+      cancelled = true;
+    };
+  }, [refresh, refreshRepos]);

   const status = view?.status ?? "DISCONNECTED";
   const banner = statusBanner(status);
@@ -408,14 +453,6 @@ export function IntegrationsPanel() {
                     Gérer les installations GitHub
                   </a>
                 ) : null}
-                <button
-                  type="button"
-                  className="git-btn-secondary"
-                  disabled={busy}
-                  onClick={() => void refresh()}
-                >
-                  Plus tard
-                </button>
               </div>
             </>
           )}
@@ -433,7 +470,7 @@ export function IntegrationsPanel() {
       </div>

       {message ? (
-        <p className="integrations-1106-message" role="alert">
+        <p className="integrations-1106-message" role="alert" data-testid="integrations-message">
           {message}
         </p>
       ) : null}
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts
index f2ff14b24..445921c9f 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts
@@ -16,4 +16,11 @@ test("shows the disconnected Integrations surface without a sandbox repository",
   await expect(page.getByTestId("repo-list-empty")).toBeVisible();
   await expect(page.getByTestId("integrations-panel")).not.toContainText("chantiers360");
   await expect(page.getByTestId("integrations-status-banner")).toContainText("GitHub n'est pas connecté");
+  await expect(page.getByTestId("integrations-panel")).not.toContainText("Plus tard");
+});
+
+test("redirects unauthenticated Integrations status to login without projecting repositories", async ({ page }) => {
+  await page.goto("/settings/integrations");
+  await expect(page).toHaveURL(/\/login/);
+  await expect(page.getByTestId("repo-list")).toHaveCount(0);
 });
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
index 9376a32e9..dca6d0786 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
@@ -7,6 +7,11 @@ import {
 } from "@/domains/integrations/github-app-config";
 import { classifyUserInstallations } from "@/domains/integrations/github-app-user-oauth";
 import { schemaRevision } from "@/db/schema";
+import {
+  SETUP_REFRESH_FAILED,
+  noticeAfterIntegrationState,
+  shouldStartSetupRefresh,
+} from "@/components/integrations/integration-return";

 describe("E4 GitHub open integration CI", () => {
   it("binds schema 037 and isolated lane registrations", () => {
@@ -54,8 +59,35 @@ describe("E4 GitHub open integration CI", () => {
     );
     expect(panel).toContain("Connecter GitHub");
     expect(panel).toContain("Installer l&apos;application GitHub");
+    expect(panel).toContain("Actualiser les accès");
+    expect(panel).not.toContain("Plus tard");
+    expect(panel).toContain("/api/integrations/github/refresh");
     expect(panel).not.toContain("chantiers360");
     expect(panel).not.toMatch(/client_secret|BEGIN PRIVATE KEY|GITHUB_APP_CLIENT_SECRET/);
     expect(setup).not.toMatch(/client_secret|PRIVATE KEY/);
   });
+
+  it("auto-refreshes setup returns once and drops obsolete installation notices", () => {
+    const store = new Map<string, string>();
+    const storage = {
+      getItem: (key: string) => store.get(key) ?? null,
+      setItem: (key: string, value: string) => {
+        store.set(key, value);
+      },
+    };
+    expect(shouldStartSetupRefresh(true, storage)).toBe(true);
+    expect(shouldStartSetupRefresh(true, storage)).toBe(false);
+    expect(
+      noticeAfterIntegrationState({
+        message: "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.",
+        status: "CONNECTED",
+      }),
+    ).toBeNull();
+    expect(
+      noticeAfterIntegrationState({
+        message: SETUP_REFRESH_FAILED,
+        status: "CONNECTED",
+      }),
+    ).toBe(SETUP_REFRESH_FAILED);
+  });
 });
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

## 13. Instruction ChatGPT

Avant toute réponse à Morris, consulter le handoff canonique distant et vérifier indépendamment le candidat, les corrections, les preuves REAL, le contenu modifié, les validations, les réserves et les identités runtime.
Consulter `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`.
