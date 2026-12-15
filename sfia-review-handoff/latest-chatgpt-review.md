# Review Pack FULL — ATLAS-004 causal investigation (N02 documentary production)

**Date/heure** : 15/12/2026, ~21:11–21:14 Europe/Paris (20:11–20:14 UTC)
**Anomalie** : ATLAS-004
**Cycle** : 9 — QA / validation (RUN investigation, READ ONLY)
**Publisher** : Cursor (candidate guidance, no product mutation)
**Mandat** : diagnostic causal transverse ; **NO FIX IMPLEMENTED**

---

## Verdict technique (diagnostic)

**DIAGNOSTIC COMPLETE WITH RESERVES — ROOT CAUSE PARTIALLY ESTABLISHED**

| Champ produit / programme (inchangé par ce diagnostic) | Valeur |
| --- | --- |
| ATLAS-004 | OPEN |
| N02 campagne Atlas | BLOCKED |
| N03–N08 Atlas | ON HOLD |
| NO RELEASE / NOT ADOPTED | oui |

**Synthèse causale (chaîne établie)** : la demande de dossier d’architecture fonctionnelle n’a produit **aucun document D4** ni admission d’effet. Trois tours distincts sur le même texte Pilote ont enchaîné : (1) **reprise à tort** de l’enveloppe d’investigation saturée `cgw_89181999` (~1,94 M tokens d’entrée cumulés) → refus d’émission fournisseur `ProviderEmissionRefusedError` / `restitution_reserve` ; (2) **clarification de rattachement** `ATTACHMENT_CLARIFY` alimentée par un travail **OPEN orphelin** de préparation `cgw_6705c715` (sans `project_id`) proposant un objectif obsolète de démarrage Atlas ; (3) après ouverture d’une **nouvelle enveloppe** `cgw_4f50d57e`, échec de qualification structurée **`ModelBehaviorError`** sur `intents.0.sourceEvidence` (`sdk_redacted:too_big`) → suspension `TECHNICAL_SEGMENT_BOUNDARY` **avant** toute qualification documentaire (`SEMANTIC_NONE`, `d4_attempted: false`). Les ~1,86 M tokens FinOps observés sur l’investigation précédente **ont contribué au blocage du tour 1** (enveloppe saturée) ; ils **ne sont pas** la cause directe du tour 3 (nouvelle enveloppe, ~64k tokens).

**Réserve principale** : le client UI n’a pas été instrumenté dans ce cycle — on ne prouve pas que le troisième envoi a bien propagé `forceNewCognitiveWork: true` depuis le chip « indépendamment » (effet serveur compatible avec une nouvelle enveloppe).

---

## 1. Git Truth

### 1.1 Initial (début d’investigation)

| Élément | Valeur |
| --- | --- |
| Worktree d’investigation | `/Users/morris/Projects/sfia-wt-next-observability-finops` |
| Branche | `feat/next-observability-finops` |
| HEAD | `a0b10fb9b488bf4e2d94040e575a33ffaa0d6adc` |
| `origin/main` (fetch) | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| Modifications projet | aucune (seul `?? .tmp-sfia-review/`) |

### 1.2 Runtime RECETTE servi (consultation seule)

| Champ | Attendu (manifeste TRA-01) | Observé |
| --- | --- | --- |
| `source_sha` (logs + start script) | `56381ab29dae428b164c3a04da5c59b9f88e84d3` | **OK** (`SFIA_OBS` 15/12 20:11–20:13) |
| `BUILD_ID` | `0-Rpg-Q32GoyN4SZztmNa` | **OK** (HTML + logs) |
| Arbre web | `8f333099a89d2e9980894cc84a4eb965c4cb90e1` | **OK** (worktree recette `git rev-parse HEAD^{tree}:projects/sfia-studio-next/web`) |
| Port / lane | 3200 / RECETTE | **OK** |
| Base PG | `sfia_next_recette_ml4` @ 127.0.0.1:5434 | **OK** (docker `sfia-next-recette-pg`) |
| Schéma 033 | attendu | **NON VÉRIFIÉ en base** (aucune table `__drizzle_migrations` / `schema_migrations` listée) — confiance manifeste + présence tables ML5 |
| `.env.local` `SFIA_SOURCE_SHA` | peut diverger | `d265611b…` sur disque ; **écrasé** par `start-recette-ml5.sh` → `56381ab29…` à l’exécution |

Worktree servi : `/Users/morris/Projects/sfia-wt-next-recette-reliability-20261214` @ `56381ab29`.

### 1.3 Final (fin d’investigation)

À contrôler après publication handoff : `git status --short` inchangé sur worktree investigation (hors `.tmp-sfia-review` + handoff branch).

---

## 2. Périmètre fonctionnel

- **Projet** : Atlas — `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f` (créé 15/12/2026 18:30 UTC).
- **Conversation** : `conv_69fe437e-1820-4546-bb72-31e324109a8e`.
- **Préparation** : `prep_d2560104-83c3-4eff-b245-c1da5c403236`.
- **Demande incident** : message Pilote du 15/12 ~21:12 Paris (production dossier d’architecture fonctionnelle capitalisant les investigations).
- **Documents projet Atlas** : **0** ligne `documents` (confirmé SQL).

---

## 3. Chronologie corrélée (Europe/Paris = UTC+1)

| # | Heure (Paris) | `turn_command` | `operation_id` | Travail cognitif | Statut terminal | Mécanisme clé |
| --- | --- | --- | --- | --- | --- | --- |
| **T0** | avant 21:12 | `tcmd_58bf118f…` | `op_ffbf8f00…` | `cgw_89181999` (investigation) | COMPLETE | Dernier succès : confrontation code / cartographie (~896k tokens segment FinOps côté Morris — cohérent avec ressources work) |
| **T1** | **21:11:58** | `tcmd_229861dd…` | `op_ebf4916f…` | **Reprise** `cgw_89181999` `resumed:true` rev 107 | UNKNOWN / **INTERRUPTED** | 3 tool calls puis `ProviderEmissionRefusedError` / `restitution_reserve` ; `document_act`: `SEMANTIC_NONE` ; assistant **vide** |
| **T2** | **21:12:50** | `tcmd_5d2ea9dc…` | `op_2fa3a091…` | aucun (`cognitiveWork: null`) | UNKNOWN (~5 s) | `NEEDS_CLARIFICATION` / `ATTACHMENT_CLARIFY` + `continueChoices` ; message Nora visible |
| **T3** | **21:13:11** | `tcmd_fda68ba7…` | `op_0a674b16…` | **Nouveau** `cgw_4f50d57e` seg 01 | UNKNOWN / **INTERRUPTED** | `ModelBehaviorError` `intents.0.sourceEvidence` `too_big` → `TECHNICAL_SEGMENT_BOUNDARY` ; FinOps **2** requêtes / **64 493** tokens |

**Fingerprint demande** : `request_fingerprint` identique `b3b6c1b22e164bee` sur T1–T3 ; `client_turn_key` **différent** par tentative (rejeux client, pas idempotence même clé).

### 3.1 Travaux cognitifs (état final)

| `cognitive_work_id` | Statut | `project_id` | Objectif (tronc.) | Ressources (extraits) |
| --- | --- | --- | --- | --- |
| `cgw_5ca7c11a…` | COMPLETE | Atlas | Approche de travail / résultats attendus | ~81k in |
| `cgw_89181999…` | COMPLETE | Atlas | Cartographie ↔ code | **~1 936 568 in**, 7 req provider, durée ~484s |
| `cgw_6705c715…` | **OPEN** | **NULL** | « Évaluer si les éléments… démarrer Atlas » | orphelin préparation |
| `cgw_4f50d57e…` | **SUSPENDED** | Atlas | Texte intégral demande documentaire | **62 150 in**, 2 req, `interrupt_cause=TECHNICAL_SEGMENT_BOUNDARY` |

---

## 4. Axes d’investigation

### A — Reconstruction

Preuves primaires : PostgreSQL RECETTE (read-only), `~/.local/share/sfia-studio-next/logs/recette-ml5.out.log` (`SFIA_OBS`), code `56381ab29`.

**T1** — Log excerpt :

```text
2026-12-15T20:12:27.391Z … d3.nora.provider_attempt … error_name_stable":"ProviderEmissionRefusedError" … error_category":"restitution_reserve" … tool_calls_observed":3
2026-12-15T20:12:27.476Z … d3.turn.document_act_qualification … qualification_reason":"SEMANTIC_NONE","documentary_intent_signal":false,"d4_attempted":false
```

**T2** — `result_json.qualification` :

- `cognitiveWorkRelation`: `CLARIFY`
- `replyDraft`: texte UI « Je ne peux pas déterminer… »
- `continueChoices[1]`: `cognitiveWorkId` = `cgw_6705c715-38fe-4fb0-80df-44177e98638f` (OPEN, **sans** projet)

**T3** — Log :

```text
2026-12-15T20:13:34.915Z … error_name_stable":"ModelBehaviorError" … validation_rule_hint":"sdk_redacted:too_big" … zod_issue_path":"intents.0.sourceEvidence"
```

### B — Rattachement / continuité

- Code : `run-nora-cognitive-turn.ts` (`resolveCognitiveWorkAttachment`, `AMBIGUOUS_MULTI_OPEN`, `NEW_PRODUCTION_FROM_PRIOR_ACQUIS`) ; `cognitive-work-attachment.ts` (`attachmentResumeChoices`, `ATTACHMENT_SEMANTIC_CLARIFY`).
- **Fait** : tant qu’existe un travail `OPEN|RUNNING|SUSPENDED` sur la préparation, un **probe d’attachement** s’exécute avant le segment d’investigation (`attachmentOnly`, outils désactivés, `maxProviderCalls: 2`).
- **Fait** : T1 n’a **pas** créé d’enveloppe documentaire ; il a **repris** `cgw_89181999` malgré une demande de production documentaire (aucun intent `d4.create_document` qualifié au moment `document_act_qualification`).
- **Fait** : l’option « Poursuivre : Évaluer si… démarrer Atlas » provient de `cgw_6705c715` (**OPEN**, `project_id` null) — objectif N01, pas l’investigation récente.
- **Hypothèse renforcée** : `NEW_PRODUCTION_FROM_PRIOR_ACQUIS` / fork post-saturation **ne s’est pas appliqué** sur T1 faute de qualification structurée avec intent `d4.create_document` au bon moment.

### C — Enveloppes / consommation

- `cgw_89181999.resources_json` : inputTokens **1 936 568** — dépasse le seuil de saturation documenté (`saturatedFloor` ~95 % enveloppe dans `resolveCognitiveWorkAttachment`).
- T1 : refus d’émission **avant** restitution complète (`ProviderEmissionRefusedError`, notes `restitution_reserve`) — **pas** un plafond FinOps UI sur le nouveau segment.
- T3 : enveloppe neuve ; consommation observée **alignée** fiche FinOps Morris (64 493 tokens, 2 requêtes) ; `provider_usage_observations` agrégée sur `tcmd_fda68ba7…`.

### D — Mobilisation documentaire D3/D4

- Sur **tous** les tours incident (T1–T3), événements `d3.turn.document_act_qualification` : `qualification_kind: NONE`, `qualification_reason: SEMANTIC_NONE`, `documentary_intent_signal: false`, `d4_attempted: false`.
- **Aucun** événement `d3.turn.document_proposal` ce soir-là pour Atlas.
- **Cause** : la chaîne s’arrête en qualification Nora / frontière technique **avant** `document-act` métier CREATE.

### E — Observabilité interruption

| Symptôme Morris | Explication technique (établie) |
| --- | --- |
| Badge **Limite** / ~5 s (T2) | `activity-labels.ts` : statut tour `UNKNOWN` + nature `UNCERTAIN` → badge « Limite » ; T2 sans appel provider productif (`tool_calls: 0`) |
| Détail réponse interrompue non ouvrable | assistant `content` vide ; activité objective `LIMITED` « Tour interrompu » sans corps génération |
| FinOps 2 requêtes sans ventilation | ledger / rollups partiels sur segment interrompu (`provider_usage_observations` lignes sans tokens + ligne agrégée) |
| Deux libellés d’interruption UI | T1/T3 : interruption technique stream ; T2 : clarification attachement (pas mutation) — messages produit distincts |
| Propositions « expirées » | **NON OBSERVÉ** en base ; probable TTL UI après rejeux — non tracé server-side |

### F — Régression / antériorité

- Mécanismes **déjà documentés** dans le code : RB-27/RB-31 fork documentaire (`NEW_PRODUCTION_FROM_PRIOR_ACQUIS`), clarify multi-open (`AMBIGUOUS_MULTI_OPEN`), plafonds prose `sourceEvidence` (`semantic-qualification.ts`, `LIVE_PROSE_HARD_MAX` 2000).
- Tests existants : `cognitive-work-attachment.pg.test.ts`, `ml5-cognitive-failure-continuity.pg.test.ts` — **pas** de scénario intégré reproduisant « gros investigation work + OPEN orphan prep work + documentaire naturel » observé en RECETTE.
- **TRA-01** : pas de lien causal démontré ; incident sur candidat `56381ab29` déjà en RECETTE.

**Blast radius** : continuité cognitive multi-travaux sur une préparation ; production documentaire D4 après longue investigation ; UX reprise / chips ; états `UNKNOWN` + intentions d’effet ouvertes.

### G — Recommandations (sans implémentation)

1. **Rattachement** : fermer ou rattacher `cgw_6705c715` (OPEN sans projet) ; filtrer `attachmentResumeChoices` sur travaux **liés au projet** ou objectifs encore pertinents.
2. **Fork documentaire** : si le texte Pilote vise une production documentaire capitalisant des acquis, forker **sans reprendre** une enveloppe ≥ saturation même sans intent Nora précoce (garde-fou serveur sur tokens cumulés + type de demande sémantique).
3. **Qualification** : sur échec `sourceEvidence too_big`, stratégie de récupération (troncature contrôlée / re-prompt) au lieu de `TECHNICAL_SEGMENT_BOUNDARY` sec sans livrable.
4. **UI reprise** : garantir que le chip « indépendamment » envoie toujours `forceNewCognitiveWork: true` + trace observabilité.
5. **Reprise Atlas** : reprendre depuis `cgw_4f50d57e` SUSPENDED ou nouvelle enveloppe avec choix Pilote explicite ; **ne pas** reset projet ; acquis investigation dans `cgw_89181999` conservés.

**Critères d’acceptation correctif** :

- Même message Pilote → au plus une clarification métier utile ; pas de reprise `cgw_89181999` saturé.
- Qualification avec intent `d4.create_document` ou équivalent sémantique → proposition documentaire ou refus métier explicite.
- Pas d’option « Poursuivre » vers travaux OPEN orphelins / objectifs obsolètes.
- Tests PG ou unitaires couvrant orphan OPEN + documentary fork.

---

## 5. Références code (arbre web 8f333099)

| Sujet | Fichier | Zone |
| --- | --- | --- |
| Attachment / clarify | `web/src/domains/conversation/run-nora-cognitive-turn.ts` | `resolveCognitiveWorkAttachment` ~883–1090 ; clarify branch ~1460–1514 |
| Choices UI | `web/src/domains/conversation/cognitive-work-attachment.ts` | `attachmentResumeChoices`, `attachmentLimitQualification` |
| Badge Limite | `web/src/domains/conversation/activity-labels.ts` | ~1399–1425 |
| Refus émission | `web/src/domains/conversation/provider-emission-frontier.ts` | `ProviderEmissionRefusedError`, budgets globaux |
| Schema intents | `web/src/domains/conversation/semantic-qualification.ts` | `sourceEvidence` max 2000 × 8 |
| Prose limits Nora | `web/src/domains/conversation/nora-adapter.ts` | plafonds ~240 `sourceEvidence` |

---

## 6. Requêtes SQL utiles (expurgées)

```sql
-- Projet Atlas
SELECT id, name, created_at FROM projects
WHERE id = 'proj_c1cb3e41-24d3-4991-8418-2a6942d0863f';

-- Travaux + incident turns
SELECT id, status, project_id, left(objective, 60), interrupt_cause
FROM cognitive_works
WHERE id IN (
  'cgw_89181999-765e-4fc4-8d70-43dfefdb67cc',
  'cgw_6705c715-38fe-4fb0-80df-44177e98638f',
  'cgw_4f50d57e-23b6-48a4-b915-c96af0aefeb9'
);

SELECT id, status, error_category, operation_id, created_at
FROM conversation_turn_commands
WHERE id IN (
  'tcmd_229861dd-bae6-463b-b11f-358987ef11dc',
  'tcmd_5d2ea9dc-b9b9-4216-86f8-645fdf509a3e',
  'tcmd_fda68ba7-0695-4624-a832-f174d125f64b'
);
```

---

## 7. Faits / hypothèses / refutations

| Énoncé | Statut |
| --- | --- |
| Blocage dû uniquement au cumul ~1,86 M tokens sur fiche incident T3 | **Réfuté** — T3 nouvelle enveloppe ~64k tokens |
| Aucune mutation / admission en base | **Partiel** — tours UNKNOWN, travail `cgw_4f50d57e` créé et suspendu ; 0 documents |
| Production documentaire reconnue puis refusée D4 | **Réfuté** — jamais `d4_attempted` |
| Saturation investigation + mauvaise reprise T1 | **Établi** (logs + DB + resources_json) |
| Clarify alimenté par travail OPEN orphelin | **Établi** (`cgw_6705c715`) |
| Échec schema `sourceEvidence` bloque T3 | **Établi** (log SFIA_OBS + attempt notes) |
| Cause unique | **Réfuté** — chaîne multi-étapes |

---

## 8. Preuve absence de modification projet

Investigation limitée à :

- écriture `.tmp-sfia-review/chatgpt-review.md` ;
- publication handoff `sfia/review-handoff` (fichier canonique uniquement).

Aucun commit sur `projects/sfia-studio-next/`, pas de migration, pas de restart RECETTE mandaté (consultation seule).

---

## 9. Décisions attendues — Morris

1. Périmètre correctif : rattachement seul, qualification `sourceEvidence`, ou les deux + hygiene travaux OPEN ?
2. Reprise N02 : rejouer avec chip « indépendamment » après correctif, ou procédure manuelle de reprise enveloppe `cgw_4f50d57e` ?
3. Clôture orphelin `cgw_6705c715` en données RECETTE (hors scope ce cycle).

---

## 10. Instruction ChatGPT (revue)

Consulter ce fichier sur `sfia/review-handoff` (`latest-chatgpt-review.md`), vérifier SHA distant post-push, cohérence chronologie/preuves, puis synthèse Morris + prochaine décision.

**Handoff publication** : voir section commit CI (publisher shell).

---

## Publication handoff (à compléter par publisher)

- Branche : `sfia/review-handoff`
- Fichier : `sfia-review-handoff/latest-chatgpt-review.md`
- Message commit : `docs(review): diagnose Atlas documentary production interruption`