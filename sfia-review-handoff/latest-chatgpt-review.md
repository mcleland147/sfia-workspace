# ATLAS-007 — Diagnostic causal comparatif post-correctif RECETTE (cycle 9 QA)

Date et heure : 2026-12-16 11:05 CET
delivery_id : ATLAS-007-CAUSAL-DIAGNOSIS-2026-12-16
Objectif : établir les causes des incidents Morris du 16/12/2026 sur RECETTE `70da6d640`, sans correctif.
Verdict cycle : **DIAGNOSTIC COMPLETE WITH RESERVES — ROOT CAUSE PARTIALLY ESTABLISHED**

---

## Instruction ChatGPT (template §9.1)

Relire ce handoff distant et les preuves SQL/logs citées. Valider la frontière **échec de sortie structurée fournisseur** vs **échec de continuation post-effets** vs **projection UX activité**. Proposer à Morris un macro-lot correctif distinct (pas d’implémentation sans GO) : (1) résilience `replyDraft` / intents après tours outillés ; (2) continuation `cognitiveContinueFromFacts` ; (3) affichage historique d’activité sur tours sans bulle assistant. B1 : constater qu’une capitalisation partielle a eu lieu sur la tentative B — arbitrer visibilité Journal vs attentes Morris. N04 reste suspendu jusqu’à correctif + retest.

---

## Git Review Index

| Objet | Valeur |
| --- | --- |
| Worktree | `/Users/morris/Projects/sfia-wt-next-cognitive-production-continuity` |
| Branche | `fix/next-cognitive-production-continuity` |
| HEAD local/distant | `70da6d640cef16777e5cbf213da026b785ae75f2` |
| main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| RECETTE servie | SHA `70da6d640` · BUILD `ZfDbVYkDQaOrtoquAX_p2` · PID 63234 · :3200 |
| Worktree RECETTE | `/Users/morris/Projects/sfia-wt-atlas-007-recette-20261216` |
| DEV | :3100 inchangé |
| Fichiers untracked | manifestes RECETTE + `.tmp-sfia-review/` (conservés) |
| Mutations | **aucune** (lecture seule) |

---

## Sources consultées

- Gouvernance ENV-01 / SEF / décisions 04–06/12 (refs main applicables)
- Candidat servi `70da6d640` : `service.ts`, `mission-continuity.ts`, `NoraConversation.tsx`, `nora-adapter.ts`, `semantic-qualification.ts`, `turn-projection.ts`
- Handoffs historiques : `036d61a1`, `cac5c1ce`, `16a4decb`, `a73cc084` (statuts passés, non confondus avec l’état courant)
- Preuves runtime : PostgreSQL RECETTE read-only, `recette-ml5.out.log` (SFIA_OBS)

---

## Contexte métier

Projet Atlas `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f`. Message Pilote unique (2247 caractères) réutilisé sur les tentatives — `client_turn_key_fp` identique `f62e61cf3b5e` sur les tours Atlas-007 du 16/12.

---

## Tableau comparatif — quatre incidents ATLAS-007

| # | Heure Paris | SHA BUILD | `tcmd` / `op` | Mécanisme causal principal | Preuve | Qualification | Effets propriétaires | Restitution | Journal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **1** | 06:16 | `78ab769` / `ShxbfWI1…` | `tcmd_d68d8a32` / `op_46112d81` | Tour primaire : fournisseur contacté, **0 tool_calls**, fin en `semanticQualificationStatus=UNAVAILABLE`, message assistant vide (`status=UNKNOWN`). **Pas de ligne SFIA_OBS `PROVIDER_SCHEMA_OR_OUTPUT` terminale** — cause exacte (reply vide vs autre refus) **indéterminée** sans payload fournisseur persisté. | DB + logs 05:16:17–47 UTC | `SEMANTIC_NONE` documentaire · intents 0 | Aucun D4 | Aucune bulle exploitable | Inchangé |
| **2** | 06:32 | `78ab769` | `tcmd_8755ca04` / `op_5d69e32d` | **`PROVIDER_SCHEMA_OR_OUTPUT`** après lecture V2 complète : `zod_issue_path=intents.1`, `invalid_type`, 4 tool_calls. Qualification non persistée (`UNAVAILABLE`). | SFIA_OBS 05:33:15Z | idem | Aucun | Assistant `INTERRUPTED` len 0 | Inchangé |
| **3 — Tentative A** | 10:43–10:44 | `70da6d640` / `ZfDbVYk…` | `tcmd_73fff036` / `op_c96acc5f` | Même famille que **#2** mais chemin **`replyDraft`** (`invalid_type`) après **5 tool_calls** et lecture doc V2. Correctifs ATLAS-007 **ne couvrent pas** le type invalide (non chaîne vide). | SFIA_OBS 09:44:09Z · 15 événements activité persistés | `UNAVAILABLE` | Aucun | `INTERRUPTED` len 0 · activité DB présente | Inchangé |
| **4 — Tentative B** | 10:44–10:46 | `70da6d640` | `tcmd_dd8a6b8c` / `op_ae60cc79` | **Phase primaire réussie** : qualification `QUALIFIED`, 3 intents, 6 tool_calls, réponse assistant **4029** car. **Capitalisation D4 exécutée** (3 écritures journalières loguées). **Phase continuation** (`tcmd_dd8a6b8c` / gen continuation) : **`PROVIDER_SCHEMA_OR_OUTPUT` sur `replyDraft`** → `restitutionPending=true` alors que la réponse initiale subsiste. | SFIA_OBS 09:45:28–53Z · `result_json.turnProjection` | `QUALIFIED` | Knowledge APPLIED (2 effets) · pas de D4 documentaire | Bannière UX · cognitif partiellement livré | **+1 acquis** + révision synthèse sujet |

**Lecture transverse :** les correctifs ATLAS-007 (admission reply vide, diagnostics, CONSERVE_ONLY) **n’éliminent pas** la classe d’échecs **`structured_output_invalid_type` sur `replyDraft` (et historiquement `intents.*`)** après contexte outillé lourd. La tentative B montre une **deuxième frontière** : enchaînement **effets D4 réussis → `cognitiveContinueFromFacts` obligatoire** qui échoue sur la même validation.

---

## Chronologie — Tentative A (10:43–10:44 Paris)

1. 10:43:03 — `d3.turn.accepted` `op_c96acc5f` (même empreinte client que les autres essais).
2. 10:43:11–10:43:40 — génération `gen_4b87a9c0` : outils, lecture **Dossier architecture V2** (19 737 car.).
3. 10:44:09 — `d3.nora.provider_attempt` **UNKNOWN** `PROVIDER_SCHEMA_OR_OUTPUT` · `replyDraft` · `tool_calls_observed=5`.
4. 10:44:09 — tour `completed` meta `turn_status=UNKNOWN` · qualification documentaire `NONE`.
5. Persistance : assistant `msg_4d5cc695` `INTERRUPTED` contenu **0** · **15** lignes `nora_activity_events` dont clôture « Tour interrompu ».

## Chronologie — Tentative B (10:44–10:46 Paris)

1. 10:44:27 — nouvel `op_ae60cc79` (relance même texte).
2. 10:44:30–10:45:28 — primaire `gen_d3c6abe5` : investigations, lecture V2, qualification **3 intents** (`d6-atlas-principes-v1`, `d4-atlas-sujet`, `d4-atlas-acquis-maintenance`).
3. 10:45:28 — `d3.turn.knowledge_capitalisation` **SUCCESS** `capitalisation_written=3` · effets knowledge **APPLIED**.
4. 10:45:28 — démarrage continuation (`tcmd_dd8a6b8c`, `maxTurns=2`).
5. 10:45:53 — continuation **échoue** `PROVIDER_SCHEMA_OR_OUTPUT` · `replyDraft` · `tool_calls_observed=0`.
6. Tour durable `COMPLETE` · `turnProjection.restitutionPending=true` · assistant `COMPLETE` 4029 car.

---

## Axe B — B1 / capitalisation

| Question | Constat |
| --- | --- |
| Intentions qualifiées (tentative B) | 3 intents mémoire / pilotage dont principes de conception + sujet + acquis maintenance |
| Capitalisation tentée | Oui — `capitalisation_written=3` (obs) |
| Persisté | **1 nouvel acquis** `acq_acc9e86f…` (10:45:28) · **révision synthèse** `ksr_59a46eb0…` · sujet `subj_e6d774ab…` mis à jour |
| Refus épistémique | `FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE` sur acquis (effet APPLIED avec raison métier) |
| Position B1 | **Situation mixte 3+4** : effets durables partiels **réussis** mais **mal intégrés à la restitution** ; visibilité Journal possiblement sous-perçue (1 acquis + synthèse vs attente d’événements visibles à l’écran) |

Tentatives A et incidents #1/#2 : **situation 1** (pas de qualification exploitable / pas d’effet).

---

## Axe C — Restitution incomplète (tentative B)

- `factsBlock` alimenté par **`applicativeFactsForNora`** après effets knowledge (pas D4 documentaire — `document_act_qualification` = `NONE`).
- `service.ts` ~5843–5966 : si `factsBlock` non vide → **`cognitiveContinueFromFacts`** ; succès seulement si continuation `COMPLETE` + texte + qualification ≠ `UNAVAILABLE`.
- Échec continuation → `continueFailedAfterEffect=true` · **`restitutionPending=true`** · **`assistantBody` conserve la réponse primaire** (4029 car.) → bannière « n'a pas intégré le résultat de l'opération ».
- **Ne pas inférer** un échec D4 : les événements activité montrent `d4.capitalisation` / `nora.effect.knowledge` **COMPLETED**.

Extrait déterminant (`service.ts` servi) :

```typescript
const restitutionUsable =
  continued.status === "COMPLETE" &&
  continued.content.trim().length > 0 &&
  continued.qualification.status !== "UNAVAILABLE";
if (restitutionUsable) {
  assistantBody = continued.content.trim();
} else {
  continueFailedAfterEffect = true;
  restitutionPending = true;
}
```

Continuation (`mission-continuity.ts`) : `specialistMaxTurns: 2`, `continuationReadOnly: true`, réutilise `generateNoraReply` — donc **même contrat structuré** que le primaire.

---

## Axe D — Activité LIVE tentative A

| Hypothèse | Verdict |
| --- | --- |
| Perte des traces | **Rejetée** — 15 `nora_activity_events` pour `tcmd_73fff036` |
| Non projection | **Confirmée (UX)** — `NoraConversation.tsx` : `if (!showBubble && !proj?.restitutionPending) return null` masque **toute la ligne** message, **y compris** le lien `NoraTurnActivityHistory` quand assistant vide |
| Qualification anomalie | **ATLAS-007-OBS-01** (séparée de la cause schema) — indisponibilité perçue de l’historique après interruption |

Tentative B : activité visible (bulle non vide + 20 événements).

---

## Verdict sur correctifs ATLAS-007 précédents

| Correctif | Pertinence | Efficacité observée RECETTE |
| --- | --- | --- |
| Refus reply vide / `pilotRestitutionAdmissible` | Pertinent pour empty/whitespace | **Non déclenché** sur ces incidents (échec **type** invalide, pas chaîne vide) |
| Diagnostics schema / `streamingNotes` | Pertinent | **Peu ou pas exposés au Pilote** sur tours `INTERRUPTED` (champs vides en DB sur échecs) |
| CONSERVE_ONLY / owner effects | Hors chemin critique ici | N/A |
| Troncature `prepareLiveStructuredOutput` | Pertinente pour sur-longueur | **Insuffisante** face à `replyDraft` non-string |

---

## Causes (synthèse)

| Classe | Certitude |
| --- | --- |
| **C1** — Validation sortie structurée OpenAI (`ModelBehaviorError` / `invalid_type` sur `replyDraft` ou `intents.*`) après contexte riche | **Certaine** (#2, #3, continuation #4) |
| **C2** — Enchaînement **effets applicatifs réussis → continuation cognitive obligatoire** qui échoue alors que le primaire est acceptable | **Certaine** (#4) |
| **C3** — **Projection UX** masque l’historique d’activité si pas de bulle | **Certaine** (#3) |
| **C4** — Incident 06:16 sans obs terminale | **Probable** empty/UNAVAILABLE (famille ATLAS-007 initiale) **Indéterminé** sans payload |

---

## Risques de régression & périmètre correctif recommandé (sans implémentation)

1. **Résilience structurée** : normalisation/salvage `replyDraft` non-string + intents partiellement invalides après tools (sans affaiblir D4/D6) — tests PG sur tours outillés + continuation.
2. **Continuation** : politique explicite quand le primaire est `COMPLETE` et effets knowledge confirmés — éviter de bloquer le Pilote sur une **deuxième** émission structurée fragile (options : restitution canonique des faits applicatifs, continuation text-only bornée, ou fusion primaire+faits si continuation échoue avec garde-fous).
3. **UX observabilité** : rendre `turnCommandId`/historique même si `content` assistant vide.
4. **Journal** : améliorer la surface UX des écritures acquis/synthèse (hors bug causal principal).

Scénarios de non-régression proposés : message Atlas multi-intentions ; reprise après capitalisation ; tour interrompu avec consultation activité ; comparaison primaire vs continuation schema.

---

## Requêtes SQL reproductibles (READ ONLY)

```sql
-- Tours Atlas 16/12
SELECT operation_id, status, error_category,
       created_at AT TIME ZONE 'Europe/Paris' AS paris,
       result_json::jsonb ->> 'semanticQualificationStatus' AS sem,
       result_json::jsonb -> 'turnProjection' ->> 'restitutionPending' AS rest_pending
FROM conversation_turn_commands tc
JOIN conversations c ON c.id = tc.conversation_id
WHERE c.project_id = 'proj_c1cb3e41-24d3-4991-8418-2a6942d0863f'
  AND tc.created_at >= '2026-12-16'
ORDER BY tc.created_at;

-- Activité par tour
SELECT tc.operation_id, count(e.id)
FROM conversation_turn_commands tc
LEFT JOIN nora_activity_events e ON e.turn_command_id = tc.id
WHERE tc.operation_id IN ('op_c96acc5f-5982-4fe9-bbe5-0d2e3e6bbc21','op_ae60cc79-f70b-47fa-b23d-8b829176c3c5')
GROUP BY tc.operation_id;

-- Journal Atlas
SELECT id, created_at AT TIME ZONE 'Europe/Paris', left(statement,80)
FROM knowledge_acquis
WHERE project_id = 'proj_c1cb3e41-24d3-4991-8418-2a6942d0863f'
ORDER BY created_at DESC LIMIT 5;
```

---

## Limites

- Contenu exact du JSON fournisseur non persisté (SDK redacted) — impossible de prouver la valeur `replyDraft` rejetée.
- Pas de nouveau LIVE / pas de rejeu du message (mandat).
- BEHAVIOR PROVEN ATLAS-007 : **NOT RUN** · ADOPTED : **NOT**.

---

## État programme

ATLAS-007 **OPEN** · B1 **OPEN** (capitalisation partielle + restitution) · N04 **suspendu** · N08 **IN PROGRESS** · **NO RELEASE** · **NOT MERGED** · **NOT ADOPTED**

## Gate Morris suivant

GO distinct sur macro-lot correctif (résilience schema + continuation + UX activité) avant reprise N04 naturelle.
