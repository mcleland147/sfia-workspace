# Review Pack FULL — SFIA Studio Next

Date et heure : 29 novembre 2026, 16:40 CET
Cycle : Livraison 2 / Lot 1 / Cycle 1 — Identité, persistance et continuité contractuelle
Type : 8 — Delivery / implémentation
Profil : Critical
Typologie : INC
Version technique : 0.0.0-dev
Classe : NO RELEASE
Verdict Cursor : READY WITH RESERVES
Adoption : NOT ADOPTED
CI : CI NOT RUN — BY MANDATE
Ce pack ne contient que ce cycle.

## 1. Git Truth

Dépôt : mcleland147/sfia-workspace
Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
Branche produit : sfia/next-ml5-integrated-delivery-20261123
Base main : 997897fd7cf914771e7d08e8030dc7123fab7d25
SHA initial : 61976b98be2dfdfb92e9639e2fb10c51caa3276f
Tree initial : d4fb3d198087fe45bc1c8775218f0491e67ba3f6
SHA final local : 0c2c50a014c7cdc46a33494f382990a62dab8ea7
SHA final distant : 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Tree final : 426920c230c4ecd9dbc4742ca0f0325d5596e1b2
Parent : 61976b98be2dfdfb92e9639e2fb10c51caa3276f
Push : fast-forward 61976b98..0c2c50a0
Divergence après publication : 159 commits ahead de main, 0 behind, 0 ahead du remote.
Branche documentaire consultée sans merge : docs/next-openai-studio-convergence-20261126 @ 04c3f57915ff4feda9bbb6fad58ba0d9b1b7c765
Blob de conception : 159ffa76e24bd0573e2f8a7328304bf11a40505b
Etat initial : aucun fichier suivi modifié, aucun index inattendu. Seuls les répertoires de revue temporaires étaient non suivis.
Etat final produit : branche alignée sur origin. Les répertoires .tmp-sfia-review restent non suivis et ne sont pas dans le commit.

## 2. Sources lues

Processus, depuis main@997897fd :

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md, blob 3315bbae4757ad42255d16cba47d9e32be2a7842. Routage Next et précontrôle informé par le dépôt.
- prompts/templates/sfia-cycle-execution-template.md, blob f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1. Blocs de revue, handoff, STOP et rapport.
- governance/SEF.md, blob ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4.
- governance/environnements-recette-et-promotions.md, blob 14b61f0d1265cf85fcca09b028dd09bd8c71597f.
- governance/product-versioning.md, blob 8bc93e0fafac0f981c446e978a37f5f93d183875.

Conception, depuis 04c3f579, sans changer de branche de travail :

- construction/convergence-realisation-gouvernee-et-resultats.md, sections 3, 4.1, 4.6, 4.8, 4.8.1, 4.9, 9.2.1, 9.3.1, 11, 12 et 14.
- Les documents de recette Pilotage 360 et AtelierFlux ont été tenus pour sources historiques. Ils n'ont pas été modifiés.

Code inspecté avant modification : schema.ts, migrations jusqu'à 029, db-migrate.sh, technical-contract.ts, technical-contract-fingerprint.ts, nora-contract-prepare.ts, mandate-applicability.ts, cursor-attempt-service.ts, nora-contract-bridge.ts, service.ts, et les tests de contrat, de dispatch et de pont Nora.

## 3. Diagnostic initial vérifié

Le modèle technical_contracts portait déjà l'identité de version, contractKey, l'empreinte, le statut, supersedesContractId et la filiation cognitive. L'unicité portait sur projet + clé + version, sans transaction, sans rejeu et sans court-circuit de contenu identique.

Le pont Nora fabriquait une clé avec Date.now() lorsqu'aucune clé n'était fournie. Le service conversationnel appelait ce pont sans clé stable. createTechnicalContract lisait la dernière version puis insérait version + 1. Aucune intervention métier n'existait. La qualification READY et l'applicabilité du mandat contrôlaient déjà la filiation cognitive, l'empreinte et les sources. Ces contrôles sont conservés.

## 4. Choix retenu

Une table realization_interventions et une référence nullable sur technical_contracts. Les identités, versions, empreintes, tentatives, handoffs et qualifications existants restent en place. Aucune nouvelle base, aucun moteur parallèle, aucune refonte modulaire.

La création, la révision, le rejeu et le refus de contenu inchangé passent par une transaction D7. Un verrou consultatif de transaction sérialise une clé de contrat. L'identifiant d'opération assure le rejeu. L'empreinte du corps canonique décide si une nouvelle version est nécessaire. Les métadonnées d'intervention restent hors empreinte. Les empreintes historiques ne sont pas recalculées.

## 5. Modèle et invariants

Projet, puis intervention, puis contrat logique, puis version, puis tentative, puis résultats. La hiérarchie est portée par des références, pas par une table par niveau au-delà de l'intervention.

- contractKey reste l'identité logique. id reste l'identité de la version.
- supersedesContractId est écrit par le serveur et ne désigne que la version précédente du même contrat.
- corrects_contract_id désigne un autre contrat. origin_attempt_id désigne une tentative vérifiée du même projet et du même Pilote.
- Toutes les versions d'un contrat partagent la même intervention.
- Une intervention CLOSE refuse une nouvelle version.
- Un contenu identique retourne la version courante, y compris lors d'un passage qui demanderait READY : la promotion reste markTechnicalContractReady.
- Deux missions de même empreinte ne sont pas fusionnées : la comparaison d'empreinte est limitée à la clé de contrat.
- cognitiveWorkId n'est pas l'identité du contrat.
- Une nouvelle insertion sans intervention est refusée par trigger. Les lignes historiques, déjà présentes, ne sont pas réécrites.

## 6. Migration 030

Fichier : projects/sfia-studio-next/web/src/db/migrations/030_realization_interventions.sql
Le contenu complet est repris plus bas. Elle crée realization_interventions, ajoute intervention_id, continuity_operation_id, corrects_contract_id et origin_attempt_id, puis un trigger BEFORE INSERT. Elle est rejouable par IF NOT EXISTS et par recréation du trigger.

Preuve sur copie isolée de sfia_next_dev, base sfia_next_migcheck_030, conteneur sfia-next-dev-pg, port hôte 5433. La base a été supprimée après comparaison.

| Objet | Avant | Après | Empreinte agrégée |
| --- | --- | --- | --- |
| technical_contracts | 68 | 68 | 179579406ff611af51f841a28927c77d |
| effect_attempts | 33 | 33 | 17250ec27602fda643dec795baa8d3df |
| realization_handoffs | 21 | 21 | 83d5e695caad3d255d6e54cbe3c89f53 |
| realization_qualifications | 21 | 21 | 021258f9dff4e144403e8e6e18dd03d4 |
| interventions créées | 0 | 0 | aucune filiation inventée |
| contrats sans intervention | 68 | 68 | rattachement historique non qualifié |

La même conservation a été observée sur sfia_next_dev vivant : 68 contrats, même agrégat, 68 sans intervention. sfia_next_e2e était vide avant et après. RECETTE, port 5434, n'a pas été migré. Le processus RECETTE sur 3200 n'a pas été redémarré. /login répond 200 sur 3100 et 3200 après le build local.

scripts/db-migrate.sh reçoit l'enregistrement de 030. Ce fichier est hors du plafond écrit du contrat. La ligne est nécessaire pour que le mécanisme de rejeu actuel applique la migration. Aucune autre modification de ce script.

## 7. Flux, concurrence, autorité

Création : absence de version pour la clé, intervention ouverte créée dans la même transaction, version 1.
Révision : empreinte différente, prédécesseur égal à la version courante ou absent, version suivante, même intervention.
Rejeu : le même continuityOperationId retourne la ligne existante sans écriture.
Contenu inchangé : la version courante est retournée, outcome UNCHANGED.
Correctif : nouvelle clé, origine vérifiée dans le même projet et pour le même Pilote, intervention de l'origine, aucun dossier de résultat copié.
Ambiguïté : plusieurs clés pour une préparation sans référence explicite, ou contrat historique sans intervention. Aucun rattachement n'est inventé.
Concurrence : le verrou sérialise la clé. Une violation d'unicité relance une fois la lecture. Deux contenus différents deviennent les versions 1 et 2. Un prédécesseur périmé avec un contenu différent est un CONFLICT. Aucun écrasement silencieux.
Prêt et exécution : markTechnicalContractReady et l'applicabilité du mandat refusent une version qui n'est plus la version maximale. prepareCursorExecution, l'autorisation et le dispatch passent déjà par cette applicabilité. Les contrôles de révision cognitive ne sont pas relâchés.
Refus humain : refuseCursorExecution annule la tentative PREPARED existante et n'en crée pas une seconde.
Nora : la clé datée est retirée. Une clé existante unique est poursuivie. Une finalité sans contrat reçoit une clé stable dérivée de la préparation. Un correctif sans origine et sans clé courante bloque. Le service conversationnel n'est pas réécrit et n'enregistre pas une seconde révision cognitive.

## 8. Impacts

D7 est propriétaire. D6 conserve HumanDecision, le refus et le contrôle de la version exacte au moment de l'effet. D3 conserve la filiation et la révision. D8 et D9 ne sont pas reconstruits : handoffs et qualifications restent liés à l'identifiant de version. D1 et D2 restent les contrôles de projet et de Pilote déjà appelés avant toute écriture.

## 9. Tests

Environnement : Vitest 3.2.4, DATABASE_URL réécrite vers sfia_next_e2e sur 127.0.0.1:5433. Les variables RECETTE du shell persistant ont été écartées pour le build. Le mode Cursor des tests nouveaux est SCRIPTED. Aucun appel Nora LIVE. Aucun appel Cursor LIVE.

| Commande | Résultat | Limite |
| --- | --- | --- |
| Migration 030 sur copie, puis rejeu, puis suppression de la copie | PASS, agrégats identiques | DEV et e2e seulement |
| Migration 030 sur sfia_next_dev et sfia_next_e2e | PASS, conservation constatée | RECETTE non touchée |
| vitest realization-contract-continuity.pg.test.ts | 5 PASS / 0 FAIL | PostgreSQL e2e |
| vitest ml5-cursor-dispatch.pg.test.ts | 8 PASS / 1 FAIL | l'échec porte sur schemaRevision |
| vitest technical-contract, readiness, bridge, attempt invariants, c19, c9, c10 | 22 PASS | unitaires |
| vitest c21, c22 conforming, c22 contradiction, c22 restitution, c24 fencing, c24 nora avis | 7 PASS | PostgreSQL e2e |
| tsc --noEmit | 16 erreurs | aucune dans les fichiers de ce cycle ; compte historique inchangé |
| next lint | warnings préexistants ; une erreur prefer-const introduite puis corrigée | next lint est déprécié |
| next build, environnement nettoyé, .env.local DEV | PASS | build disque CWz1oJLGLJ95GlxBdPWIE |
| git diff --check sur le commit | PASS | |
| gh run list --commit 0c2c50a0 | liste vide | CI NOT RUN — BY MANDATE, pas CI PASS |
| gh pr list sur la branche | aucune PR | |

Echec préexistant, non introduit par ce cycle : ml5-cursor-dispatch.pg.test.ts attend que la constante schemaRevision corresponde à 019, 020 ou 022. La constante vaut déjà 028_pilot_portfolio_organization et n'a pas été modifiée. La migration réelle de ce cycle est 030. La constante runtime n'est pas la version de schéma appliquée.

Scénarios du cycle : création V1, V2, filiation, contenu identique, rejeu, concurrence, deux contrats dans une intervention, titres semblables non fusionnés, correctif sans dossier fictif, version historique refusée à la qualification et à la préparation, refus humain sans second effet, isolation Pilote et projet, intervention close refusée. La réconciliation sans redispatch est prouvée par le test existant « reconcile does not redispatch », toujours PASS. Les parcours complets de conversation, de documents et de Journal n'ont pas été rejoués : leurs modules ne sont pas modifiés.

## 10. Matrice

| Exigence | Implémentation | Test | Preuve | Statut | Réserve |
| --- | --- | --- | --- | --- | --- |
| Intervention et V1 | persistRealizationContractVersion | continuité PG | 5 tests PASS | BEHAVIOR PROVEN | |
| V2 même intervention | même transaction | continuité PG | version 2 et même intervention | BEHAVIOR PROVEN | |
| Filiation V2 vers V1 | supersedes écrit par le serveur | continuité PG | V1 relue inchangée | BEHAVIOR PROVEN | |
| Contenu identique | comparaison d'empreinte | continuité PG | outcome UNCHANGED | BEHAVIOR PROVEN | |
| Rejeu | continuityOperationId | continuité PG | une seule ligne | BEHAVIOR PROVEN | |
| Concurrence | verrou et unicité | Promise.all PG | versions 1 et 2 distinctes | BEHAVIOR PROVEN | |
| Finalités distinctes | clé et intervention | continuité PG | interventions différentes | BEHAVIOR PROVEN | |
| Correctif | corrects_contract_id | continuité PG | version 1 dans l'intervention d'origine | BEHAVIOR PROVEN | production cognitive au cycle 2 |
| Historique | migration additive | copie DEV | 68/68, 0 intervention inventée | BEHAVIOR PROVEN | rattachement non qualifié explicite |
| Version historique | mandat et markReady | continuité PG | CONFLICT et mandat refusé | BEHAVIOR PROVEN | |
| Refus humain | refuseCursorExecution | continuité PG | une tentative CANCELLED | BEHAVIOR PROVEN | |
| Isolation | assertProject et propriétaire | continuité PG | NOT_FOUND | BEHAVIOR PROVEN | |
| Réconciliation | chemin existant | dispatch PG | reconcile does not redispatch PASS | BEHAVIOR PROVEN | |
| Non-régression consommateurs | createTechnicalContract | c21 c22 c24 | 7 PASS | COVERAGE VERIFIED | suites conversation, documents et Journal non rejouées |
| Compatibilité API | routes de consultation et clôture | build | routes présentes dans le build | IMPLEMENTED | pas de nouvelle surface visuelle |
| schemaRevision runtime | constante laissée à 028 | test dispatch | 1 FAIL préexistant | KNOWN GAP | ne pas lire 028 comme le schéma appliqué |
| Nora LIVE et Cursor LIVE | hors cycle | non exécuté | aucun appel | NOT PROVEN | DETERMINISTIC PROVEN n'est pas READY FOR REAL |

## 11. Réserves, dette, décisions

Réserve 1. La constante schemaRevision reste 028_pilot_portfolio_organization. Propriétaire : cycle documentaire ou correctif de constante, hors de ce mandat. Impact : un test historique échoue et un lecteur de la constante sous-estime le schéma. Sortie : aligner la constante et le test sous un mandat qui accepte ce fichier de test déjà en échec. Le schéma réellement appliqué en DEV et e2e est 030.

Réserve 2. scripts/db-migrate.sh est modifié d'une ligne alors qu'il est hors du plafond écrit. Propriétaire : Morris, pour accepter ou isoler cet enregistrement. Impact : sans cette ligne, le rejeu officiel s'arrêterait à 029. Sortie : conserver la ligne, déjà publiée dans 0c2c50a0.

Réserve 3. Le build disque DEV est CWz1oJLGLJ95GlxBdPWIE. Le processus DEV déjà en service sur 3100 n'a pas été redémarré. /login répond 200. RECETTE reste sur 61976b98, build jPuqiNPLoh9eKUdBF_ttz, schéma non migré. Sortie : aucun cutover dans ce cycle.

Réserve 4. La requalification cognitive à contenu inchangé et la production contractuelle Nora restent au cycle 2. Les contrôles de révision cognitive ne sont pas affaiblis.

Réserve 5. Anomalie 04, COG-REC-01, anomalies 01, 02, 03 et 05, AtelierFlux et la qualification utilisateur restent ouverts. R5 IN PROGRESS. ML5 OPEN. Livraison 1 NOT ACCEPTED. Livraison 2 CONVERGENCE CANDIDATE. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Décision Morris requise avant le cycle 2. Aucun cycle suivant n'est engagé.

Fake / Real : PostgreSQL et les fonctions serveur exercées sont réels sur la base e2e isolée. OpenAI LIVE et Cursor LIVE sont hors périmètre. Niveau : DETERMINISTIC PROVEN pour les invariants testés. Pas END-TO-END REAL PROVEN. Pas READY FOR REAL.

## 12. Index Git du commit 0c2c50a0

16 fichiers, +1173 / -68. Créations : migration 030, realization-continuity.ts, deux routes d'intervention, test PostgreSQL. Modifications : schema.ts, technical-contract.ts, mandate-applicability.ts, nora-contract-prepare.ts, nora-contract-bridge.ts, db-migrate.sh, delivery-history.md et quatre notes courtes dans les sources propriétaires. Aucun secret, aucun dump, aucun .env, aucun répertoire de revue.

Les sections suivantes contiennent le contenu complet des créations et le diff utile des modifications.

## 13. Contenu créé

### projects/sfia-studio-next/web/src/db/migrations/030_realization_interventions.sql

```
-- Realization interventions. Additive. Historical contracts stay unattached.
-- New contract versions cannot be inserted without an intervention.
·
CREATE TABLE IF NOT EXISTS realization_interventions (
  id text PRIMARY KEY,
  project_id text NOT NULL REFERENCES projects(id),
  owner_pilot_id text NOT NULL REFERENCES pilots(id),
  title text NOT NULL,
  objective text NOT NULL,
  status text NOT NULL DEFAULT 'OPEN',
  closed_at timestamptz,
  closed_by_pilot_id text REFERENCES pilots(id),
  closure_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT realization_interventions_status_chk CHECK (status IN ('OPEN', 'CLOSED'))
);
·
CREATE INDEX IF NOT EXISTS realization_interventions_project_idx
  ON realization_interventions (project_id);
·
ALTER TABLE technical_contracts
  ADD COLUMN IF NOT EXISTS intervention_id text REFERENCES realization_interventions(id);
·
ALTER TABLE technical_contracts
  ADD COLUMN IF NOT EXISTS continuity_operation_id text;
·
ALTER TABLE technical_contracts
  ADD COLUMN IF NOT EXISTS corrects_contract_id text REFERENCES technical_contracts(id);
·
ALTER TABLE technical_contracts
  ADD COLUMN IF NOT EXISTS origin_attempt_id text REFERENCES effect_attempts(id);
·
CREATE INDEX IF NOT EXISTS technical_contracts_intervention_idx
  ON technical_contracts (intervention_id);
·
CREATE UNIQUE INDEX IF NOT EXISTS technical_contracts_continuity_operation_uidx
  ON technical_contracts (project_id, continuity_operation_id)
  WHERE continuity_operation_id IS NOT NULL;
·
CREATE OR REPLACE FUNCTION technical_contracts_require_intervention()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.intervention_id IS NULL THEN
    RAISE EXCEPTION 'realization intervention required for a new contract version';
  END IF;
  RETURN NEW;
END;
$$;
·
DROP TRIGGER IF EXISTS technical_contracts_require_intervention ON technical_contracts;
CREATE TRIGGER technical_contracts_require_intervention
  BEFORE INSERT ON technical_contracts
  FOR EACH ROW
  EXECUTE FUNCTION technical_contracts_require_intervention();
```

### projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts

```
/**
 * D7 — intervention identity and contract version continuity.
 * One transaction covers the intervention, the version and its filiation.
 * A browser or model reference is checked, never trusted as authority.
 */
·
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  effectAttempts,
  realizationInterventions,
  technicalContracts,
} from "@/db/schema";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import type { TechnicalContractBody } from "./types";
import { instructionFingerprint } from "./technical-contract-fingerprint";
import type { ContractReadiness } from "./technical-contract";
·
export type ContinuityOutcome = "CREATED" | "UNCHANGED" | "REPLAYED";
·
export type PersistedContractVersion = {
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  instructionFingerprint: string;
  status: "READY" | "DRAFT";
  readiness: ContractReadiness | null;
  cognitiveWorkId: string | null;
  cognitiveRevision: number | null;
  interventionId: string | null;
  correctsContractId: string | null;
  originAttemptId: string | null;
  outcome: ContinuityOutcome;
};
·
type ContractRow = typeof technicalContracts.$inferSelect;
·
function isUniqueViolation(error: unknown): boolean {
  const seen = new Set<unknown>();
  let current: unknown = error;
  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    const code = (current as { code?: string }).code;
    if (code === "23505") return true;
    current = (current as { cause?: unknown }).cause;
  }
  return false;
}
·
function readinessOf(row: ContractRow): ContractReadiness | null {
  if (!row.readinessJson) return null;
  try {
    return JSON.parse(row.readinessJson) as ContractReadiness;
  } catch {
    return null;
  }
}
·
function toPersisted(row: ContractRow, outcome: ContinuityOutcome): PersistedContractVersion {
  return {
    contractId: row.id,
    contractKey: row.contractKey,
    version: row.version,
    fingerprint: row.fingerprint,
    instructionFingerprint: instructionFingerprint(row.instructionText),
    status: row.status === "READY" ? "READY" : "DRAFT",
    readiness: readinessOf(row),
    cognitiveWorkId: row.cognitiveWorkId ?? null,
    cognitiveRevision: row.cognitiveRevision ?? null,
    interventionId: row.interventionId ?? null,
    correctsContractId: row.correctsContractId ?? null,
    originAttemptId: row.originAttemptId ?? null,
    outcome,
  };
}
·
async function latestVersion(
  tx: Pick<typeof db, "select">,
  projectId: string,
  contractKey: string,
) {
  const row = (
    await tx
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(
        and(
          eq(technicalContracts.projectId, projectId),
          eq(technicalContracts.contractKey, contractKey),
        ),
      )
      .orderBy(desc(technicalContracts.version))
      .limit(1)
  )[0];
  return row?.version ?? null;
}
·
export async function contractVersionIsCurrent(input: {
  projectId: string;
  contractKey: string;
  version: number;
}) {
  const current = await latestVersion(db, input.projectId, input.contractKey);
  return current != null && current === input.version;
}
·
export async function assertCurrentContractVersion(input: {
  projectId: string;
  contractKey: string;
  version: number;
}) {
  const current = await contractVersionIsCurrent(input);
  if (!current) {
    throw new StudioError(
      "CONFLICT",
      "Version historique — elle ne peut plus être qualifiée ni exécutée",
      { exposeMessage: true },
    );
  }
}
·
export async function resolvePreparationContractKey(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  contractKey?: string | null;
}): Promise<{ contractKey: string | null; interventionId: string | null; ambiguous: boolean }> {
  if (input.contractKey?.trim()) {
    const row = (
      await db
        .select({
          contractKey: technicalContracts.contractKey,
          interventionId: technicalContracts.interventionId,
          projectId: technicalContracts.projectId,
          pilotId: technicalContracts.pilotId,
        })
        .from(technicalContracts)
        .where(eq(technicalContracts.contractKey, input.contractKey.trim()))
        .limit(1)
    )[0];
    if (row && (row.projectId !== input.projectId || row.pilotId !== input.pilotId)) {
      throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    }
    return {
      contractKey: input.contractKey.trim(),
      interventionId: row?.interventionId ?? null,
      ambiguous: false,
    };
  }
  const rows = await db
    .select({
      contractKey: technicalContracts.contractKey,
      interventionId: technicalContracts.interventionId,
    })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, input.projectId),
        eq(technicalContracts.pilotId, input.pilotId),
        eq(technicalContracts.preparationId, input.preparationId),
      ),
    );
  const keys = [...new Set(rows.map((row) => row.contractKey))];
  if (keys.length > 1) return { contractKey: null, interventionId: null, ambiguous: true };
  if (keys.length === 0) return { contractKey: null, interventionId: null, ambiguous: false };
  return {
    contractKey: keys[0]!,
    interventionId: rows.find((row) => row.contractKey === keys[0])?.interventionId ?? null,
    ambiguous: false,
  };
}
·
export async function persistRealizationContractVersion(input: {
  pilotId: string;
  projectId: string;
  preparationId?: string | null;
  contractKey: string;
  body: TechnicalContractBody;
  fingerprint: string;
  status: "DRAFT" | "READY";
  readiness: ContractReadiness;
  sourceTurnCommandId?: string | null;
  cognitiveWorkId?: string | null;
  cognitiveRevision?: number | null;
  continuityOperationId?: string | null;
  basedOnContractId?: string | null;
  interventionId?: string | null;
  interventionTitle?: string | null;
  interventionObjective?: string | null;
  correctsContractId?: string | null;
  originAttemptId?: string | null;
}): Promise<PersistedContractVersion> {
  const lockKey = `${input.projectId}:${input.contractKey}`;
  try {
    return await writeVersion(input, lockKey);
  } catch (error) {
    if (!isUniqueViolation(error)) throw error;
    return await writeVersion(input, lockKey);
  }
}
·
async function writeVersion(
  input: {
    pilotId: string;
    projectId: string;
    preparationId?: string | null;
    contractKey: string;
    body: TechnicalContractBody;
    fingerprint: string;
    status: "DRAFT" | "READY";
    readiness: ContractReadiness;
    sourceTurnCommandId?: string | null;
    cognitiveWorkId?: string | null;
    cognitiveRevision?: number | null;
    continuityOperationId?: string | null;
    basedOnContractId?: string | null;
    interventionId?: string | null;
    interventionTitle?: string | null;
    interventionObjective?: string | null;
    correctsContractId?: string | null;
    originAttemptId?: string | null;
  },
  lockKey: string,
): Promise<PersistedContractVersion> {
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${lockKey}))`);
·
    if (input.continuityOperationId) {
      const replay = (
        await tx
          .select()
          .from(technicalContracts)
          .where(
            and(
              eq(technicalContracts.projectId, input.projectId),
              eq(technicalContracts.pilotId, input.pilotId),
              eq(technicalContracts.continuityOperationId, input.continuityOperationId),
            ),
          )
          .limit(1)
      )[0];
      if (replay) return toPersisted(replay, "REPLAYED");
    }
·
    const latest = (
      await tx
        .select()
        .from(technicalContracts)
        .where(
          and(
            eq(technicalContracts.projectId, input.projectId),
            eq(technicalContracts.contractKey, input.contractKey),
          ),
        )
        .orderBy(desc(technicalContracts.version))
        .limit(1)
    )[0];
·
    if (latest && latest.pilotId !== input.pilotId) {
      throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    }
·
    if (latest && latest.fingerprint === input.fingerprint) {
      return toPersisted(latest, "UNCHANGED");
    }
·
    if (latest && input.basedOnContractId && input.basedOnContractId !== latest.id) {
      throw new StudioError(
        "CONFLICT",
        "Révision demandée depuis une version qui n'est plus la version courante",
        { exposeMessage: true },
      );
    }
·
    let interventionId = input.interventionId ?? latest?.interventionId ?? null;
    let correctsContractId = input.correctsContractId ?? latest?.correctsContractId ?? null;
    const originAttemptId = input.originAttemptId ?? latest?.originAttemptId ?? null;
·
    if (input.correctsContractId && !latest) {
      const origin = (
        await tx
          .select()
          .from(technicalContracts)
          .where(
            and(
              eq(technicalContracts.id, input.correctsContractId),
              eq(technicalContracts.projectId, input.projectId),
              eq(technicalContracts.pilotId, input.pilotId),
            ),
          )
          .limit(1)
      )[0];
      if (!origin) throw new StudioError("NOT_FOUND", "Contrat d'origine introuvable");
      if (origin.contractKey === input.contractKey) {
        throw new StudioError(
          "INVALID_REQUEST",
          "Un contrat correctif est un nouveau contrat, pas une version du même",
          { exposeMessage: true },
        );
      }
      if (!origin.interventionId) {
        throw new StudioError(
          "AMBIGUOUS",
          "Le contrat d'origine n'a pas d'intervention qualifiée",
          { exposeMessage: true },
        );
      }
      if (input.interventionId && input.interventionId !== origin.interventionId) {
        throw new StudioError(
          "CONFLICT",
          "Le contrat correctif doit rester dans l'intervention d'origine",
          { exposeMessage: true },
        );
      }
      interventionId = origin.interventionId;
      correctsContractId = origin.id;
    }
·
    if (latest && !latest.interventionId) {
      throw new StudioError(
        "AMBIGUOUS",
        "Contrat historique sans intervention — rattachement non inventé",
        { exposeMessage: true },
      );
    }
·
    if (input.originAttemptId) {
      const attempt = (
        await tx
          .select({ id: effectAttempts.id })
          .from(effectAttempts)
          .where(
            and(
              eq(effectAttempts.id, input.originAttemptId),
              eq(effectAttempts.projectId, input.projectId),
              eq(effectAttempts.pilotId, input.pilotId),
            ),
          )
          .limit(1)
      )[0];
      if (!attempt) throw new StudioError("NOT_FOUND", "Tentative d'origine introuvable");
    }
·
    if (!interventionId) {
      interventionId = newId("riv");
      const now = new Date();
      await tx.insert(realizationInterventions).values({
        id: interventionId,
        projectId: input.projectId,
        ownerPilotId: input.pilotId,
        title: (input.interventionTitle || input.body.title || "Réalisation").slice(0, 200),
        objective: (
          input.interventionObjective ||
          input.body.volets.mission ||
          input.body.engagements.willDo
        ).slice(0, 2000),
        status: "OPEN",
        createdAt: now,
        updatedAt: now,
      });
    } else {
      const intervention = (
        await tx
          .select()
          .from(realizationInterventions)
          .where(eq(realizationInterventions.id, interventionId))
          .limit(1)
      )[0];
      if (
        !intervention ||
        intervention.projectId !== input.projectId ||
        intervention.ownerPilotId !== input.pilotId
      ) {
        throw new StudioError("NOT_FOUND", "Intervention introuvable");
      }
      if (intervention.status !== "OPEN") {
        throw new StudioError("CONFLICT", "Intervention clôturée", { exposeMessage: true });
      }
      if (latest?.interventionId && latest.interventionId !== intervention.id) {
        throw new StudioError(
          "CONFLICT",
          "Les versions d'un contrat restent dans la même intervention",
          { exposeMessage: true },
        );
      }
    }
·
    const id = newId("tctr");
    const now = new Date();
    await tx.insert(technicalContracts).values({
      id,
      projectId: input.projectId,
      pilotId: input.pilotId,
      preparationId: input.preparationId ?? latest?.preparationId ?? null,
      contractKey: input.contractKey,
      version: (latest?.version ?? 0) + 1,
      fingerprint: input.fingerprint,
      status: input.status,
      title: input.body.title,
      engagementsJson: JSON.stringify(input.body.engagements),
      voletsJson: JSON.stringify(input.body.volets),
      instructionText: input.body.instructionText,
      risksJson: JSON.stringify(input.body.risks),
      exclusionsJson: JSON.stringify(input.body.exclusions),
      acceptanceJson: JSON.stringify(input.body.acceptance),
      executorJson: JSON.stringify(input.body.executor),
      stopConditionsJson: JSON.stringify(input.body.stopConditions),
      reversibilityLimitsJson: JSON.stringify(input.body.reversibilityLimits ?? []),
      gitScopeJson: input.body.gitScope ? JSON.stringify(input.body.gitScope) : null,
      readinessJson: JSON.stringify({
        ...input.readiness,
        cognitiveFiliation: {
          workId: input.cognitiveWorkId ?? null,
          revision: input.cognitiveRevision ?? null,
          preparationId: input.preparationId ?? null,
        },
      }),
      sourceTurnCommandId: input.sourceTurnCommandId ?? null,
      supersedesContractId: latest?.id ?? null,
      cognitiveWorkId: input.cognitiveWorkId ?? null,
      cognitiveRevision: input.cognitiveRevision ?? null,
      interventionId,
      continuityOperationId: input.continuityOperationId ?? null,
      correctsContractId,
      originAttemptId,
      createdAt: now,
      updatedAt: now,
    });
·
    const stored = (
      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, id)).limit(1)
    )[0];
    if (!stored) throw new StudioError("INTERNAL", "Version contractuelle non relue");
    return toPersisted(stored, "CREATED");
  });
}
·
export async function listRealizationInterventions(input: {
  pilotId: string;
  projectId: string;
}) {
  const interventions = await db
    .select()
    .from(realizationInterventions)
    .where(
      and(
        eq(realizationInterventions.projectId, input.projectId),
        eq(realizationInterventions.ownerPilotId, input.pilotId),
      ),
    )
    .orderBy(desc(realizationInterventions.createdAt));
  const contracts = await db
    .select({
      id: technicalContracts.id,
      contractKey: technicalContracts.contractKey,
      version: technicalContracts.version,
      status: technicalContracts.status,
      fingerprint: technicalContracts.fingerprint,
      interventionId: technicalContracts.interventionId,
      supersedesContractId: technicalContracts.supersedesContractId,
      correctsContractId: technicalContracts.correctsContractId,
      originAttemptId: technicalContracts.originAttemptId,
    })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, input.projectId),
        eq(technicalContracts.pilotId, input.pilotId),
      ),
    )
    .orderBy(desc(technicalContracts.version));
  return interventions.map((intervention) => ({
    id: intervention.id,
    title: intervention.title,
    objective: intervention.objective,
    status: intervention.status,
    closedAt: intervention.closedAt?.toISOString() ?? null,
    closedByPilotId: intervention.closedByPilotId,
    closureNote: intervention.closureNote,
    contracts: contracts.filter((contract) => contract.interventionId === intervention.id),
  }));
}
·
export async function closeRealizationIntervention(input: {
  pilotId: string;
  projectId: string;
  interventionId: string;
  note?: string | null;
}) {
  const current = (
    await db
      .select()
      .from(realizationInterventions)
      .where(
        and(
          eq(realizationInterventions.id, input.interventionId),
          eq(realizationInterventions.projectId, input.projectId),
          eq(realizationInterventions.ownerPilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!current) throw new StudioError("NOT_FOUND", "Intervention introuvable");
  if (current.status === "CLOSED") {
    return { interventionId: current.id, status: "CLOSED" as const, idempotent: true };
  }
  const now = new Date();
  await db
    .update(realizationInterventions)
    .set({
      status: "CLOSED",
      closedAt: now,
      closedByPilotId: input.pilotId,
      closureNote: input.note?.slice(0, 500) ?? null,
      updatedAt: now,
    })
    .where(eq(realizationInterventions.id, current.id));
  return { interventionId: current.id, status: "CLOSED" as const, idempotent: false };
}
```

### projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/interventions/route.ts

```
import { NextResponse } from "next/server";
import { listRealizationInterventions } from "@/domains/execution/realization-continuity";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";
·
export async function GET(_req: Request, ctx: { params: Promise<{ projectId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId } = await ctx.params;
    const interventions = await listRealizationInterventions({
      pilotId: session.pilotId,
      projectId,
    });
    return NextResponse.json({ interventions });
  } catch (error) {
    const mapped = studioErrorResponse(error);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
```

### projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/interventions/[interventionId]/route.ts

```
import { NextResponse } from "next/server";
import { closeRealizationIntervention } from "@/domains/execution/realization-continuity";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";
·
export async function POST(req: Request, ctx: { params: Promise<{ projectId: string; interventionId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId, interventionId } = await ctx.params;
    const body = (await req.json().catch(() => ({}))) as { action?: string; note?: string };
    if (body.action !== "close") {
      return NextResponse.json(
        { error: "INVALID_REQUEST", message: "Action attendue : close" },
        { status: 400 },
      );
    }
    const result = await closeRealizationIntervention({
      pilotId: session.pilotId,
      projectId,
      interventionId,
      note: body.note,
    });
    return NextResponse.json(result);
  } catch (error) {
    const mapped = studioErrorResponse(error);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
```

### projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts

```
/**
 * Cycle 1 — intervention identity, contract versions, replay and authority.
 * PostgreSQL e2e only. No Nora LIVE and no Cursor LIVE.
 */
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, technicalContracts } from "@/db/schema";
import {
  prepareCursorExecution,
  refuseCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import { assessTechnicalContractMandateApplicability } from "@/domains/execution/mandate-applicability";
import { closeRealizationIntervention } from "@/domains/execution/realization-continuity";
import {
  createTechnicalContract,
  getTechnicalContract,
  markTechnicalContractReady,
} from "@/domains/execution/technical-contract";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";
·
function body(instruction: string, title = "Réalisation"): TechnicalContractBody {
  return {
    title,
    engagements: {
      willDo: "qualifier le socle",
      willNotDo: "effet externe",
      expectedResult: "version identifiable",
      pilotControl: "D6",
    },
    volets: {
      mission: "continuité contractuelle",
      perimeter: "sandbox",
      capabilitiesAuthority: "scripted",
      stopConditions: "STOP",
      proofsSources: "empreinte",
      integrity: "fingerprint",
    },
    instructionText: instruction,
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["version stable"], expectedProofs: ["empreinte"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["pas de rollback automatique"],
    gitScope: null,
  };
}
·
describe("realization contract continuity", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing continuity tests outside sfia_next_e2e");
    }
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const root = mkdtempSync(join(tmpdir(), "sfia-contract-continuity-"));
    mkdirSync(root, { recursive: true });
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = root;
  });
·
  afterEach(() => {
    __resetScriptedCursorRunsForTests();
  });
·
  it("creates V1, versions V2, keeps V1, and ignores identical content", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("instruction v1"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
      continuityOperationId: newId("op"),
    });
    expect(first.version).toBe(1);
    expect(first.outcome).toBe("CREATED");
    expect(first.interventionId).toBeTruthy();
·
    const same = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("instruction v1"),
      continuityOperationId: newId("op"),
    });
    expect(same.outcome).toBe("UNCHANGED");
    expect(same.contractId).toBe(first.contractId);
    expect(same.version).toBe(1);
·
    const second = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("instruction v2"),
      basedOnContractId: first.contractId,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
      continuityOperationId: newId("op"),
    });
    expect(second.version).toBe(2);
    expect(second.interventionId).toBe(first.interventionId);
    const storedV2 = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: second.contractId,
    });
    expect(storedV2.supersedesContractId).toBe(first.contractId);
    const storedV1 = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    expect(storedV1.version).toBe(1);
    expect(storedV1.body.instructionText).toBe("instruction v1");
    expect(storedV1.fingerprint).toBe(first.fingerprint);
  });
·
  it("replays one operation and orders two different concurrent updates", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const operationId = newId("op");
    const [a, b] = await Promise.all([
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("même opération"),
        continuityOperationId: operationId,
      }),
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("même opération"),
        continuityOperationId: operationId,
      }),
    ]);
    expect(a.contractId).toBe(b.contractId);
    const rows = await db
      .select({ id: technicalContracts.id })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, key));
    expect(rows).toHaveLength(1);
·
    const other = newId("rctr");
    const results = await Promise.all([
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: other,
        body: body("course A"),
        continuityOperationId: newId("op"),
      }),
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: other,
        body: body("course B"),
        continuityOperationId: newId("op"),
      }),
    ]);
    const versions = results.map((result) => result.version).sort();
    expect(versions).toEqual([1, 2]);
    expect(new Set(results.map((result) => result.contractId)).size).toBe(2);
  });
·
  it("refuses a stale predecessor and keeps distinct contracts in one intervention", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const v1 = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("base"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const v2 = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("suite"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("trop tard"),
        basedOnContractId: v1.contractId,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
·
    const corrective = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("correctif"),
      correctsContractId: v2.contractId,
      interventionTitle: "autre titre volontairement proche",
    });
    expect(corrective.interventionId).toBe(v1.interventionId);
    expect(corrective.correctsContractId).toBe(v2.contractId);
    expect(corrective.version).toBe(1);
·
    const unrelated = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("autre finalité", "Réalisation"),
    });
    expect(unrelated.interventionId).not.toBe(v1.interventionId);
  });
·
  it("blocks a historical version and a human refusal without a second effect", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const current = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("autorisable"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("version suivante"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const applicability = await assessTechnicalContractMandateApplicability({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
    });
    expect(applicability.ok).toBe(false);
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: current.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toBeInstanceOf(StudioError);
·
    const draftKey = newId("rctr");
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: draftKey,
      body: body("brouillon"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: draftKey,
      body: body("brouillon suivant"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      markTechnicalContractReady({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.contractId,
        sourcesSufficient: true,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
·
    const live = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("refus"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: live.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const refused = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: live.fingerprint,
    });
    expect(refused.refused).toBe(true);
    expect(refused.status).toBe("CANCELLED");
    const attempts = await db
      .select({ id: effectAttempts.id, status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([{ id: prepared.attemptId, status: "CANCELLED" }]);
  });
·
  it("isolates pilots and projects and refuses a closed intervention", async () => {
    const owner = await seedPilotProjectWithCognitiveFiliation("owner");
    const other = await seedPilotProjectWithCognitiveFiliation("other");
    const created = await createTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      contractKey: newId("rctr"),
      body: body("privé"),
    });
    await expect(
      getTechnicalContract({
        pilotId: other.pilotId,
        projectId: owner.projectId,
        contractId: created.contractId,
      }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(
      getTechnicalContract({
        pilotId: owner.pilotId,
        projectId: other.projectId,
        contractId: created.contractId,
      }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    await closeRealizationIntervention({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      interventionId: created.interventionId!,
      note: "clôture pilote",
    });
    await expect(
      createTechnicalContract({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        contractKey: created.contractKey,
        body: body("après clôture"),
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
  });
});
```

## 14. Diff utile des fichiers modifiés

Les documents longs ne sont pas recopiés. Le diff est limité aux lignes ajoutées par ce cycle.

### projects/sfia-studio-next/web/src/db/schema.ts

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/web/src/db/schema.ts b/projects/sfia-studio-next/web/src/db/schema.ts
index da29c99c..1df27db7 100644
--- a/projects/sfia-studio-next/web/src/db/schema.ts
+++ b/projects/sfia-studio-next/web/src/db/schema.ts
@@ -919,7 +919,30 @@ export const observedGitFacts = pgTable(
   ],
 );
 ·
-/** D7 — canonical technical contract versions (ML5). Distinct from Nora replyDraft. */
+/** D7 — durable realization objective. Several contracts may belong to one intervention. */
+export const realizationInterventions = pgTable(
+  "realization_interventions",
+  {
+    id: text("id").primaryKey(),
+    projectId: text("project_id")
+      .notNull()
+      .references(() => projects.id),
+    ownerPilotId: text("owner_pilot_id")
+      .notNull()
+      .references(() => pilots.id),
+    title: text("title").notNull(),
+    objective: text("objective").notNull(),
+    status: text("status").notNull().default("OPEN"),
+    closedAt: timestamp("closed_at", { withTimezone: true }),
+    closedByPilotId: text("closed_by_pilot_id").references(() => pilots.id),
+    closureNote: text("closure_note"),
+    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
+    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
+  },
+  (t) => [index("realization_interventions_project_idx").on(t.projectId)],
+);
+·
+/** D7 — canonical technical contract versions. Distinct from Nora replyDraft. */
 export const technicalContracts = pgTable(
   "technical_contracts",
   {
@@ -952,6 +975,10 @@ export const technicalContracts = pgTable(
     /** C17 — filiation to exact cognitive work (additive). */
     cognitiveWorkId: text("cognitive_work_id"),
     cognitiveRevision: integer("cognitive_revision"),
+    interventionId: text("intervention_id").references(() => realizationInterventions.id),
+    continuityOperationId: text("continuity_operation_id"),
+    correctsContractId: text("corrects_contract_id"),
+    originAttemptId: text("origin_attempt_id").references(() => effectAttempts.id),
     createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
     updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
   },
@@ -964,6 +991,10 @@ export const technicalContracts = pgTable(
     index("technical_contracts_project_idx").on(t.projectId),
     index("technical_contracts_fingerprint_idx").on(t.fingerprint),
     index("technical_contracts_cognitive_work_idx").on(t.cognitiveWorkId),
+    index("technical_contracts_intervention_idx").on(t.interventionId),
+    uniqueIndex("technical_contracts_continuity_operation_uidx")
+      .on(t.projectId, t.continuityOperationId)
+      .where(sql`${t.continuityOperationId} IS NOT NULL`),
   ],
 );
 ·
```

### projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index d7e4f2ef..377e2c1b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -2,12 +2,15 @@ import { and, desc, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { projects, technicalContracts } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";
-import { newId } from "@/lib/ids";
 import type { TechnicalContractBody } from "./types";
 import {
   instructionFingerprint,
   technicalContractFingerprint,
 } from "./technical-contract-fingerprint";
+import {
+  assertCurrentContractVersion,
+  persistRealizationContractVersion,
+} from "./realization-continuity";
 ·
 export {
   instructionFingerprint,
@@ -109,6 +112,16 @@ export async function createTechnicalContract(input: {
   sourcesSufficient?: boolean;
   cognitiveWorkId?: string | null;
   cognitiveRevision?: number | null;
+  /** Server-owned replay key. The same operation returns the same version. */
+  continuityOperationId?: string | null;
+  /** Exact predecessor the caller believes is current. Stale ids conflict. */
+  basedOnContractId?: string | null;
+  interventionId?: string | null;
+  interventionTitle?: string | null;
+  interventionObjective?: string | null;
+  /** Distinct contract being corrected. Not a version successor. */
+  correctsContractId?: string | null;
+  originAttemptId?: string | null;
 }) {
   await assertProject(input.pilotId, input.projectId);
   assertContractBodyComplete(input.body);
@@ -118,8 +131,7 @@ export async function createTechnicalContract(input: {
     sourcesSufficient: input.sourcesSufficient,
   });
   // Explicit markReady required for READY — syntax alone never promotes.
-  const status =
-    input.markReady === true && readiness.ready ? "READY" : "DRAFT";
+  const status = input.markReady === true && readiness.ready ? "READY" : "DRAFT";
   if (input.markReady === true && !readiness.ready) {
     throw new StudioError(
       "REQUIRES_REQUALIFICATION",
@@ -129,71 +141,27 @@ export async function createTechnicalContract(input: {
   }
 ·
   const fingerprint = technicalContractFingerprint(input.body);
-  const instructionFp = instructionFingerprint(input.body.instructionText);
-·
-  const latest = (
-    await db
-      .select({ version: technicalContracts.version })
-      .from(technicalContracts)
-      .where(
-        and(
-          eq(technicalContracts.projectId, input.projectId),
-          eq(technicalContracts.contractKey, input.contractKey),
-        ),
-      )
-      .orderBy(desc(technicalContracts.version))
-      .limit(1)
-  )[0];
-  const version = (latest?.version ?? 0) + 1;
-  const id = newId("tctr");
-  const now = new Date();
-  await db.insert(technicalContracts).values({
-    id,
-    projectId: input.projectId,
+  const stored = await persistRealizationContractVersion({
     pilotId: input.pilotId,
-    preparationId: input.preparationId ?? null,
+    projectId: input.projectId,
+    preparationId: input.preparationId,
     contractKey: input.contractKey,
-    version,
+    body: input.body,
     fingerprint,
     status,
-    title: input.body.title,
-    engagementsJson: JSON.stringify(input.body.engagements),
-    voletsJson: JSON.stringify(input.body.volets),
-    instructionText: input.body.instructionText,
-    risksJson: JSON.stringify(input.body.risks),
-    exclusionsJson: JSON.stringify(input.body.exclusions),
-    acceptanceJson: JSON.stringify(input.body.acceptance),
-    executorJson: JSON.stringify(input.body.executor),
-    stopConditionsJson: JSON.stringify(input.body.stopConditions),
-    reversibilityLimitsJson: JSON.stringify(input.body.reversibilityLimits ?? []),
-    gitScopeJson: input.body.gitScope ? JSON.stringify(input.body.gitScope) : null,
-    readinessJson: JSON.stringify({
-      ...readiness,
-      cognitiveFiliation: {
-        workId: input.cognitiveWorkId ?? null,
-        revision: input.cognitiveRevision ?? null,
-        preparationId: input.preparationId ?? null,
-      },
-    }),
-    sourceTurnCommandId: input.sourceTurnCommandId ?? null,
-    supersedesContractId: input.supersedesContractId ?? null,
-    cognitiveWorkId: input.cognitiveWorkId ?? null,
-    cognitiveRevision: input.cognitiveRevision ?? null,
-    createdAt: now,
-    updatedAt: now,
-  });
-·
-  return {
-    contractId: id,
-    contractKey: input.contractKey,
-    version,
-    fingerprint,
-    instructionFingerprint: instructionFp,
-    status: status as "READY" | "DRAFT",
     readiness,
-    cognitiveWorkId: input.cognitiveWorkId ?? null,
-    cognitiveRevision: input.cognitiveRevision ?? null,
-  };
+    sourceTurnCommandId: input.sourceTurnCommandId,
+    cognitiveWorkId: input.cognitiveWorkId,
+    cognitiveRevision: input.cognitiveRevision,
+    continuityOperationId: input.continuityOperationId,
+    basedOnContractId: input.basedOnContractId ?? input.supersedesContractId,
+    interventionId: input.interventionId,
+    interventionTitle: input.interventionTitle,
+    interventionObjective: input.interventionObjective,
+    correctsContractId: input.correctsContractId,
+    originAttemptId: input.originAttemptId,
+  });
+  return { ...stored, readiness: stored.readiness ?? readiness };
 }
 ·
 /** Promote DRAFT → READY after D3/D6 sufficiency re-check. */
@@ -226,6 +194,11 @@ export async function markTechnicalContractReady(input: {
       { exposeMessage: true },
     );
   }
+  await assertCurrentContractVersion({
+    projectId: input.projectId,
+    contractKey: row.contractKey,
+    version: row.version,
+  });
   await db
     .update(technicalContracts)
     .set({
@@ -323,6 +296,11 @@ function rowToContract(row: typeof technicalContracts.$inferSelect) {
     preparationId: row.preparationId,
     cognitiveWorkId: row.cognitiveWorkId ?? null,
     cognitiveRevision: row.cognitiveRevision ?? null,
+    interventionId: row.interventionId ?? null,
+    interventionAttachment: row.interventionId ? "QUALIFIED" : "UNQUALIFIED_HISTORICAL",
+    supersedesContractId: row.supersedesContractId ?? null,
+    correctsContractId: row.correctsContractId ?? null,
+    originAttemptId: row.originAttemptId ?? null,
     body,
     readiness,
     createdAt: row.createdAt.toISOString(),
```

### projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
index 864b8f3f..be78dcaf 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
@@ -227,6 +227,15 @@ export async function assessTechnicalContractMandateApplicability(input: {
   if (recomputed !== row.fingerprint) {
     return { ok: false, reason: "Empreinte ≠ représentation persistée" };
   }
+  const { contractVersionIsCurrent } = await import("./realization-continuity");
+  const current = await contractVersionIsCurrent({
+    projectId: input.projectId,
+    contractKey: row.contractKey,
+    version: row.version,
+  });
+  if (!current) {
+    return { ok: false, reason: "Version historique — mandat non applicable" };
+  }
   const workId = row.cognitiveWorkId ?? null;
   const boundRevision = row.cognitiveRevision;
   if (!workId || boundRevision == null) {
```

### projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
index 0c5e920d..87852da7 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
@@ -29,6 +29,11 @@ export type NoraContractPrepareInput = {
   investigationOverride?: InvestigationState | null;
   cognitiveWorkId?: string | null;
   cognitiveRevision?: number | null;
+  continuityOperationId?: string | null;
+  basedOnContractId?: string | null;
+  interventionId?: string | null;
+  correctsContractId?: string | null;
+  originAttemptId?: string | null;
 };
 ·
 /**
@@ -102,6 +107,11 @@ export async function prepareTechnicalContractFromNora(
       input.cognitiveWorkId ?? evaluated.cognitiveWorkId ?? null,
     cognitiveRevision:
       input.cognitiveRevision ?? evaluated.cognitiveRevision ?? null,
+    continuityOperationId: input.continuityOperationId,
+    basedOnContractId: input.basedOnContractId,
+    interventionId: input.interventionId,
+    correctsContractId: input.correctsContractId,
+    originAttemptId: input.originAttemptId,
   });
 ·
   return {
```

### projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index adf20bbb..78ee27b1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -215,6 +215,9 @@ export type NoraContractBridgeInput = {
   attemptPrepare?: boolean;
   contractKey?: string;
   sourceTurnCommandId?: string | null;
+  /** Verified origin of a distinct corrective contract. Not inferred from prose. */
+  originContractId?: string | null;
+  originAttemptId?: string | null;
   /** C17 — exact cognitive work filiation (server-resolved). */
   workId?: string | null;
   workRevision?: number | null;
@@ -411,9 +414,55 @@ export async function bridgeNoraTurnToContractPreparation(
         : []),
     ];
   }
-  const key =
-    input.contractKey ??
-    `nora-${input.preparationId.slice(-8)}-${Date.now().toString(36)}`;
+  const { resolvePreparationContractKey } = await import(
+    "@/domains/execution/realization-continuity"
+  );
+  let resolved: Awaited<ReturnType<typeof resolvePreparationContractKey>>;
+  try {
+    resolved = await resolvePreparationContractKey({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      preparationId: input.preparationId,
+      contractKey: input.contractKey,
+    });
+  } catch (error) {
+    const message = error instanceof Error ? error.message : "Rattachement refusé";
+    return {
+      intentDetected,
+      correctiveIntent,
+      investigation: evaluated,
+      prepared: null,
+      blockedReason: message,
+      cursorRedispatch: false,
+    };
+  }
+  if (resolved.ambiguous && !input.originContractId) {
+    return {
+      intentDetected,
+      correctiveIntent,
+      investigation: evaluated,
+      prepared: null,
+      blockedReason:
+        "Rattachement contractuel ambigu — aucune création. Précisez le contrat à poursuivre.",
+      cursorRedispatch: false,
+    };
+  }
+  if (correctiveIntent && input.originContractId) {
+    /* A distinct corrective contract is created below from the verified origin. */
+  } else if (correctiveIntent && !resolved.contractKey) {
+    return {
+      intentDetected,
+      correctiveIntent,
+      investigation: evaluated,
+      prepared: null,
+      blockedReason:
+        "Contrat correctif sans référence d'origine ni contrat courant — rattachement non inventé",
+      cursorRedispatch: false,
+    };
+  }
+  const key = input.originContractId
+    ? `rctr_${input.originContractId}`
+    : (resolved.contractKey ?? `rctr_${input.preparationId}`);
 ·
   try {
     await appendActivityEvent({
@@ -441,6 +490,10 @@ export async function bridgeNoraTurnToContractPreparation(
       investigationOverride: evaluated,
       cognitiveWorkId: evaluated.cognitiveWorkId ?? input.workId ?? null,
       cognitiveRevision: evaluated.cognitiveRevision ?? input.workRevision ?? null,
+      continuityOperationId: input.turnCommandId,
+      interventionId: input.originContractId ? null : resolved.interventionId,
+      correctsContractId: input.originContractId ?? null,
+      originAttemptId: input.originAttemptId ?? null,
     });
     try {
       await appendActivityEvent({
```

### projects/sfia-studio-next/web/scripts/db-migrate.sh

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/web/scripts/db-migrate.sh b/projects/sfia-studio-next/web/scripts/db-migrate.sh
index 0a4901dd..4f4f6aab 100755
--- a/projects/sfia-studio-next/web/scripts/db-migrate.sh
+++ b/projects/sfia-studio-next/web/scripts/db-migrate.sh
@@ -47,4 +47,5 @@ apply "026_admin_collector_ops_and_password_null.sql"
 apply "027_derived_embedding_chunks.sql"
 apply "028_pilot_portfolio_organization.sql"
 apply "029_preparation_title_and_project_name.sql"
-echo "db:migrate OK (001→029)"
\ No newline at end of file
+apply "030_realization_interventions.sql"
+echo "db:migrate OK (001→030)"
\ No newline at end of file
```

### projects/sfia-studio-next/construction/delivery-history.md

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index a75802ed..db3b148c 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-CONTRACT-CONTINUITY-DEV
+·
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — identité d'intervention, continuité et versionnement des contrats de réalisation
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `61976b98be2dfdfb92e9639e2fb10c51caa3276f`
+- **commit**: `feat(next): establish realization intervention and contract continuity` — SHA exact consigné dans le Review Pack après publication
+- **schema_revision**: migration additive `030_realization_interventions` ; la constante runtime `schemaRevision` reste `028_pilot_portfolio_organization`
+- **scope**: cycle 1 du lot 1, livraison 2. Intervention durable, rattachement des nouvelles versions, rejeu par opération, conflit sur prédécesseur obsolète, contrat correctif distinct, interdiction d'autoriser une version historique. Les 68 contrats DEV existants restent sans intervention inventée.
+- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN — BY MANDATE · RECETTE non déployée
+- **reserves**: production contractuelle Nora du cycle 2 non engagée ; requalification cognitive à contenu inchangé non élargie ; constante de schéma runtime non alignée sur 030
+·
 ## delivery_id: DELIV-2026-11-29-ML5-ASSESSMENT-NULL-BOUNDARY-DEV
 ·
 - **date_local**: 2026-11-29 (Europe/Paris)
```

### projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index d2a9050d..a7f00edc 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement
 ·
+> **Cycle 1 — 29 novembre 2026 — socle DEV, non adopté.** Une intervention `realization_interventions` regroupe les contrats de réalisation. Les nouvelles versions exigent une intervention. Les contrats historiques restent explicitement non rattachés. Le contenu canonique inchangé ne crée pas de version. Une version non courante ne peut plus être qualifiée READY ni préparée pour exécution. La production cognitive complète, la visionneuse et l'exécution LIVE restent hors de ce cycle. NO RELEASE.
+·
 > **Registre de revue ML5 — contenu validé comme support de suivi par Morris ; Gate C accepté avec réserves et GO de construction ML5 exprimés le 23/11/2026.** Aucun GO implicite de push projet, PR, merge, recette/cutover, release, adoption ou promotion.
 ·
 | Champ | Valeur |
```

### projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 4b213528..d3fd1a4f 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Préparation cognitive transverse de Nora et réalisation technique gouvernée
 ·
+> **Comportement introduit le 29 novembre 2026, cycle 1.** La première préparation contractuelle d'une finalité nouvelle crée une intervention et un contrat V1. Une modification du contenu canonique crée la version suivante dans la même intervention et référence la version précédente. Le même contenu, la même opération rejouée ou une simple consultation ne créent rien. Un contrat correctif est un nouveau contrat dans l'intervention d'origine, uniquement si l'origine est vérifiée. Un rattachement ambigu bloque sans contrat parasite. Ce document de conception n'est pas réécrit.
+·
 ## Contrat fonctionnel consolidé — trajectoire ML5
 ·
 | Champ | Valeur |
```

### projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index e8e6fb10..001bac4f 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor
 ·
+> **Écart traité le 29 novembre 2026, cycle 1.** Le modèle `technical_contracts` est conservé. L'identité logique reste `contractKey`, l'identité de version reste `id`. `supersedesContractId` ne porte que la succession de versions. La filiation corrective utilise `corrects_contract_id` et, si elle est vérifiée, `origin_attempt_id`. Aucune empreinte historique n'est recalculée.
+·
 ## Base d'investigation architecture et UX — ML5
 ·
 > **Lecture prioritaire :** axes A, B et C consolidés aux **§15–17** ; **§18 axe D** : Cursor SDK local, états LIVE sobres, branche Git de travail, handoff de fin de tentative et revue globale Nora. **§18.12 précise la convergence du 23/11 et prime sur toute suggestion historique de revue intermédiaire.** Aucune implémentation ni preuve runtime/REAL, aucun GO construction, PR, merge ou ADOPTED.
```

### projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md

```diff
commit 0c2c50a014c7cdc46a33494f382990a62dab8ea7
Author: Morris Cleland <morris@macbook-air.home>
Date:   Sun Nov 29 16:39:39 2026 +0100
·
    feat(next): establish realization intervention and contract continuity
 ·
    Co-authored-by: Cursor <cursoragent@cursor.com>
·
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index d003c565..0c730e33 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 : conception intégrée du conducteur cognitif et de la production Nora
 ·
+> **Raccordement minimal du 29 novembre 2026.** Le pont Nora ne fabrique plus de clé de contrat à partir de l'horloge. Il poursuit la clé déjà portée par la préparation, crée une clé stable pour une finalité nouvelle, ou bloque si plusieurs contrats existent sans référence explicite. Le cycle 2 reste propriétaire de la qualification sémantique des nouvelles demandes.
+·
 | Champ | Valeur |
 |---|---|
 | Date | 24 novembre 2026 |
```
