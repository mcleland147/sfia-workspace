# ATLAS-007 — Investigation causale interruption Nora (RECETTE)

Date du rapport : 2026-12-16 06:24 CET (2026-12-16T05:24:51Z UTC)
Cycle : 9 — QA / validation (RUN investigation, READ ONLY)
Profil : Standard · Typologie : RUN — incident
delivery_id : ATLAS-007-CAUSAL-INVESTIGATION-2026-12-16

## Instruction ChatGPT (SFIA §9.1 — obligatoire)

Consulter ce handoff distant et **ne pas** inférer de cause depuis la consommation FinOps seule. Vérifier sur le candidat RECETTE servi (`78ab76967…`, BUILD `ShxbfWI1hel12IQm8rJ3U`, :3200) les corrélations SQL et `result_json` reproduites ci-dessous. Distinction impérative : **verdict causal** (section Verdict) ≠ **verdict handoff** (`HANDOFF UPDATED — REMOTE VERIFIED`). Accompagner Morris pour la reprise N04 uniquement après arbitrage — aucune correction ni relance automatique dans ce cycle.

## Verdict causal principal

**DIAGNOSTIC COMPLETE WITH RESERVES — ROOT CAUSE PARTIALLY ESTABLISHED**

| Programme | État |
| --- | --- |
| ATLAS-007 | **OPEN** |
| ATLAS-004 | Non rouvert (pas de preuve de régression rattachement / sourceEvidence) |
| ATLAS-003 | DEFERRED BY MORRIS |
| B1 | OPEN / PARTIALLY PROVEN (absence capitalisation sur session N04, pas d’échec propriétaire ce tour) |
| N04 reprise | Suspendue jusqu’à décision Morris |
| N08 | IN PROGRESS |
| NO CORRECTIVE DELIVERY · NO RELEASE · NOT MERGED |

### Cause établie (chaîne)

1. Tour `tcmd_d68d8a32` (06:16:13 Paris) sur message Pilote `msg_74f084e6` (principes modèle de connaissance + demande d’exemples).
2. Génération `gen_5ad59568` : appel fournisseur **réussi** (`provider_usage_observations` : 24 451 in / 4 031 out, `succeeded`), **0** tool call, notes `structured_non_stream_finalOutput`.
3. **Aucun texte Pilote** persisté (`messages.content` assistant vide, `status=UNKNOWN`).
4. `conversation_turn_commands.result_json` : `status=UNKNOWN`, `semanticQualificationStatus=UNAVAILABLE`, `clarifications=["EMPTY_OR_INVALID_OUTPUT"]`, `capitalisationAttempted=[]`.
5. Mécanisme code (SHA servi) : après `acceptConversationalOutput`, si `content` vide (ex. `replyDraft` vide autorisé par `acceptConversationalOutput` ligne 708 : longueur 0 non rejetée), `generateNoraReplyStructured` renvoie `UNKNOWN` + `EMPTY_OR_INVALID_OUTPUT` (`nora-adapter.ts` ~2385–2408). **Pas** `ModelBehaviorError sourceEvidence too_big`, **pas** `ProviderEmissionRefusedError` saturation, **pas** `ATTACHMENT_CLARIFY`.

### Réserves / non établi

- **Payload structuré fournisseur non persisté** en base : impossible de prouver si le modèle a émis des `intents` (ex. `d4.record_knowledge`) ensuite peelés vs. `replyDraft` seul vide.
- Logs `SFIA_OBS` ne contiennent pas `QUALIFICATION_REPLY_ABSENT` / `QUALIFICATION_SCHEMA_INVALID` pour ce tour (streaming notes non répliquées dans `result_json.attempts`).
- **B1** : sur tous les tours COMPLETE du 16/12 (05:01→06:09), `capitalisationAttempted=0` — absence de proposition structurée capitalisable **établie** pour la session ; pas de preuve qu’une intention métier durable aurait dû être écrite sans qualification Nora.

## 1. Git truth (local, avant/après investigation)

| Élément | Valeur observée |
| --- | --- |
| Worktree investigation | `/Users/morris/Projects/sfia-wt-next-cognitive-production-continuity` |
| Branche | `fix/next-cognitive-production-continuity` @ `3ccaeee1b9433cbc167fa125a50023d82afd789d` (doc) |
| SHA source RECETTE (mandat) | `78ab76967c0d4549e08f7fe75f6f50e388ba81ee` — **ancêtre de** `origin/fix/next-cognitive-production-continuity` (vérifié `git merge-base --is-ancestor`) |
| Arbre web | `5f0855f6d6104061b908b724932ad0de36e9fabb` |
| Worktree RECETTE servi | `/Users/morris/Projects/sfia-wt-atlas-continuity-recette-20261216` @ detached `78ab76967c0d4549e08f7fe75f6f50e388ba81ee` |
| BUILD_ID servi | `ShxbfWI1hel12IQm8rJ3U` (logs `SFIA_OBS` + `.next/BUILD_ID`) |
| `SFIA_SOURCE_SHA` start script | `78ab76967c0d4549e08f7fe75f6f50e388ba81ee` |
| PID :3200 | 42271 (cwd worktree RECETTE ci-dessus) |
| DEV :3100 | Inchangé (non muté) |
| PostgreSQL | `sfia-next-recette-pg:5434` / `sfia_next_recette_ml4` |
| git status après | `?? .tmp-sfia-review/`, `?? …/atlas-continuity-recette-manifest-20261216.md` (pré-existant livraison) — **aucun commit projet** |

## 2. Chronologie corrélée (Europe/Paris)

| Heure | Événement | Identifiants |
| --- | --- | --- |
| 06:16:13.512 | Tour accepté | `req_a9eac793`, `op_46112d81`, `tcmd_d68d8a32`, `client_turn_key` `turn-fefe8b23…`, `request_fingerprint` `f62e61cf3b5e2645…` |
| 06:16:13 | Message Pilote persisté | `msg_74f084e6` ord. 44, len 2247, ancre texte confirmée |
| 06:16:17 | Policy + provider attempt | `gen_5ad59568`, `att_75c0da696eeaaf28` |
| 06:16:47 | Tour terminé UNKNOWN | `msg_4b71f614` ord. 45, assistant vide |
| FinOps segment 03 (UI Morris ~06:16) | Observation | `segment_index=2`, 24 451 / 4 031 tokens, 1 requête (agrégat travail `cgw_ed003a43`) |

**Travail cognitif** : `cgw_ed003a43` (objectif modèle hybride c4fdfe4 vs 78ab769), `resumed:true`, `revision=26`, `parent_work_id=cgw_dc1c0069`, statut **OPEN**, `interrupt_cause=AWAIT_PILOT`, `state.sufficiency=SUFFICIENT`, `production.status=COMPLETE` (synthèses segments 05:51 et 06:10). **Pas** reprise enveloppe saturée Atlas-004 (`cgw_89181999`).

## 3. État persistant métier / B1

| Objet | Observation read-only |
| --- | --- |
| Capitalisation tour incident | `capitalisationAttempted=[]`, `capitalisation=[]`, `humanDecisionCreated=false` |
| Knowledge effects | `replyAllowsKnowledgeEffects=false` (statut ≠ COMPLETE) — chemin `REPLY_NOT_ADMISSIBLE` **non déclenché** (aucun intent intégré) |
| Sujets / acquis | 1 sujet, 4 acquis — dernier acquis **15/12** ; `knowledge_subject_events` count **0** |
| Décisions humaines | 1 décision (15/12 20:00), **aucune** liée au message 06:16 |
| Tours 16/12 COMPLETE | Tous `capitalisationAttempted=0` (05:01–06:09) |

**UI « intention d’effet reste ouverte »** : bannière `NoraConversation` `activity===error` (texte figé), **pas** preuve d’effet métier persisté `pending` — `pendingEffectBlocked=false`, `nextTurnKind=INCERTAIN` dans `result_json`.

## 4. FinOps « Abouti » vs tour interrompu

`mapCognitiveResultLabel` : `sufficiency===SUFFICIENT` && `production===COMPLETE` ⇒ **Abouti**, indépendamment du dernier tour UNKNOWN. Le travail agrège 3 segments réussis ; le segment 03 a consommé des tokens sans production textuelle nouveau.

## 5. Comparaison ATLAS-004

| ATLAS-004 | ATLAS-007 (ce tour) |
| --- | --- |
| Enveloppe saturée / restitution_reserve | Non — ressources ~305k in cumul, segment 03 modeste |
| Orphelin prep clarify | Non — reprise `cgw_ed003a43` légitime |
| `sourceEvidence too_big` | Non — `SEMANTIC_NONE` document act, pas d’intents |
| `ATTACHMENT_CLARIFY` | Non |

**Conclusion** : incident **indépendant** de la famille ATLAS-004 ; correctif 78ab769 **non contredit** par les faits observés.

## 6. Extraits code (SHA `78ab76967c0d4549e08f7fe75f6f50e388ba81ee`)

### acceptConversationalOutput — replyDraft vide admis
`projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts` — test longueur ne rejette pas `""` :

```
696:710:projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
export function acceptConversationalOutput(raw: unknown): ...
  const reply = record.replyDraft;
  if (typeof reply !== "string" || reply.length > REPLY_DRAFT_MAX_CHARS) {
    return { ok: false, reason: "REPLY_ABSENT" };
  }
```

### Clôture UNKNOWN si pas de contenu
```
2385:2408:projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
  if (!content || qualification.status === "UNAVAILABLE") {
    return {
      status: "UNKNOWN",
      content: "",
      qualification:
        qualification.status === "UNAVAILABLE"
          ? qualification
          : unavailableQualification("EMPTY_OR_INVALID_OUTPUT"),
    };
  }
```

### Knowledge effects — REPLY_NOT_ADMISSIBLE si pas COMPLETE
```
3047:3070:projects/sfia-studio-next/web/src/domains/conversation/service.ts
  const replyAllowsKnowledgeEffects =
    reply.status === "COMPLETE" || interruptedWithDocumentEarly;
  ...
  reasonCode: "REPLY_NOT_ADMISSIBLE",
```

### FinOps Abouti
```
277:292:projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
  if (sufficiency === "SUFFICIENT" && finalized) return "Abouti";
```

## 7. Preuves SQL reproductibles (READ ONLY)

```sql
-- Tour incident
SELECT id, status, operation_id, generation_id, user_message_id, assistant_message_id, error_category
FROM conversation_turn_commands WHERE id = 'tcmd_d68d8a32-571f-4967-a0c0-49b32bfb4bb1';

SELECT id, status, length(content) FROM messages WHERE id IN (
  'msg_74f084e6-12b0-4a2f-b1f2-ba1e3eadb4e4',
  'msg_4b71f614-24ff-479e-9b85-16163060242a');

SELECT observed_at, segment_index, input_tokens, output_tokens, provider_requests, status
FROM provider_usage_observations
WHERE operation_id = 'op_46112d81-61db-4d62-8960-d341a1deb3a1';
```

## 8. Logs SFIA_OBS (extrait)

```
2026-12-16T05:16:13.521Z d3.turn.accepted op_46112d81…
2026-12-16T05:16:17.630Z d3.nora.provider_attempt gen_5ad59568 att_75c0da696eeaaf28
2026-12-16T05:16:47.195Z d3.turn.completed outcome UNKNOWN turn_status UNKNOWN tool_calls 0
```

(Fichier : `~/.local/share/sfia-studio-next/logs/recette-ml5.out.log`)

## 9. Hypothèses écartées

- Interruption réseau / timeout explicite (pas dans notes ; ~30s génération normale)
- Refus fournisseur saturation / restitution_reserve
- Échec attachment / orphelin prep
- `ModelBehaviorError` `sourceEvidence` (ATLAS-004)
- Exécution capitalisation propriétaire (aucune tentative enregistrée)
- `TERMINAL_TX_EXCEPTION` sur commit tour (tour en UNKNOWN mais `result_json` cohérent)

## 10. Recommandation de sortie (sans implémentation)

| Option | Pertinence |
| --- | --- |
| **A — Reprise naturelle sécurisée** | **Pertinent** si Morris accepte le risque modèle : travail `AWAIT_PILOT`, pas de mutation knowledge ; **recommandation conditionnelle** — reformuler ou reprendre le même texte en surveillant capitalisation/intents. |
| **B — Correctif ciblé** | **Pertinent** si récurrence : refuser `replyDraft` vide après appel fournisseur réussi (`acceptConversationalOutput` min length ou garde `nora-adapter`) ; journaliser `QUALIFICATION_*` dans `result_json.attempts` ; optionnel persistance diagnostic `finalOutput` hash. Périmètre minimal : qualification/restitution, pas FinOps seul. |
| **C — Investigation complémentaire** | **Si** Morris exige preuve intents fournisseur : activer trace diagnostique **sans** rejouer LIVE (rétention contrôlée / export provider metadata) — hors scope ce cycle. |

**Conditions reprise N04** : confirmer avec Morris lecture Journal inchangée attendue ; éviter double capitalisation si future reprise émet `d4.record_knowledge` ; ne pas modifier manuellement travaux `cgw_*`.

## 11. Limites

- Investigation read-only ; pas de reproduction.
- Payload LLM brut non disponible en RECETTE.
- Heure UI FinOps vs horodatage DB : cohérent à ±1 min (Paris = UTC+1).

## 12. Handoff publication

Verdict handoff attendu : **HANDOFF UPDATED — REMOTE VERIFIED** (cycle distinct du verdict causal).
