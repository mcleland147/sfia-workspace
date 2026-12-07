# Revue ChatGPT — complétion disponibilité et autorité de réalisation

Date : 07/12/2026 10:47 CET.
Cycle : 8 — Delivery. Profil : Critical. Typologie : EVOL.
GO : N05 MACRO-LOT 2 — INTEGRATED COMPLETION A–D.
Périmètre : `projects/sfia-studio-next/`.

## Git

Repository : mcleland147/sfia-workspace.
Branche : `fix/next-contract-reliability-experience`.
HEAD initial : `422b0ff0bbf078c9da3f3a6901b753c38ab5dbf4`.
HEAD final local et distant : `c1d7707068cdfd3624ef9e2fac2d0fa3ccfd20e2`.
Parent : `422b0ff0bbf078c9da3f3a6901b753c38ab5dbf4`.
Publication : fast-forward `422b0ff0..c1d77070`.
Arbre : `84f817447d91b0ac192e7b1704aeeccb7403f678`.
Arbre web : `9ef327c6fab42201d652cf64cada47f8e7e8827c`.
Arbre web/src : `567106a5eee792020b3d8b9756735451ce274b49`.
`origin/main` : `48314eb3f66ce4df7d1b7736196da12d78991cce`.
Documentaire : `d5684df4c72b8ea75f23f1cf2cbe8226bf44f6b9`.
Cadrage blob : `02449c9a3c66a7087d0fd92ebce06b5768054432`.
RECETTE : `d73083369d622f2b01e1cd879d8fe8a784e7c33f`.

URL du commit : https://github.com/mcleland147/sfia-workspace/commit/c1d7707068cdfd3624ef9e2fac2d0fa3ccfd20e2

## DEV

SOURCE_SHA `c1d7707068cdfd3624ef9e2fac2d0fa3ccfd20e2`.
BUILD_ID `ljVhwEnoZBNfM_chLR-U4`.
PID 3423. Port 3100.
Cwd : `/Users/morris/Projects/sfia-wt-next-dev-c1d77070/projects/sfia-studio-next/web`.
Login 200. Portefeuille non authentifié 401.
Journal de démarrage : `SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=DEV`.
Schéma 032. Version `0.0.0-dev`. NO RELEASE.
Rollback : `422b0ff0`, build `_sy6mbbFa_dpG0qiofu_0`, worktree `sfia-wt-next-dev-422b0ff0`.

RECETTE conservée : build `9wEaE4oJwCrvn1ofMhYSS`, PID 49313, port 3200, login 200.

## Findings

| Finding | Résultat | Preuve |
| --- | --- | --- |
| F01 | Corrigé pour les lectures produit | `withReadToken` n'utilise plus le jeton d'installation. Test : refus utilisateur, aucun appel `/access_tokens`. |
| F02 | Corrigé pour l'inventaire | Installations de l'application de la lane, pagination jusqu'à une page courte, inventaire vide accepté. Les écritures restent sur la liste d'écriture. |
| F03 | Corrigé | Mode absent ou inconnu : erreur. DEV observé : Git real, Cursor LIVE, Nora avec clé. |
| F04 | Corrigé | Une lecture ne reçoit plus create_branch, commit, push. Le mandat Git ne les ajoute plus par défaut. |
| F05 | Corrigé | `gitBaseSatisfied` exige le SHA sur la référence mandatée. |
| F06 | Corrigé | `executionRefusalRecorded` lit `CURSOR_EXECUTION_REFUSAL`. Le composant de suivi reçoit ce fait. |
| F07 | Corrigé au libellé et au rattachement | Un bouton Actualiser. Réconciliation et collecte restent des services internes de la même tentative. |
| F08 | Partiel | 39 tests ciblés passés. Suite unitaire : 1871 passés, 49 échecs hors du diff de ce lot. Pas de parcours navigateur authentifié. |
| F09 | Corrigé | Le suivi 0.2 décrit cette complétion. |

## R34

Lecture seule RECETTE. Tentative `efx_6f9363e5-431d-4e09-b837-f9d9b81b3905`, projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256`, statut CANCELLED, décision `dec_7546e240-b731-41e5-b6d2-2a7099bb8d31`, nature `CURSOR_EXECUTION_REFUSAL`. Aucun runId, aucun sendRequestedAt, aucune décision de mandat sur cette tentative. Seconde tentative du projet, également un refus : `efx_2ba4de64-6848-45ae-ba7b-2638fcf1764b`. Aucun clic.

## Non réalisé

Axe E. D06. Ouverture publique de l'application GitHub. Nouveau modèle de persistance. R24 : les conditions textuelles existent, aucun prédicat de version documentaire au point d'effet. Isolation Cursor multi-Pilote non démontrée. N06 non exécuté. Aucun dispatch métier. Aucune mutation Git métier.

## Verdict

MACRO-LOT 2 — INTEGRATED COMPLETION A–D DELIVERED.
DEV SOURCE CANDIDATE PUBLISHED — REMOTE VERIFIED.
DEV CANDIDATE DELIVERED — BUILD IDENTITY VERIFIED.
READY FOR CHATGPT CRITICAL REVIEW.
MORRIS DEV RECEPTION PENDING.
R24 reste ouverte. N06 reste NOT AUTHORIZED. NO RELEASE. NOT ADOPTED.

## Suivi

```md
# Suivi — disponibilité et autorité de réalisation

Date : 07/12/2026. Version 0.2. Document opérationnel, non normatif.

Référentiel : `cadrage-remediation-disponibilite-autorite-realisation.md`, ref `d5684df4c72b8ea75f23f1cf2cbe8226bf44f6b9`, blob `02449c9a3c66a7087d0fd92ebce06b5768054432`.

Base de cette complétion : `422b0ff0bbf078c9da3f3a6901b753c38ab5dbf4`. Le SHA du candidat est celui du commit qui contient ce suivi.

## État

N05 ACCEPTED BY MORRIS WITH RESERVES. Macro-lot 1 reçu avec réserves. Macro-lot 2 en complétion intégrée A–D. N06 NOT AUTHORIZED. Axe E : DEFERRED TO N06/N07 QUALIFICATION. D06 : orientation validée, réalisation différée. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Findings

| Finding | Traitement |
| --- | --- |
| F01 Identité Git | Les lectures produit utilisent le jeton utilisateur du Pilote. Un refus 401 ou 403 ne bascule pas vers le jeton d'installation. |
| F02 Inventaire | Les installations accessibles de l'application de la lane sont énumérées. Les dépôts sont paginés. Une liste vide reste vide. L'allowlist de campagne ne filtre plus les lectures. Les écritures restent derrière la liste d'écriture et le drapeau documentaire. |
| F03 Modes | Un mode GitHub ou Cursor absent ou inconnu lève une indisponibilité. Le mode de qualification doit être explicite. Nora sans clé ne produit plus une réponse simulée. |
| F04 Mandat | Une lecture Git ne reçoit plus `create_branch`, `commit` et `push`. Ces opérations restent réservées à une mutation déclarée. |
| F05 Base Git | Le SHA exigé doit être celui de la référence mandatée. Sa présence sur une autre référence ne suffit pas. |
| F06 Refus | L'affichage du refus dépend du fait `CURSOR_EXECUTION_REFUSAL`. Un statut annulé avec une autre décision ne devient pas un refus. |
| F07 Actualiser | Le libellé visible est Actualiser. Il relit ou réconcilie la même tentative. Il ne crée pas d'envoi. |
| F08 Preuves | Les tests unitaires traversent les services concernés avec un transport substitué. Ils ne prouvent pas un OAuth réel multi-utilisateur. |
| F09 Suivi | Ce document décrit le comportement de la complétion, pas seulement la livraison partielle précédente. |

## Axes

| Axe | Réalisation |
| --- | --- |
| A | Inventaire dynamique de l'application de la lane, pagination, identité utilisateur en lecture, écritures encore bornées par la liste d'écriture. L'application n'est pas ouverte au public. |
| B | Modes explicites. La configuration DEV observée est Git `real`, Cursor `LIVE`, Nora avec clé présente. Aucun nouveau tableau de bord. Les credentials Cursor restent hors Studio. |
| C | Mission sans Git non bloquée par un dépôt. Lecture sans opérations de publication. SHA lié à la référence mandatée. Les trois restitutions restent. Les contrats enregistrés ne sont pas réécrits. |
| D | Refus raccordé au fait propriétaire. Actualiser unique côté libellé. STOP demandé et STOP confirmé restent distincts. |
| E / D06 | Non construits. |

## R34

Lecture seule sur la base RECETTE, sans changement de session, de runtime ou de données.

Tentative `efx_6f9363e5-431d-4e09-b837-f9d9b81b3905`, projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256`, statut `CANCELLED`, décision `dec_7546e240-b731-41e5-b6d2-2a7099bb8d31`, nature `CURSOR_EXECUTION_REFUSAL`. Aucun `runId` et aucun `sendRequestedAt` sur cette tentative. Aucune décision `CURSOR_EXECUTION_MANDATE` n'est rattachée à cette tentative. Une seconde tentative du même projet est aussi un refus enregistré : `efx_2ba4de64-6848-45ae-ba7b-2638fcf1764b`. Aucun clic et aucun dispatch n'ont été faits.

## Limites

R24 reste ouverte. Les conditions d'arrêt textuelles existent. Aucun prédicat de version documentaire n'est contrôlé au point d'effet, et aucun moteur de dépendances n'a été ajouté. L'isolation multi-Pilote de Cursor n'est pas démontrée par les credentials locaux. L'ouverture publique de l'application GitHub reste une action Morris. N06 n'est pas autorisé.

## Sortie

Revue ChatGPT puis réception Morris sur DEV. Le chantier conversationnel Nora / Studio reste distinct.
```

## Test créé

```ts
import { describe, expect, it, vi } from "vitest";
import { executionRefusalRecorded } from "@/domains/execution/attempt-observation";
import { resolveCursorAdapterMode } from "@/domains/execution/cursor-sdk-adapter";
import {
  applyCommonRestitution,
  gitBaseSatisfied,
} from "@/domains/execution/restitution-obligations";
import { projectRealizationFollowup } from "@/components/figma/realization-followup";
import { resolveConfiguredEffectProviderMode } from "@/domains/integrations/github-provider";
import {
  listAuthorizedInstallations,
  listUserInstallationRepos,
} from "@/domains/integrations/github-app-user-oauth";
import { RealGitHubReadProvider } from "@/domains/integrations/real-github-provider";
import { GITHUB_APP_EXPECTED_APP_ID } from "@/domains/integrations/github-app-config";
import type { TechnicalContractBody } from "@/domains/execution/types";

function body(git: TechnicalContractBody["gitScope"]): TechnicalContractBody {
  return {
    title: "Mission",
    engagements: {
      willDo: "Observer",
      willNotDo: "Ne pas élargir le mandat",
      expectedResult: "Un constat",
      pilotControl: "Le Pilote autorise",
    },
    volets: {
      mission: "Observer",
      perimeter: "borné",
      capabilitiesAuthority: "Cursor",
      stopConditions: "STOP",
      proofsSources: "sources",
      integrity: "empreinte",
    },
    instructionText: "Observer.",
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["constat"], expectedProofs: ["note"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: [],
    gitScope: git,
  };
}

describe("realization authority completion", () => {
  it("does not treat an absent or unknown provider mode as scripted", () => {
    expect(resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "SCRIPTED" })).toBe("SCRIPTED");
    expect(resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "LIVE" })).toBe("LIVE");
    expect(() => resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "" })).toThrow(/absent/);
    expect(() => resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "MAYBE" })).toThrow(/inconnu/);
    const previous = process.env.STUDIO_GITHUB_PROVIDER;
    delete process.env.STUDIO_GITHUB_PROVIDER;
    expect(() => resolveConfiguredEffectProviderMode()).toThrow(/absent/);
    process.env.STUDIO_GITHUB_PROVIDER = "banana";
    expect(() => resolveConfiguredEffectProviderMode()).toThrow(/inconnu/);
    process.env.STUDIO_GITHUB_PROVIDER = previous;
  });

  it("keeps a Git read free of publication operations", () => {
    const enriched = applyCommonRestitution(
      body({ required: true, gitEffect: "read", baseRef: "main" }),
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        workBranch: "qualif/lecture",
        publicationOps: ["commit", "push"],
        contradictory: false,
      },
      "rctr_read",
    );
    expect(enriched.gitScope?.publicationOps).toEqual([]);
    expect(enriched.gitScope?.businessMutation).toBe(false);
  });

  it("does not accept a SHA seen only on another ref", () => {
    const sha = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
    expect(
      gitBaseSatisfied(
        { baseRef: "main", baseSha: sha },
        {
          incompleteCoverage: false,
          refs: [{ name: "feature", sha }],
        },
      ),
    ).toBe(false);
    expect(
      gitBaseSatisfied(
        { baseRef: "main", baseSha: sha },
        {
          incompleteCoverage: false,
          refs: [{ name: "main", sha }],
        },
      ),
    ).toBe(true);
  });

  it("shows a refusal only from the recorded refusal fact", () => {
    const refused = projectRealizationFollowup({
      status: "CANCELLED",
      refused: true,
      authorized: false,
    });
    expect(refused.headline).toBe("Réalisation refusée");
    const cancelled = projectRealizationFollowup({
      status: "CANCELLED",
      refused: false,
      authorized: false,
    });
    expect(cancelled.headline).not.toBe("Réalisation refusée");
    expect(
      executionRefusalRecorded({
        status: "CANCELLED",
        decisionId: "hdec_1",
        effectConditions: JSON.stringify({ kind: "CURSOR_EXECUTION_REFUSAL" }),
      }),
    ).toBe(true);
    expect(
      executionRefusalRecorded({
        status: "CANCELLED",
        decisionId: "hdec_1",
        effectConditions: JSON.stringify({ kind: "OTHER" }),
      }),
    ).toBe(false);
  });

  it("pages an installation inventory and keeps another app out", async () => {
    const page = Array.from({ length: 100 }, (_, index) => ({
      id: index + 1,
      full_name: `acme/repo-${index}`,
      default_branch: "main",
      private: false,
    }));
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("&page=1")) {
        return new Response(JSON.stringify({ repositories: page }), { status: 200 });
      }
      return new Response(
        JSON.stringify({
          repositories: [
            { id: 999, full_name: "acme/last", default_branch: "main", private: false },
          ],
        }),
        { status: 200 },
      );
    });
    const repos = await listUserInstallationRepos("user-token", "77", fetchImpl as unknown as typeof fetch);
    expect(repos).toHaveLength(101);
    expect(repos.at(-1)?.fullName).toBe("acme/last");
    expect(() =>
      listAuthorizedInstallations(
        [
          {
            id: "8",
            appId: "not-this-app",
            accountLogin: "acme",
            accountType: "Organization",
            repositorySelection: "all",
            suspendedAt: null,
          },
        ],
        { appId: GITHUB_APP_EXPECTED_APP_ID },
      ),
    ).toThrow(/Aucune installation/);
  });

  it("does not read with the installation token after a user denial", async () => {
    const calls: string[] = [];
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      calls.push(url);
      return new Response(JSON.stringify({ message: "no" }), { status: 403 });
    });
    const provider = new RealGitHubReadProvider(
      {
        appId: GITHUB_APP_EXPECTED_APP_ID,
        installationId: "1",
        privateKeyPem: "unused",
        allowedFullName: "acme/private",
        allowedFullNames: ["acme/private"],
        allowedWriteFullNames: [],
        expectedOwner: "acme",
        lane: "DEV",
        meta: { source: "test" },
      } as never,
      fetchImpl as unknown as typeof fetch,
    );
    provider.userTokenForTests = async () => "user-token";
    await expect(provider.getRefSha("pilot-a", "acme/private", "main")).rejects.toThrow(/FORBIDDEN|403/);
    expect(calls.some((url) => url.includes("/access_tokens"))).toBe(false);
    expect(calls.some((url) => url.includes("user-token"))).toBe(false);
    expect(calls.length).toBe(1);
  });
});
```

## Diff 422b0ff0..c1d77070

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
index 371e62bd..3f8c0230 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
@@ -1,29 +1,49 @@
 # Suivi — disponibilité et autorité de réalisation

-Date : 07/12/2026. Version 0.1. Document opérationnel, non normatif.
+Date : 07/12/2026. Version 0.2. Document opérationnel, non normatif.

 Référentiel : `cadrage-remediation-disponibilite-autorite-realisation.md`, ref `d5684df4c72b8ea75f23f1cf2cbe8226bf44f6b9`, blob `02449c9a3c66a7087d0fd92ebce06b5768054432`.

-Base technique : `4902f21a7abcff0e896206729a29cc6f724e9ee9`. Le SHA du candidat est celui du commit qui contient ce suivi.
+Base de cette complétion : `422b0ff0bbf078c9da3f3a6901b753c38ab5dbf4`. Le SHA du candidat est celui du commit qui contient ce suivi.

 ## État

-N05 ACCEPTED BY MORRIS WITH RESERVES. Macro-lot 1 reçu avec réserves. Macro-lot 2 en construction. N06 NOT AUTHORIZED. Axe E : DEFERRED TO N06/N07 QUALIFICATION. D06 : orientation validée, réalisation différée. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+N05 ACCEPTED BY MORRIS WITH RESERVES. Macro-lot 1 reçu avec réserves. Macro-lot 2 en complétion intégrée A–D. N06 NOT AUTHORIZED. Axe E : DEFERRED TO N06/N07 QUALIFICATION. D06 : orientation validée, réalisation différée. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

-## Travaux
+## Findings

-| Axe | Statut |
+| Finding | Traitement |
 | --- | --- |
-| A Inventaire | L'inventaire REAL retient les dépôts de l'installation, plus le seul dépôt de campagne. Une installation sans dépôt reste vide. Le propriétaire de campagne n'est plus exigé pour une installation vue par le jeton utilisateur. L'application GitHub n'est pas ouverte au public. |
-| B Modes | Non reconstruit dans ce cycle. Les modes de test restent explicites. Limite : pas de nouveau résolveur de disponibilité. |
-| C Mandat | Une mission sans Git n'est plus bloquée par l'absence de dépôt. Les opérations de publication ne sont ajoutées que pour une mutation déclarée. Les obligations canoniques ne sont pas réécrites. |
-| D Suivi | Un refus humain avant envoi s'affiche comme un refus. Le bouton visible est Actualiser. Il interroge la même tentative. |
+| F01 Identité Git | Les lectures produit utilisent le jeton utilisateur du Pilote. Un refus 401 ou 403 ne bascule pas vers le jeton d'installation. |
+| F02 Inventaire | Les installations accessibles de l'application de la lane sont énumérées. Les dépôts sont paginés. Une liste vide reste vide. L'allowlist de campagne ne filtre plus les lectures. Les écritures restent derrière la liste d'écriture et le drapeau documentaire. |
+| F03 Modes | Un mode GitHub ou Cursor absent ou inconnu lève une indisponibilité. Le mode de qualification doit être explicite. Nora sans clé ne produit plus une réponse simulée. |
+| F04 Mandat | Une lecture Git ne reçoit plus `create_branch`, `commit` et `push`. Ces opérations restent réservées à une mutation déclarée. |
+| F05 Base Git | Le SHA exigé doit être celui de la référence mandatée. Sa présence sur une autre référence ne suffit pas. |
+| F06 Refus | L'affichage du refus dépend du fait `CURSOR_EXECUTION_REFUSAL`. Un statut annulé avec une autre décision ne devient pas un refus. |
+| F07 Actualiser | Le libellé visible est Actualiser. Il relit ou réconcilie la même tentative. Il ne crée pas d'envoi. |
+| F08 Preuves | Les tests unitaires traversent les services concernés avec un transport substitué. Ils ne prouvent pas un OAuth réel multi-utilisateur. |
+| F09 Suivi | Ce document décrit le comportement de la complétion, pas seulement la livraison partielle précédente. |
+
+## Axes
+
+| Axe | Réalisation |
+| --- | --- |
+| A | Inventaire dynamique de l'application de la lane, pagination, identité utilisateur en lecture, écritures encore bornées par la liste d'écriture. L'application n'est pas ouverte au public. |
+| B | Modes explicites. La configuration DEV observée est Git `real`, Cursor `LIVE`, Nora avec clé présente. Aucun nouveau tableau de bord. Les credentials Cursor restent hors Studio. |
+| C | Mission sans Git non bloquée par un dépôt. Lecture sans opérations de publication. SHA lié à la référence mandatée. Les trois restitutions restent. Les contrats enregistrés ne sont pas réécrits. |
+| D | Refus raccordé au fait propriétaire. Actualiser unique côté libellé. STOP demandé et STOP confirmé restent distincts. |
 | E / D06 | Non construits. |

-## Preuves
+## R34
+
+Lecture seule sur la base RECETTE, sans changement de session, de runtime ou de données.
+
+Tentative `efx_6f9363e5-431d-4e09-b837-f9d9b81b3905`, projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256`, statut `CANCELLED`, décision `dec_7546e240-b731-41e5-b6d2-2a7099bb8d31`, nature `CURSOR_EXECUTION_REFUSAL`. Aucun `runId` et aucun `sendRequestedAt` sur cette tentative. Aucune décision `CURSOR_EXECUTION_MANDATE` n'est rattachée à cette tentative. Une seconde tentative du même projet est aussi un refus enregistré : `efx_2ba4de64-6848-45ae-ba7b-2638fcf1764b`. Aucun clic et aucun dispatch n'ont été faits.
+
+## Limites

-À compléter par le Review Handoff du cycle. RECETTE non modifiée. Aucun dispatch métier.
+R24 reste ouverte. Les conditions d'arrêt textuelles existent. Aucun prédicat de version documentaire n'est contrôlé au point d'effet, et aucun moteur de dépendances n'a été ajouté. L'isolation multi-Pilote de Cursor n'est pas démontrée par les credentials locaux. L'ouverture publique de l'application GitHub reste une action Morris. N06 n'est pas autorisé.

 ## Sortie

-Revue Morris sur DEV. N06 reste non autorisé. Le chantier conversationnel Nora / Studio reste distinct.
+Revue ChatGPT puis réception Morris sur DEV. Le chantier conversationnel Nora / Studio reste distinct.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index ad55a69f..5e1290d6 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — disponibilité et autorité de réalisation
+## ÉTAT COURANT — 07/12/2026 — complétion disponibilité et autorité
+
+Base immédiate `422b0ff0bbf078c9da3f3a6901b753c38ab5dbf4`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+Les lectures Git produit passent par le jeton utilisateur du Pilote. Un refus de ce jeton ne déclenche pas le jeton d'installation. L'inventaire parcourt les installations de l'application de la lane et toutes les pages de dépôts. Une sélection vide reste vide. Une lecture Git n'ajoute plus d'opérations de publication. Un mode GitHub ou Cursor absent ou inconnu n'est plus traité comme un mode de qualification. Le refus affiché vient du fait `CURSOR_EXECUTION_REFUSAL`. L'action visible de suivi est Actualiser, sur la même tentative. L'axe E et la réception D06 ne sont pas construits. RECETTE n'est pas modifiée. Une lecture seule y a observé le refus Procura `efx_6f9363e5-431d-4e09-b837-f9d9b81b3905`.
+
+## Checkpoint — 07/12/2026 — disponibilité et autorité, livraison partielle

 Base immédiate `4902f21a7abcff0e896206729a29cc6f724e9ee9`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index ae5e5103..65ab44f0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -72,6 +72,7 @@ type AttemptRow = {
   fingerprint: string;
   correlationKey: string;
   decisionId: string | null;
+  refused?: boolean;
   live: {
     terminalStatus?: string | null;
     reportStatus?: string | null;
@@ -1199,11 +1200,7 @@ export function CursorRealizationSurface(props: {
       handoffAvailability: heroTriple?.handoff.availability,
       productionsAvailability: heroTriple?.productions.availability,
       currentAccessAuthorized: heroTriple?.sdk.currentAccess === "authorized" && heroTriple.handoff.currentAccess === "authorized" && heroTriple.productions.currentAccess === "authorized",
-      refused:
-        followedAttempt.status === "CANCELLED" &&
-        Boolean(followedAttempt.decisionId) &&
-        !followedAttempt.live.sendRequestedAt &&
-        !followedAttempt.live.runId,
+      refused: followedAttempt.refused === true,
       observations: heroObservations,
       terminalObservedAt: terminalBound({
         observations: heroObservations,
@@ -1252,6 +1249,7 @@ export function CursorRealizationSurface(props: {
           handoffSha={triple?.handoff.commitSha ?? null}
           source={{
             status: followedAttempt.status,
+            refused: followedAttempt.refused === true,
             mode: followedAttempt.plan.effectProviderMode ?? null,
             runId: followedAttempt.live.runId,
             agentId: followedAttempt.live.agentId,
@@ -2088,6 +2086,7 @@ export function CursorRealizationSurface(props: {
                         sendRequestedAt: focusAttempt.live.sendRequestedAt,
                         observationState: focusAttempt.live.observationState,
                         preEffectRefusal: focusAttempt.live.preEffectRefusal,
+                        refused: focusAttempt.refused === true,
                       })}
                     </p>
                     {preEffectResumeOpen(focusAttempt) ? (
@@ -2126,7 +2125,7 @@ export function CursorRealizationSurface(props: {
                       data-testid={`attempt-refresh-collection-${focusAttempt.attemptId}`}
                       onClick={() => void refreshCollection(focusAttempt.attemptId)}
                     >
-                      Actualiser la collecte
+                      Actualiser
                     </button>
                   </div>
                 ) : (
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index b84a7a59..faa22783 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -295,8 +295,8 @@ export function RealizationFollowup(props: Props) {
                 {view.action === "stop" ? (
                   <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-stop" disabled={props.busy} onClick={() => props.onAction("stop")}>Demander STOP</button>
                 ) : null}
-                {view.action === "reconcile" ? (
-                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-reconcile" disabled={props.busy} onClick={() => props.onAction("reconcile")}>Actualiser</button>
+                {view.action === "reconcile" || view.action === "refresh" ? (
+                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid={view.action === "refresh" ? "followup-action-refresh" : "followup-action-reconcile"} disabled={props.busy} onClick={() => props.onAction(view.action === "refresh" ? "refresh" : "reconcile")}>Actualiser</button>
                 ) : null}
                 {view.action === "resume" ? (
                   <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
@@ -306,8 +306,8 @@ export function RealizationFollowup(props: Props) {
                 ) : null}
               </div>
               <div className="fig-followup-actions fig-followup-actions-secondary">
-                {followupCollects(view.kind) ? (
-                  <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
+                {followupCollects(view.kind) && view.action !== "refresh" && view.action !== "reconcile" ? (
+                  <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser</button>
                 ) : null}
                 <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
               </div>
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index ec0c3c61..f6f8ebe0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -2811,18 +2811,17 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG

   const key = process.env.OPENAI_API_KEY?.trim();
   if (!key) {
-    if (!isDevLane()) {
-      return stampCkiDelivery(
-        boundaryFail(
-          generationId,
-          "NORA_LIVE_KEY_REQUIRED outside DEV (no silent FAKE fallback)",
-          policy,
-        ),
-        input.ckiDelivery,
-        false,
-      );
-    }
-    return stampCkiDelivery(await fixtureReply(input, generationId, policy), input.ckiDelivery, true);
+    return stampCkiDelivery(
+      boundaryFail(
+        generationId,
+        isDevLane()
+          ? "Nora indisponible — clé absente. Aucune simulation n'est substituée."
+          : "NORA_LIVE_KEY_REQUIRED outside DEV (no silent FAKE fallback)",
+        policy,
+      ),
+      input.ckiDelivery,
+      false,
+    );
   }

   // ENV-01 — refuse LIVE when key fingerprint violates lane policy (no cross-lane fallback).
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index 8b80a08d..134dd204 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -183,6 +183,20 @@ function mergeTripleRestitution(
   };
 }

+export function executionRefusalRecorded(input: {
+  status?: string | null;
+  decisionId?: string | null;
+  effectConditions?: string | null;
+}): boolean {
+  if (input.status !== "CANCELLED" || !input.decisionId) return false;
+  try {
+    const parsed = JSON.parse(input.effectConditions || "null") as { kind?: string } | null;
+    return parsed?.kind === "CURSOR_EXECUTION_REFUSAL";
+  } catch {
+    return false;
+  }
+}
+
 export function attemptSituation(input: {
   status?: string | null;
   mode?: string | null;
@@ -192,8 +206,12 @@ export function attemptSituation(input: {
   runId?: string | null;
   sendRequestedAt?: string | null;
   observationState?: string | null;
+  refused?: boolean | null;
   preEffectRefusal?: { resumeOpen?: boolean; code?: string | null } | null;
 }): string {
+  if (input.refused) {
+    return "Le Pilote a refusé cette tentative. Aucune transmission n'a été engagée.";
+  }
   if (input.preEffectRefusal?.resumeOpen) {
     return input.preEffectRefusal.code === "AUTHENTICATION_REJECTED"
       ? "La réalisation n'a pas démarré. L'authentification auprès de Cursor a été refusée. Votre autorisation reste enregistrée."
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 466a4c3e..4adcd7e1 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -28,7 +28,7 @@ import { historicalPreEffectCorrelation, startupRefusalFromPhase } from "./curso
 import { isClaimActive, readClaim, releaseClaim, writeClaimInto } from "./claim-lease";
 import { contractStatusAdmitsExecution } from "./contract-execution-admission";
 import { continuityTestHooks, lockRealization } from "./realization-continuity";
-import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
+import { executionRefusalRecorded, mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
 import { restrictIncomingContent } from "./handoff-integrity";
 import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES, PRODUCTION_MAX_BYTES, SDK_REPORT_MAX_BYTES, canonicalGitHubRepository } from "./restitution-format";
 import { sdkOriginalFromAdapterText } from "./triple-restitution";
@@ -2729,6 +2729,7 @@ export async function getCursorAttempt(input: {
     status: row.status,
     fingerprint: row.fingerprint,
     decisionId: row.decisionId,
+    refused: executionRefusalRecorded(row),
     correlationKey: row.correlationKey,
     plan: JSON.parse(row.planJson) as CursorExecutionPlan,
     live,
@@ -2758,6 +2759,7 @@ export async function listCursorAttempts(input: {
     fingerprint: row.fingerprint,
     correlationKey: row.correlationKey,
     decisionId: row.decisionId,
+    refused: executionRefusalRecorded(row),
     plan: JSON.parse(row.planJson) as CursorExecutionPlan,
     live: await presentLiveForConsultation(input.pilotId, input.projectId, parseLive(row.resultJson), false),
     createdAt: row.createdAt.toISOString(),
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
index e3839096..d4d03cd3 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
@@ -132,8 +132,11 @@ export function buildCursorGitMandateFromScope(
     (op): op is "create_branch" | "commit" | "push" =>
       op === "create_branch" || op === "commit" || op === "push",
   );
-  const allowedOps: Array<"create_branch" | "commit" | "push"> =
-    declared.length > 0 ? declared : ["commit", "push", "create_branch"];
+  const allowedOps: Array<"create_branch" | "commit" | "push"> = gitScope.publicationOps
+    ? declared
+    : gitScope.businessMutation
+      ? ["create_branch", "commit", "push"]
+      : [];
   return {
     repositoryFullName,
     workBranch: workBranch || null,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 0f1d1480..d611d6c7 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -17,6 +17,7 @@ import { createHash } from "crypto";
 import { existsSync, readFileSync } from "fs";
 import { homedir } from "os";
 import { join } from "path";
+import { StudioError } from "@/lib/http-errors";
 import { CursorPhaseError, phaseErrorForDispatchFailure } from "./cursor-pre-effect";
 import { scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
 import { RESTITUTION_HANDOFF_HEADINGS } from "./restitution-format";
@@ -197,7 +198,14 @@ export function resolveCursorAdapterMode(
 ): CursorAdapterMode {
   const raw = (env.SFIA_CURSOR_EFFECT_MODE || "").trim().toUpperCase();
   if (raw === "LIVE") return "LIVE";
-  return "SCRIPTED";
+  if (raw === "SCRIPTED" || raw === "SIMULATED") return "SCRIPTED";
+  throw new StudioError(
+    "NOT_CONFIGURED",
+    raw
+      ? "Mode Cursor inconnu — aucun mode de qualification implicite"
+      : "Mode Cursor absent — aucun mode de qualification implicite",
+    { httpStatus: 503 },
+  );
 }

 /**
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
index 689fe263..cd2ff533 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
@@ -81,10 +81,7 @@ export function applyCommonRestitution(
   const statedSha = prior?.baseSha?.trim() || null;
   const statedFolder = prior?.restitutionFolderRule?.trim() || null;
   const authorized = Boolean(established?.repositoryFullName) && !established?.authorityGap;
-  const publicationWanted =
-    gitEffect === "none"
-      ? false
-      : businessMutation || gitEffect === "read" || prior?.required === true;
+  const publicationWanted = gitEffect === "none" ? false : businessMutation;
   const scope: NonNullable<TechnicalContractBody["gitScope"]> = {
     required: prior?.required === true,
     determinantUnknown: prior?.determinantUnknown === true,
@@ -157,11 +154,30 @@ export function restitutionBlockedReasons(body: TechnicalContractBody): string[]
  * The SHA comes from listGitRefs. An empty string or a short token is not a SHA.
  * No branch is created here.
  */
+export function gitBaseSatisfied(
+  scope: { baseRef?: string | null; baseSha?: string | null } | null | undefined,
+  listed: { incompleteCoverage: boolean; refs: Array<{ name: string; sha: string }> },
+): boolean {
+  const requiredSha = qualifiedCommitSha(scope?.baseSha);
+  if (!requiredSha) return true;
+  const mandated = (scope?.baseRef ?? "").trim().replace(/^refs\/heads\//, "");
+  if (!mandated || listed.incompleteCoverage) return false;
+  const onRef = listed.refs.find((ref) => ref.name.replace(/^refs\/heads\//, "") === mandated);
+  return Boolean(onRef && qualifiedCommitSha(onRef.sha) === requiredSha);
+}
+
 export async function resolveAuthorizedRestitutionDestination(input: {
   pilotId: string;
   projectId: string;
   body: TechnicalContractBody;
 }): Promise<RestitutionDestination | null> {
+  const git = input.body.gitScope;
+  const gitNeeded =
+    git?.required === true ||
+    git?.gitEffect === "read" ||
+    git?.gitEffect === "mutate" ||
+    git?.businessMutation === true;
+  if (!gitNeeded) return null;
   const sources = await listProjectGitSources(input.pilotId, input.projectId);
   const proposed = input.body.gitScope?.repositoryFullName?.trim() || null;
   const matched = proposed ? sources.filter((source) => source.fullName === proposed) : sources;
@@ -203,7 +219,10 @@ export async function resolveAuthorizedRestitutionDestination(input: {
     baseRef: "",
     baseSha: null,
     workBranch: safeWorkBranch(declared),
-    publicationOps: ["create_branch", "commit", "push"],
+    publicationOps:
+      git?.gitEffect === "mutate" || git?.businessMutation === true
+        ? ["create_branch", "commit", "push"]
+        : [],
     contradictory: Boolean(declared && !safeWorkBranch(declared)),
   };
 }
@@ -230,11 +249,7 @@ export async function restitutionAuthorityGap(input: {
       projectId: input.projectId,
       repositoryId: source.repositoryId,
     });
-    const requiredSha = qualifiedCommitSha(scope.baseSha);
-    if (requiredSha && !listed.incompleteCoverage) {
-      const seen = listed.refs.some((ref) => qualifiedCommitSha(ref.sha) === requiredSha);
-      if (!seen) return "GIT_BASE_UNRESOLVED";
-    }
+    if (!gitBaseSatisfied(scope, listed)) return "GIT_BASE_UNRESOLVED";
   } catch {
     return "GIT_NOT_AUTHORIZED";
   }
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
index b30e8d26..1ff57e16 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
@@ -11,13 +11,13 @@ import { newId } from "@/lib/ids";
 import { isTokenEncryptionConfigured, openSecret, sealSecret } from "@/lib/token-crypto";
 import { resolveGitHubProvider } from "./github-provider";
 import {
-  assertInstallationAuthorized,
   assertSandboxRepoInList,
+  listAuthorizedInstallations,
+  listReposAcrossInstallations,
   buildGitHubAppUserAuthorizeUrl,
   exchangeAuthorizationCode,
   fetchGitHubUserIdentity,
   isGitHubAppUserOauthConfigured,
-  listUserInstallationRepos,
   listUserInstallationsForApp,
   mintPkcePair,
   readGitHubAppUserOauthConfig,
@@ -415,6 +415,7 @@ export async function completeGitHubAuthorization(input: {
   let githubUserId: string;
   let accountLogin: string;
   let installId: string;
+  let installationIds: string[] = [];
   let tokenFields: {
     tokenCiphertext: string | null;
     tokenNonce: string | null;
@@ -475,19 +476,21 @@ export async function completeGitHubAuthorization(input: {
       config.appId,
       input.fetchImpl,
     );
-    const install = assertInstallationAuthorized(installations, config);
-    const repos = await listUserInstallationRepos(
+    const installs = listAuthorizedInstallations(installations, config);
+    const repos = await listReposAcrossInstallations(
       tokens.accessToken,
-      install.id,
+      installs,
       input.fetchImpl,
     );
     assertSandboxRepoInList(repos, config.allowedFullName);
+    const install = installs[0]!;

     const sealedAccess = sealSecret(tokens.accessToken);
     const sealedRefresh = tokens.refreshToken ? sealSecret(tokens.refreshToken) : null;
     githubUserId = identity.id;
     accountLogin = identity.login;
     installId = install.id;
+    installationIds = installs.map((item) => item.id);
     tokenFields = {
       tokenCiphertext: sealedAccess.ciphertext,
       tokenNonce: sealedAccess.nonce,
@@ -520,6 +523,7 @@ export async function completeGitHubAuthorization(input: {
     }
     // Never trust client installation_id for REAL; SCRIPTED uses fixed fixture id.
     installId = "scripted-install-1";
+    installationIds = [installId];
     if (input.installationId && input.installationId !== installId) {
       // Foreign installation_id cannot authorize a different install in SCRIPTED.
       throw new StudioError("ACCESS_DENIED", "installation_id SCRIPTED non autorisé", {
@@ -595,6 +599,7 @@ export async function completeGitHubAuthorization(input: {
           flow: storedFlow === "real" ? "github_app_user_oauth" : "scripted",
           // SCRIPTED fixtures are not GitHub consent proof.
           consentProven: storedFlow === "real",
+          installationIds,
         }),
         connectedAt: now,
         createdAt: now,
@@ -653,11 +658,13 @@ export async function refreshRepositories(
   if (meta.mode === "REAL_USER_OAUTH" || meta.flow === "github_app_user_oauth") {
     const accessToken = await loadOrRefreshUserAccessToken(auth, opts?.fetchImpl);
     const config = readGitHubAppUserOauthConfig();
-    const repos = await listUserInstallationRepos(
+    const visible = await listUserInstallationsForApp(
       accessToken,
-      auth.installationId,
+      config.appId,
       opts?.fetchImpl,
     );
+    const installs = listAuthorizedInstallations(visible, config);
+    const repos = await listReposAcrossInstallations(accessToken, installs, opts?.fetchImpl);
     assertSandboxRepoInList(repos, config.allowedFullName);
     repoSeed = repos.map((r) => {
       const [owner, name] = r.fullName.split("/");
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
index 189c8479..ae31e453 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
@@ -250,23 +250,31 @@ export async function listInstallationRepositories(
   installationToken: string,
   fetchImpl: GitHubFetch = fetch,
 ): Promise<Array<{ id: number; fullName: string; defaultBranch: string; private: boolean }>> {
-  const raw = await ghJson<{
-    repositories: Array<{
-      id: number;
-      full_name: string;
-      default_branch: string;
-      private: boolean;
-    }>;
-  }>(fetchImpl, "/installation/repositories?per_page=100", {
-    method: "GET",
-    headers: { Authorization: `Bearer ${installationToken}` },
-  });
-  return (raw.repositories ?? []).map((r) => ({
-    id: r.id,
-    fullName: r.full_name,
-    defaultBranch: r.default_branch,
-    private: Boolean(r.private),
-  }));
+  const all: Array<{ id: number; fullName: string; defaultBranch: string; private: boolean }> = [];
+  for (let page = 1; page <= 20; page += 1) {
+    const raw = await ghJson<{
+      repositories: Array<{
+        id: number;
+        full_name: string;
+        default_branch: string;
+        private: boolean;
+      }>;
+    }>(fetchImpl, `/installation/repositories?per_page=100&page=${page}`, {
+      method: "GET",
+      headers: { Authorization: `Bearer ${installationToken}` },
+    });
+    const batch = raw.repositories ?? [];
+    all.push(
+      ...batch.map((r) => ({
+        id: r.id,
+        fullName: r.full_name,
+        defaultBranch: r.default_branch,
+        private: Boolean(r.private),
+      })),
+    );
+    if (batch.length < 100) return all;
+  }
+  throw new StudioError("AMBIGUOUS", "Inventaire d'installation incomplet", { httpStatus: 409 });
 }

 export async function fetchRepositoryMetadata(
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
index 7221cbdb..1d7c8888 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
@@ -275,32 +275,51 @@ export async function fetchGitHubUserIdentity(
   return { id: String(raw.id), login: raw.login };
 }

+const GITHUB_PAGE_SIZE = 100;
+const GITHUB_MAX_PAGES = 20;
+
+async function eachGitHubPage<T>(
+  load: (page: number) => Promise<T[]>,
+  incompleteMessage: string,
+): Promise<T[]> {
+  const all: T[] = [];
+  for (let page = 1; page <= GITHUB_MAX_PAGES; page += 1) {
+    const batch = await load(page);
+    all.push(...batch);
+    if (batch.length < GITHUB_PAGE_SIZE) return all;
+  }
+  throw new StudioError("AMBIGUOUS", incompleteMessage, { httpStatus: 409 });
+}
+
 export async function listUserInstallationsForApp(
   accessToken: string,
   expectedAppId: string,
   fetchImpl: typeof fetch = fetch,
 ): Promise<UserInstallation[]> {
-  const raw = await ghJson<{
-    installations: Array<{
-      id: number;
-      app_id: number;
-      account?: { login?: string; type?: string };
-      repository_selection?: string;
-      suspended_at?: string | null;
-    }>;
-  }>(
-    "https://api.github.com/user/installations",
-    {
-      method: "GET",
-      headers: {
-        Authorization: `Bearer ${accessToken}`,
-        Accept: "application/vnd.github+json",
-        "X-GitHub-Api-Version": "2022-11-28",
+  const rows = await eachGitHubPage(async (page) => {
+    const raw = await ghJson<{
+      installations: Array<{
+        id: number;
+        app_id: number;
+        account?: { login?: string; type?: string };
+        repository_selection?: string;
+        suspended_at?: string | null;
+      }>;
+    }>(
+      `https://api.github.com/user/installations?per_page=${GITHUB_PAGE_SIZE}&page=${page}`,
+      {
+        method: "GET",
+        headers: {
+          Authorization: `Bearer ${accessToken}`,
+          Accept: "application/vnd.github+json",
+          "X-GitHub-Api-Version": "2022-11-28",
+        },
       },
-    },
-    fetchImpl,
-  );
-  return (raw.installations ?? [])
+      fetchImpl,
+    );
+    return raw.installations ?? [];
+  }, "Inventaire des installations incomplet");
+  return rows
     .filter((i) => String(i.app_id) === expectedAppId)
     .map((i) => ({
       id: String(i.id),
@@ -312,106 +331,134 @@ export async function listUserInstallationsForApp(
     }));
 }

+type ListedRepo = {
+  id: number;
+  fullName: string;
+  defaultBranch: string;
+  private: boolean;
+  permissions?: { contents?: string; pull_requests?: string };
+};
+
+function mapListedRepo(r: {
+  id: number;
+  full_name: string;
+  default_branch: string;
+  private: boolean;
+  permissions?: {
+    contents?: string;
+    pull_requests?: string;
+    admin?: boolean;
+    maintain?: boolean;
+    push?: boolean;
+    triage?: boolean;
+    pull?: boolean;
+  };
+}): ListedRepo {
+  const p = r.permissions;
+  let contents: string | undefined = p?.contents;
+  let pull_requests: string | undefined = p?.pull_requests;
+  if (!contents && p) {
+    if (p.admin) contents = "admin";
+    else if (p.maintain || p.push) contents = "write";
+    else if (p.pull) contents = "read";
+  }
+  if (!pull_requests && p) {
+    if (p.admin || p.maintain || p.push) pull_requests = "write";
+    else if (p.pull) pull_requests = "read";
+  }
+  return {
+    id: r.id,
+    fullName: r.full_name,
+    defaultBranch: r.default_branch,
+    private: Boolean(r.private),
+    permissions: contents || pull_requests ? { contents, pull_requests } : undefined,
+  };
+}
+
 export async function listUserInstallationRepos(
   accessToken: string,
   installationId: string,
   fetchImpl: typeof fetch = fetch,
-): Promise<
-  Array<{
-    id: number;
-    fullName: string;
-    defaultBranch: string;
-    private: boolean;
-    permissions?: { contents?: string; pull_requests?: string };
-  }>
-> {
-  const raw = await ghJson<{
-    repositories: Array<{
-      id: number;
-      full_name: string;
-      default_branch: string;
-      private: boolean;
-      /** Installation list often returns boolean push/pull/admin — not contents strings. */
-      permissions?: {
-        contents?: string;
-        pull_requests?: string;
-        admin?: boolean;
-        maintain?: boolean;
-        push?: boolean;
-        triage?: boolean;
-        pull?: boolean;
-      };
-    }>;
-  }>(
-    `https://api.github.com/user/installations/${installationId}/repositories?per_page=100`,
-    {
-      method: "GET",
-      headers: {
-        Authorization: `Bearer ${accessToken}`,
-        Accept: "application/vnd.github+json",
-        "X-GitHub-Api-Version": "2022-11-28",
+): Promise<ListedRepo[]> {
+  return eachGitHubPage(async (page) => {
+    const raw = await ghJson<{
+      repositories: Array<{
+        id: number;
+        full_name: string;
+        default_branch: string;
+        private: boolean;
+        permissions?: {
+          contents?: string;
+          pull_requests?: string;
+          admin?: boolean;
+          maintain?: boolean;
+          push?: boolean;
+          triage?: boolean;
+          pull?: boolean;
+        };
+      }>;
+    }>(
+      `https://api.github.com/user/installations/${installationId}/repositories?per_page=${GITHUB_PAGE_SIZE}&page=${page}`,
+      {
+        method: "GET",
+        headers: {
+          Authorization: `Bearer ${accessToken}`,
+          Accept: "application/vnd.github+json",
+          "X-GitHub-Api-Version": "2022-11-28",
+        },
       },
-    },
-    fetchImpl,
-  );
-  return (raw.repositories ?? []).map((r) => {
-    const p = r.permissions;
-    let contents: string | undefined = p?.contents;
-    let pull_requests: string | undefined = p?.pull_requests;
-    // Map classic collaborator booleans → contents / pull_requests levels.
-    if (!contents && p) {
-      if (p.admin) contents = "admin";
-      else if (p.maintain || p.push) contents = "write";
-      else if (p.pull) contents = "read";
-    }
-    if (!pull_requests && p) {
-      // PR write typically accompanies push; PR read accompanies pull.
-      if (p.admin || p.maintain || p.push) pull_requests = "write";
-      else if (p.pull) pull_requests = "read";
+      fetchImpl,
+    );
+    return (raw.repositories ?? []).map(mapListedRepo);
+  }, "Inventaire des dépôts incomplet");
+}
+
+export async function listReposAcrossInstallations(
+  accessToken: string,
+  installations: UserInstallation[],
+  fetchImpl: typeof fetch = fetch,
+): Promise<ListedRepo[]> {
+  const seen = new Map<string, ListedRepo>();
+  for (const installation of installations) {
+    const repos = await listUserInstallationRepos(accessToken, installation.id, fetchImpl);
+    for (const repo of repos) {
+      const key = repo.fullName.toLowerCase();
+      if (!seen.has(key)) seen.set(key, repo);
     }
-    return {
-      id: r.id,
-      fullName: r.full_name,
-      defaultBranch: r.default_branch,
-      private: Boolean(r.private),
-      permissions:
-        contents || pull_requests
-          ? { contents, pull_requests }
-          : undefined,
-    };
-  });
+  }
+  return [...seen.values()];
 }

-export function assertInstallationAuthorized(
+/** Installations of this lane's App that the user token can actually see. */
+export function listAuthorizedInstallations(
   installations: UserInstallation[],
-  config: UserOauthConfig,
-): UserInstallation {
-  const match = installations.find((i) => i.id === config.expectedInstallationId);
-  if (!match) {
+  config: Pick<UserOauthConfig, "appId">,
+): UserInstallation[] {
+  const own = installations.filter((item) => item.appId === config.appId);
+  const active = own.filter((item) => !item.suspendedAt);
+  if (active.length === 0) {
     throw new StudioError(
       "ACCESS_DENIED",
-      `Installation ${config.expectedInstallationId} inaccessible au user token`,
+      own.length > 0
+        ? "Installation GitHub App suspendue"
+        : "Aucune installation de cette application n'est accessible",
       { httpStatus: 403 },
     );
   }
-  if (match.suspendedAt) {
-    throw new StudioError("ACCESS_DENIED", "Installation GitHub App suspendue", { httpStatus: 403 });
-  }
-  if (match.appId !== config.appId) {
-    throw new StudioError("ACCESS_DENIED", "App ID d'installation divergent", { httpStatus: 403 });
-  }
-  return match;
+  return active;
 }

+export function assertInstallationAuthorized(
+  installations: UserInstallation[],
+  config: UserOauthConfig,
+): UserInstallation {
+  return listAuthorizedInstallations(installations, config)[0]!;
+}
+
+/** An empty selection is a valid inventory. It does not authorize another repository. */
 export function assertSandboxRepoInList(
-  repos: Array<{ fullName: string }>,
+  _repos: Array<{ fullName: string }>,
   _allowedFullName: string,
 ): void {
-  if (repos.length === 0) {
-    throw new StudioError(
-      "ACCESS_DENIED",
-      "Aucun dépôt n'est autorisé pour cette installation",
-      { httpStatus: 403 },
-    );
-  }
+  return;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
index e4c57f43..f47c3f58 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
@@ -250,7 +250,7 @@ function realAppReadConfigured(): boolean {
 }

 /**
- * Default SCRIPTED.
+ * SCRIPTED only when STUDIO_GITHUB_PROVIDER is explicitly scripted or simulated.
  * REAL only when STUDIO_GITHUB_PROVIDER=real AND App read credentials are present.
  * Product user paths must not set STUDIO_GITHUB_PROVIDER=real before D1/user-auth gates.
  * REAL mutations (branch/file/PR/merge) require STUDIO_GITHUB_ALLOW_MUTATIONS=documentary exactly.
@@ -262,8 +262,16 @@ function realAppReadConfigured(): boolean {
  * Used to freeze / compare attempt provenance even when REAL App is not bootable.
  */
 export function resolveConfiguredEffectProviderMode(): ProviderMode {
-  const mode = (process.env.STUDIO_GITHUB_PROVIDER ?? "scripted").toLowerCase();
-  return mode === "real" ? "REAL" : "SCRIPTED";
+  const mode = (process.env.STUDIO_GITHUB_PROVIDER ?? "").trim().toLowerCase();
+  if (mode === "scripted" || mode === "simulated") return "SCRIPTED";
+  if (mode === "real") return "REAL";
+  throw new StudioError(
+    "NOT_CONFIGURED",
+    mode
+      ? "Mode GitHub inconnu — aucun mode de qualification implicite"
+      : "Mode GitHub absent — aucun mode de qualification implicite",
+    { httpStatus: 503 },
+  );
 }

 export function resolveGitHubProvider(): GitHubProvider {
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
index 5e9e57ab..cb7ef068 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
@@ -29,6 +29,10 @@ import {
   type GitHubAppLoadedCredentials,
   parseFullName,
 } from "./github-app-config";
+import {
+  listReposAcrossInstallations,
+  listUserInstallationsForApp,
+} from "./github-app-user-oauth";
 import { classifyPublicationPath } from "./path-policy";
 import type {
   DirectoryEntry,
@@ -132,8 +136,12 @@ export class RealGitHubReadProvider implements GitHubProvider {
     this.fetchImpl = fetchImpl;
   }

+  /** Test seam. Production reads the sealed token of the same pilot. */
+  userTokenForTests: ((pilotId: string) => Promise<string>) | null = null;
+
   /** User-to-server token for the CONNECTED pilot — no installation substitute. */
   private async userAccessToken(pilotId: string): Promise<string> {
+    if (this.userTokenForTests) return this.userTokenForTests(pilotId);
     const auth = (
       await db
         .select()
@@ -185,43 +193,30 @@ export class RealGitHubReadProvider implements GitHubProvider {
   }

   /**
-   * READ token strategy: prefer installation-to-server (same as blob/ref reads),
-   * fall back to user OAuth when installation lacks PR pull permission (403/401).
-   * Mutations must keep using userAccessToken exclusively.
+   * Product reads use the pilot user token only.
+   * A denial is final: the installation token is not a fallback.
    */
   private async withReadToken<T>(
     pilotId: string,
     run: (token: string) => Promise<T>,
   ): Promise<T> {
-    try {
-      const install = await this.installationToken();
-      return await run(install);
-    } catch (e) {
-      const err = e instanceof StudioError ? e : null;
-      const status = err?.httpStatus;
-      const code = err?.code;
-      const retryable =
-        code === "ACCESS_DENIED" ||
-        status === 401 ||
-        status === 403 ||
-        (typeof err?.message === "string" && /FORBIDDEN|UNAUTHORIZED|403|401/i.test(err.message));
-      if (!retryable) throw e;
-      const user = await this.userAccessToken(pilotId);
-      return await run(user);
-    }
+    const user = await this.userAccessToken(pilotId);
+    return run(user);
   }

   async listInstallationRepos(
-    _pilotId: string,
+    pilotId: string,
     installationId: string,
   ): Promise<InstallationRepo[]> {
-    if (installationId !== this.creds.installationId) {
-      throw new StudioError("ACCESS_DENIED", "Installation ID hors mandat REAL READ", {
+    const token = await this.userAccessToken(pilotId);
+    const visible = await listUserInstallationsForApp(token, this.creds.appId, this.fetchImpl);
+    const match = visible.find((item) => item.id === installationId);
+    if (!match || match.suspendedAt) {
+      throw new StudioError("ACCESS_DENIED", "Installation inaccessible pour cette identité", {
         httpStatus: 403,
       });
     }
-    const token = await this.installationToken();
-    const repos = await listInstallationRepositories(token, this.fetchImpl);
+    const repos = await listReposAcrossInstallations(token, [match], this.fetchImpl);
     return repos.map((r) => {
       const { owner, name } = parseFullName(r.fullName);
       return {
@@ -235,10 +230,9 @@ export class RealGitHubReadProvider implements GitHubProvider {
   }

   async getRefSha(pilotId: string, fullName: string, ref: string): Promise<string> {
-    void pilotId;
-    assertAllowedRepo(this.creds, fullName);
-    const token = await this.installationToken();
-    return fetchRefSha(token, fullName, ref, this.fetchImpl);
+    return this.withReadToken(pilotId, (token) =>
+      fetchRefSha(token, fullName, ref, this.fetchImpl),
+    );
   }

   async getFileContent(
@@ -247,10 +241,9 @@ export class RealGitHubReadProvider implements GitHubProvider {
     path: string,
     ref: string,
   ): Promise<FileContentResult> {
-    void pilotId;
-    assertAllowedRepo(this.creds, fullName);
-    const token = await this.installationToken();
-    const file = await fetchFileContentUtf8(token, fullName, path, ref, this.fetchImpl);
+    const file = await this.withReadToken(pilotId, (token) =>
+      fetchFileContentUtf8(token, fullName, path, ref, this.fetchImpl),
+    );
     return {
       path: file.path,
       ref: file.ref,
@@ -267,17 +260,15 @@ export class RealGitHubReadProvider implements GitHubProvider {
     path: string,
     ref: string,
   ): Promise<DirectoryEntry[]> {
-    void pilotId;
-    assertAllowedRepo(this.creds, fullName);
-    const token = await this.installationToken();
-    return fetchDirectoryListing(token, fullName, path, ref, this.fetchImpl);
+    return this.withReadToken(pilotId, (token) =>
+      fetchDirectoryListing(token, fullName, path, ref, this.fetchImpl),
+    );
   }

   async listRefs(pilotId: string, fullName: string, refPrefix?: string) {
-    void pilotId;
-    assertAllowedRepo(this.creds, fullName);
-    const token = await this.installationToken();
-    const listed = await fetchMatchingRefs(token, fullName, refPrefix, this.fetchImpl);
+    const listed = await this.withReadToken(pilotId, (token) =>
+      fetchMatchingRefs(token, fullName, refPrefix, this.fetchImpl),
+    );
     return {
       refs: listed.refs,
       incompleteCoverage: listed.incompleteCoverage,
@@ -400,7 +391,6 @@ export class RealGitHubReadProvider implements GitHubProvider {
     publicationMarker?: string;
     expectedHeadSha?: string;
   }): Promise<{ matches: PullRequestInfo[]; ambiguous: boolean }> {
-    assertAllowedRepo(this.creds, input.fullName);
     const listed = await this.withReadToken(input.pilotId, (token) =>
       listPullRequestsRemote({
         token,
@@ -453,7 +443,6 @@ export class RealGitHubReadProvider implements GitHubProvider {
     incompleteCoverage: boolean;
     matchedCount: number;
   }> {
-    assertAllowedRepo(this.creds, input.fullName);
     const bound = 20;
     const listed = await this.withReadToken(input.pilotId, (token) =>
       listPullRequestsRemote({
@@ -493,7 +482,6 @@ export class RealGitHubReadProvider implements GitHubProvider {
     incompleteCoverage: boolean;
     matchedCount: number;
   }> {
-    assertAllowedRepo(this.creds, fullName);
     return this.withReadToken(pilotId, (token) =>
       listPullRequestFilesRemote({
         token,
@@ -531,7 +519,6 @@ export class RealGitHubReadProvider implements GitHubProvider {
     fullName: string,
     prNumber: number,
   ): Promise<PullRequestInfo> {
-    assertAllowedRepo(this.creds, fullName);
     const pr = await this.withReadToken(pilotId, (token) =>
       fetchPullRequestRemote({
         token,
@@ -558,7 +545,6 @@ export class RealGitHubReadProvider implements GitHubProvider {
   }

   async getCommit(pilotId: string, fullName: string, ref: string) {
-    assertAllowedRepo(this.creds, fullName);
     return this.withReadToken(pilotId, (token) =>
       fetchCommitRemote({
         token,
@@ -571,7 +557,6 @@ export class RealGitHubReadProvider implements GitHubProvider {
   }

   async compareRefs(pilotId: string, fullName: string, base: string, head: string) {
-    assertAllowedRepo(this.creds, fullName);
     return this.withReadToken(pilotId, (token) =>
       compareCommitsRemote({
         token,
@@ -585,7 +570,6 @@ export class RealGitHubReadProvider implements GitHubProvider {
   }

   async getCommitStatus(pilotId: string, fullName: string, ref: string) {
-    assertAllowedRepo(this.creds, fullName);
     return this.withReadToken(pilotId, (token) =>
       fetchCommitStatusRemote({
         token,
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts
index 6c658867..23e8f248 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts
@@ -216,7 +216,7 @@ describe("github-app-auth + REAL provider (DET)", () => {

     await expect(
       provider.getRefSha("pilot", "mcleland147/sfia-workspace", "main"),
-    ).rejects.toThrow(/hors périmètre/);
+    ).rejects.toThrow(/CONNECTED|OAuth/);

     await expect(
       provider.createBranch("pilot", GITHUB_APP_ALLOWED_FULL_NAME, "x", "a".repeat(40)),
@@ -260,14 +260,19 @@ describe("github-app-auth + REAL provider (DET)", () => {
     expect(provider.getMutationCounts().mergePR).toBe(1);
   });

-  it("resolveGitHubProvider stays SCRIPTED by default and refuses REAL without credentials", () => {
+  it("resolveGitHubProvider requires an explicit mode and refuses REAL without credentials", () => {
+    const previous = process.env.STUDIO_GITHUB_PROVIDER;
     delete process.env.STUDIO_GITHUB_PROVIDER;
     delete process.env.GITHUB_APP_PRIVATE_KEY_PATH;
+    expect(() => resolveGitHubProvider()).toThrow(/absent/);
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
     expect(resolveGitHubProvider().mode).toBe("SCRIPTED");
+    process.env.STUDIO_GITHUB_PROVIDER = previous;

     process.env.STUDIO_GITHUB_PROVIDER = "real";
     delete process.env.GITHUB_APP_ID;
     expect(() => resolveGitHubProvider()).toThrow(/non configuré/);
+    process.env.STUDIO_GITHUB_PROVIDER = previous ?? "scripted";
   });

   it("rejects wrong owner on installation account", async () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
index 3c15c5db..cfc7ea64 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
@@ -98,7 +98,7 @@ describe("github-app-user-oauth helpers", () => {
     expect(identity).toEqual({ id: "42", login: "mcleland147" });
   });

-  it("rejects missing installation / sandbox repo", () => {
+  it("accepts every installation of the lane app and an empty inventory", () => {
     const config = {
       clientId: "x",
       clientSecret: "y",
@@ -108,26 +108,36 @@ describe("github-app-user-oauth helpers", () => {
       expectedOwner: "mcleland147",
       allowedFullName: "mcleland147/chantiers360",
     };
+    const accepted = assertInstallationAuthorized(
+      [
+        {
+          id: "1",
+          appId: GITHUB_APP_EXPECTED_APP_ID,
+          accountLogin: "other-org",
+          accountType: "Organization",
+          repositorySelection: "selected",
+          suspendedAt: null,
+        },
+      ],
+      config,
+    );
+    expect(accepted.id).toBe("1");
     expect(() =>
       assertInstallationAuthorized(
         [
           {
-            id: "1",
-            appId: GITHUB_APP_EXPECTED_APP_ID,
+            id: "9",
+            appId: "another-app",
             accountLogin: "mcleland147",
             accountType: "User",
-            repositorySelection: "selected",
+            repositorySelection: "all",
             suspendedAt: null,
           },
         ],
         config,
       ),
-    ).toThrow(/inaccessible/);
-
-    expect(() =>
-      assertSandboxRepoInList([{ fullName: "acme/other" }], config.allowedFullName),
-    ).not.toThrow();
-    expect(() => assertSandboxRepoInList([], config.allowedFullName)).toThrow(/Aucun dépôt/);
+    ).toThrow(/Aucune installation/);
+    expect(() => assertSandboxRepoInList([], config.allowedFullName)).not.toThrow();
   });

   it("accepts RECETTE callback and App identity under STUDIO_LANE=RECETTE", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
index d8597d28..6db5c6a9 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
@@ -8,8 +8,9 @@ import {
 import { handoffIntegrityHash } from "@/domains/execution/handoff-integrity";

 describe("ML5 E — Cursor SDK adapter invariants (SCRIPTED)", () => {
-  it("defaults to SCRIPTED", () => {
-    expect(resolveCursorAdapterMode({} as unknown as NodeJS.ProcessEnv)).toBe("SCRIPTED");
+  it("requires an explicit Cursor mode", () => {
+    expect(() => resolveCursorAdapterMode({} as unknown as NodeJS.ProcessEnv)).toThrow(/absent/);
+    expect(resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "SCRIPTED" })).toBe("SCRIPTED");
     expect(
       resolveCursorAdapterMode(
         { SFIA_CURSOR_EFFECT_MODE: "LIVE" } as unknown as NodeJS.ProcessEnv,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
index c99500ee..de211e89 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
@@ -203,9 +203,9 @@ describe("C1 restitution obligations", () => {
       "rctr_audit",
     );
     const mandate = buildCursorGitMandateFromScope(enriched.gitScope);
-    expect(mandate?.allowedOps).toEqual(["create_branch", "commit", "push"]);
-    expect(mandate?.allowPullRequest).toBe(false);
-    expect(mandate?.allowMerge).toBe(false);
+    expect(enriched.gitScope?.publicationOps ?? []).toEqual([]);
+    expect(mandate?.allowedOps ?? []).not.toContain("push");
+    expect(mandate?.allowPullRequest).not.toBe(true);
     expect(enriched.gitScope?.businessMutation).toBe(false);
   });

diff --git a/projects/sfia-studio-next/web/tests/unit/realization-authority-completion.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-authority-completion.test.ts
new file mode 100644
index 00000000..dadc38c4
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/realization-authority-completion.test.ts
@@ -0,0 +1,196 @@
+import { describe, expect, it, vi } from "vitest";
+import { executionRefusalRecorded } from "@/domains/execution/attempt-observation";
+import { resolveCursorAdapterMode } from "@/domains/execution/cursor-sdk-adapter";
+import {
+  applyCommonRestitution,
+  gitBaseSatisfied,
+} from "@/domains/execution/restitution-obligations";
+import { projectRealizationFollowup } from "@/components/figma/realization-followup";
+import { resolveConfiguredEffectProviderMode } from "@/domains/integrations/github-provider";
+import {
+  listAuthorizedInstallations,
+  listUserInstallationRepos,
+} from "@/domains/integrations/github-app-user-oauth";
+import { RealGitHubReadProvider } from "@/domains/integrations/real-github-provider";
+import { GITHUB_APP_EXPECTED_APP_ID } from "@/domains/integrations/github-app-config";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+
+function body(git: TechnicalContractBody["gitScope"]): TechnicalContractBody {
+  return {
+    title: "Mission",
+    engagements: {
+      willDo: "Observer",
+      willNotDo: "Ne pas élargir le mandat",
+      expectedResult: "Un constat",
+      pilotControl: "Le Pilote autorise",
+    },
+    volets: {
+      mission: "Observer",
+      perimeter: "borné",
+      capabilitiesAuthority: "Cursor",
+      stopConditions: "STOP",
+      proofsSources: "sources",
+      integrity: "empreinte",
+    },
+    instructionText: "Observer.",
+    risks: [],
+    exclusions: [],
+    acceptance: { criteria: ["constat"], expectedProofs: ["note"] },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: [],
+    gitScope: git,
+  };
+}
+
+describe("realization authority completion", () => {
+  it("does not treat an absent or unknown provider mode as scripted", () => {
+    expect(resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "SCRIPTED" })).toBe("SCRIPTED");
+    expect(resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "LIVE" })).toBe("LIVE");
+    expect(() => resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "" })).toThrow(/absent/);
+    expect(() => resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "MAYBE" })).toThrow(/inconnu/);
+    const previous = process.env.STUDIO_GITHUB_PROVIDER;
+    delete process.env.STUDIO_GITHUB_PROVIDER;
+    expect(() => resolveConfiguredEffectProviderMode()).toThrow(/absent/);
+    process.env.STUDIO_GITHUB_PROVIDER = "banana";
+    expect(() => resolveConfiguredEffectProviderMode()).toThrow(/inconnu/);
+    process.env.STUDIO_GITHUB_PROVIDER = previous;
+  });
+
+  it("keeps a Git read free of publication operations", () => {
+    const enriched = applyCommonRestitution(
+      body({ required: true, gitEffect: "read", baseRef: "main" }),
+      {
+        repositoryFullName: "equipe/produit",
+        baseRef: "main",
+        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+        workBranch: "qualif/lecture",
+        publicationOps: ["commit", "push"],
+        contradictory: false,
+      },
+      "rctr_read",
+    );
+    expect(enriched.gitScope?.publicationOps).toEqual([]);
+    expect(enriched.gitScope?.businessMutation).toBe(false);
+  });
+
+  it("does not accept a SHA seen only on another ref", () => {
+    const sha = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
+    expect(
+      gitBaseSatisfied(
+        { baseRef: "main", baseSha: sha },
+        {
+          incompleteCoverage: false,
+          refs: [{ name: "feature", sha }],
+        },
+      ),
+    ).toBe(false);
+    expect(
+      gitBaseSatisfied(
+        { baseRef: "main", baseSha: sha },
+        {
+          incompleteCoverage: false,
+          refs: [{ name: "main", sha }],
+        },
+      ),
+    ).toBe(true);
+  });
+
+  it("shows a refusal only from the recorded refusal fact", () => {
+    const refused = projectRealizationFollowup({
+      status: "CANCELLED",
+      refused: true,
+      authorized: false,
+    });
+    expect(refused.headline).toBe("Réalisation refusée");
+    const cancelled = projectRealizationFollowup({
+      status: "CANCELLED",
+      refused: false,
+      authorized: false,
+    });
+    expect(cancelled.headline).not.toBe("Réalisation refusée");
+    expect(
+      executionRefusalRecorded({
+        status: "CANCELLED",
+        decisionId: "hdec_1",
+        effectConditions: JSON.stringify({ kind: "CURSOR_EXECUTION_REFUSAL" }),
+      }),
+    ).toBe(true);
+    expect(
+      executionRefusalRecorded({
+        status: "CANCELLED",
+        decisionId: "hdec_1",
+        effectConditions: JSON.stringify({ kind: "OTHER" }),
+      }),
+    ).toBe(false);
+  });
+
+  it("pages an installation inventory and keeps another app out", async () => {
+    const page = Array.from({ length: 100 }, (_, index) => ({
+      id: index + 1,
+      full_name: `acme/repo-${index}`,
+      default_branch: "main",
+      private: false,
+    }));
+    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
+      const url = String(input);
+      if (url.includes("&page=1")) {
+        return new Response(JSON.stringify({ repositories: page }), { status: 200 });
+      }
+      return new Response(
+        JSON.stringify({
+          repositories: [
+            { id: 999, full_name: "acme/last", default_branch: "main", private: false },
+          ],
+        }),
+        { status: 200 },
+      );
+    });
+    const repos = await listUserInstallationRepos("user-token", "77", fetchImpl as unknown as typeof fetch);
+    expect(repos).toHaveLength(101);
+    expect(repos.at(-1)?.fullName).toBe("acme/last");
+    expect(() =>
+      listAuthorizedInstallations(
+        [
+          {
+            id: "8",
+            appId: "not-this-app",
+            accountLogin: "acme",
+            accountType: "Organization",
+            repositorySelection: "all",
+            suspendedAt: null,
+          },
+        ],
+        { appId: GITHUB_APP_EXPECTED_APP_ID },
+      ),
+    ).toThrow(/Aucune installation/);
+  });
+
+  it("does not read with the installation token after a user denial", async () => {
+    const calls: string[] = [];
+    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
+      const url = String(input);
+      calls.push(url);
+      return new Response(JSON.stringify({ message: "no" }), { status: 403 });
+    });
+    const provider = new RealGitHubReadProvider(
+      {
+        appId: GITHUB_APP_EXPECTED_APP_ID,
+        installationId: "1",
+        privateKeyPem: "unused",
+        allowedFullName: "acme/private",
+        allowedFullNames: ["acme/private"],
+        allowedWriteFullNames: [],
+        expectedOwner: "acme",
+        lane: "DEV",
+        meta: { source: "test" },
+      } as never,
+      fetchImpl as unknown as typeof fetch,
+    );
+    provider.userTokenForTests = async () => "user-token";
+    await expect(provider.getRefSha("pilot-a", "acme/private", "main")).rejects.toThrow(/FORBIDDEN|403/);
+    expect(calls.some((url) => url.includes("/access_tokens"))).toBe(false);
+    expect(calls.some((url) => url.includes("user-token"))).toBe(false);
+    expect(calls.length).toBe(1);
+  });
+});
diff --git a/projects/sfia-studio-next/web/vitest.config.ts b/projects/sfia-studio-next/web/vitest.config.ts
index cca3c3e5..68298075 100644
--- a/projects/sfia-studio-next/web/vitest.config.ts
+++ b/projects/sfia-studio-next/web/vitest.config.ts
@@ -22,6 +22,7 @@ export default defineConfig({
       STUDIO_ALLOW_SCRIPTED_GITHUB: process.env.STUDIO_ALLOW_SCRIPTED_GITHUB ?? "1",
       // Neutralize operator REAL flags from .env.local during DET suites.
       STUDIO_GITHUB_PROVIDER: "scripted",
+      SFIA_CURSOR_EFFECT_MODE: "SCRIPTED",
       STUDIO_GITHUB_USER_OAUTH: "",
       STUDIO_GITHUB_ALLOW_MUTATIONS: "",
     },
```
