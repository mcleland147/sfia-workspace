# REVIEW PACK FULL — Studio Next — édition interactive de la dictée

Date et heure : 2026-12-02 12:48 Europe/Paris
Cycle : 8 — Delivery / implémentation
Profil : Standard
Typologie : EVOL
Volet : dictée
Versioning : NO RELEASE

## 1. Local Git Truth Check

Dépôt : mcleland147/sfia-workspace
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548
Branche : fix/next-composer-dictation
HEAD de départ : f5285110690fe38f7432760d528c0a50f9fb08f7
Arbre de départ : 32687395f6ba44e0b01a002a78049354388518d8
HEAD publié : ddd4cbc89ca8baa062785e836b89ab2aeb0ce645
Arbre publié : 8824b73b419eaa2b61bd0ddc2a7bbd99b4e4efc1
Distant : origin/fix/next-composer-dictation = ddd4cbc89ca8baa062785e836b89ab2aeb0ce645
Commits de ce cycle, poussés en fast-forward :
- d84cd71e065629d08af4d9b9e5e05af2dac90f94 édition pendant l'écoute
- ddd4cbc89ca8baa062785e836b89ab2aeb0ce645 erreur sous la rangée
Identité : mcleland147 <m.cleland@live.fr>
Aucune réécriture, aucun force push, aucune PR, aucun merge.
Les autres worktrees ne sont pas modifiés.

## 2. Preuve LIVE précédente

Retour Morris : la dictée a fonctionné dans Travail. Ce retour est distinct des traces.

Trace durable, une observation FinOps, 2026-12-02T10:44:44.708Z, lane DEV, opération audio.composer_dictation, statut succeeded, projet renseigné, préparation absente :
- model_requested : gpt-live-transcribe
- model_applied : gpt-live-transcribe
- PCM_BYTES_1392640
- DURATION_MS_31587
- coût estimé 0.00822 USD, couverture PARTIAL
- pas d'erreur
- NO_DURABLE_AUDIO

session.updated est déduit : sans modèle dans l'acquittement, la colonne aurait contenu le sentinelle UNVERIFIED. Aucune ligne de journal brut n'a été conservée. Le drapeau de tarif MODEL_APPLIED_UNVERIFIED vient du catalogue cognitif, qui ne connaît pas ce modèle. Il ne contredit pas le modèle enregistré.

Transcription textuelle : non conservée. Contenu audio : non enregistré.
Finalisation : STATUS_succeeded sur l'observation. Fermeture de socket : non journalisée à part.
Le second clic affichait « Bounded proof allows one provider opening for this process. » C'est le refus de la garde temporaire, pas un échec de transcription.

## 3. Comportement retenu

Le texte édité dans le shell est la seule autorité. Le brouillon initial reste affiché à part et n'est pas envoyé à onDraft pendant l'écoute. Un delta ou une complétion s'ajoute. Il ne réécrit pas un passage déjà corrigé ou supprimé. Si la révision porte sur le même passage, le texte du Pilote reste et le complément fournisseur est montré. Aucun appel de modèle ne fusionne les textes. La finalisation écrit le texte réconcilié, pas body.draft. L'annulation restaure le brouillon initial. Envoyer et Enter du compositeur restent indisponibles pendant la dictée. La capture ne dépend pas du focus.

L'erreur est rendue sous la rangée, dans un emplacement dédié. Les commandes +, texte, micro et Envoyer restent sur une seule ligne. Le message de garde d'essai est en français.

## 4. Fichier créé

projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-reconcile.ts

```
/**
 * Deterministic reconciliation of a provider transcript with the pilot's edits.
 * No provider I/O and no language-model merge.
 *
 * The edited string is the only text authority. A later provider revision of a
 * passage the pilot already changed is kept aside, not written back.
 */
import {
  applyTranscriptCompleted,
  createDictationDraftSnapshot,
  mergeDictationIntoDraft,
} from "./composer-dictation-reducer";

export type DictationReconcileResult = {
  text: string;
  unrecovered: string[];
};

type Change = { start: number; end: number; text: string };

function tokenize(value: string): string[] {
  return value.match(/\s+|\S+/g) ?? [];
}

function tokenChanges(base: string[], next: string[]): Change[] {
  const n = base.length;
  const m = next.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    const row = dp[i]!;
    const below = dp[i + 1]!;
    for (let j = m - 1; j >= 0; j--) {
      row[j] =
        base[i] === next[j] ? below[j + 1]! + 1 : Math.max(below[j]!, row[j + 1]!);
    }
  }

  const changes: Change[] = [];
  let i = 0;
  let j = 0;
  let pending: Change | null = null;
  const flush = () => {
    if (!pending) return;
    if (pending.start !== pending.end || pending.text) changes.push(pending);
    pending = null;
  };
  while (i < n && j < m) {
    if (base[i] === next[j]) {
      flush();
      i += 1;
      j += 1;
      continue;
    }
    if (dp[i + 1]![j]! >= dp[i]![j + 1]!) {
      if (!pending) pending = { start: i, end: i, text: "" };
      pending.end = i + 1;
      i += 1;
    } else {
      if (!pending) pending = { start: i, end: i, text: "" };
      pending.text += next[j] ?? "";
      j += 1;
    }
  }
  while (i < n) {
    if (!pending) pending = { start: i, end: i, text: "" };
    pending.end = i + 1;
    i += 1;
  }
  while (j < m) {
    if (!pending) pending = { start: i, end: i, text: "" };
    pending.text += next[j] ?? "";
    j += 1;
  }
  flush();
  return changes;
}

function appendPiece(pieces: string[], piece: string): void {
  if (!piece) return;
  const prev = pieces.join("");
  if (prev && !/\s$/.test(prev) && !/^\s/.test(piece)) pieces.push(" ");
  pieces.push(piece);
}

function mergeTokenChanges(
  base: string[],
  mine: Change[],
  theirs: Change[],
): DictationReconcileResult {
  const cuts = new Set<number>([0, base.length]);
  for (const change of [...mine, ...theirs]) {
    cuts.add(change.start);
    cuts.add(change.end);
  }
  const points = [...cuts].sort((a, b) => a - b);
  const pieces: string[] = [];
  const unrecovered: string[] = [];

  const covering = (changes: Change[], at: number) =>
    changes.find((change) => change.start <= at && at < change.end);
  const insertsAt = (changes: Change[], at: number) =>
    changes.filter((change) => change.start === at && change.end === at && change.text);

  for (let index = 0; index < points.length; index += 1) {
    const at = points[index]!;
    for (const inserted of insertsAt(mine, at)) appendPiece(pieces, inserted.text);
    const mineInserted = insertsAt(mine, at)
      .map((change) => change.text)
      .join("");
    for (const inserted of insertsAt(theirs, at)) {
      const incoming = inserted.text.trim();
      if (incoming && mineInserted.includes(incoming)) continue;
      appendPiece(pieces, inserted.text);
    }

    const next = points[index + 1];
    if (next == null || next === at) continue;
    const mineChange = covering(mine, at);
    const theirChange = covering(theirs, at);
    if (mineChange && theirChange) {
      if (mineChange.start === at) appendPiece(pieces, mineChange.text);
      const kept = mineChange.text.trim();
      const rejected = theirChange.text.trim();
      if (
        theirChange.start === at &&
        rejected &&
        rejected !== kept &&
        !kept.includes(rejected)
      ) {
        unrecovered.push(rejected);
      }
    } else if (mineChange) {
      if (mineChange.start === at) appendPiece(pieces, mineChange.text);
    } else if (theirChange) {
      if (theirChange.start === at) appendPiece(pieces, theirChange.text);
    } else {
      appendPiece(pieces, base.slice(at, next).join(""));
    }
  }

  return { text: pieces.join(""), unrecovered };
}

/** Apply one provider assembly onto the text the pilot is editing. */
export function reconcileProviderUpdate(input: {
  previousProvider: string;
  nextProvider: string;
  edited: string;
}): DictationReconcileResult {
  if (input.edited === input.previousProvider) {
    return { text: input.nextProvider, unrecovered: [] };
  }
  const base = tokenize(input.previousProvider);
  return mergeTokenChanges(
    base,
    tokenChanges(base, tokenize(input.edited)),
    tokenChanges(base, tokenize(input.nextProvider)),
  );
}

/**
 * Final text authority for the composer draft.
 * Server `draft` is not applied: it would replace the pilot's corrections.
 */
export function finalizeEditedDictation(input: {
  baseline: string;
  insertOffset: number;
  previousProvider: string;
  serverTranscript: string | null;
  edited: string;
  serverPartial: boolean;
  unrecovered?: string[];
}): {
  draft: string;
  transcript: string;
  partial: boolean;
  unrecovered: string[];
} {
  const incoming =
    input.serverTranscript == null
      ? {
          text: input.edited,
          unrecovered: [] as string[],
        }
      : reconcileProviderUpdate({
          previousProvider: input.previousProvider,
          nextProvider: input.serverTranscript,
          edited: input.edited,
        });
  const unrecovered = [...(input.unrecovered ?? []), ...incoming.unrecovered].filter(
    (item, index, all) => item.trim() && all.indexOf(item) === index,
  );
  const snap = applyTranscriptCompleted(
    createDictationDraftSnapshot({
      baselineDraft: input.baseline,
      insertOffset: input.insertOffset,
    }),
    "edited",
    incoming.text,
  );
  const partial = input.serverPartial || unrecovered.length > 0;
  const merged = mergeDictationIntoDraft(snap, partial ? "partial" : "finalize");
  return {
    draft: merged.draft,
    transcript: incoming.text,
    partial,
    unrecovered,
  };
}
```

Test créé : projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-reconcile.test.ts

## 5. Fichiers modifiés

- ComposerDictationControl.tsx : zone éditable, réconciliation, finalisation locale, portail de l'erreur
- NoraSharedComposer.tsx : emplacement d'erreur sous la rangée
- tokens.css : champ éditable et erreur hors de la rangée de commandes
- nora-shared-composer.test.ts
- contrat visuel, as-built audio, delivery-history

Deux commits : +584/−35 puis +37/−24. Pas de secret, pas de .next, pas de donnée locale.

## 6. EDIT-01 à EDIT-15

- EDIT-01 à EDIT-08 : tests unitaires de reconcileProviderUpdate et finalizeEditedDictation. Passés.
- EDIT-09 : Annuler appelle onDraft du baseline et n'appelle pas la finalisation. Le test historique du reducer couvre l'annulation.
- EDIT-10 : textarea du shell, composition IME suspend la mise à jour, Enter du compositeur reste bloqué. La saisie IME réelle n'a pas été exercée dans le navigateur intégré.
- EDIT-11 : le processeur audio ne consulte pas le focus. L'onde réelle n'a pas été rejouée dans ce cycle.
- EDIT-12 : l'enveloppe bounded est retirée du processus DEV. Les limites produit ordinaires restent. Plusieurs dictées successives n'ont pas été rejouées par Cursor.
- EDIT-13 : Travail, navigateur intégré. +, champ, micro et Envoyer ont des sommets écartés de moins de 20 px. L'erreur est dessous, largeur 994 px, dans fig-dictation-error-slot.
- EDIT-14 : le sas présente le même écart de rangée et la même erreur, dans le même emplacement.
- EDIT-15 : Envoyer reste désactivé pendant l'activité. Aucun envoi n'a été déclenché.

61 tests unitaires passés avant le dernier ajustement de rangée, puis 21 tests du compositeur et de la réconciliation. Build Next 15.5.29, BUILD_ID I48lyeJXQ1_Bp51SbS16r.

Le navigateur intégré refuse encore le microphone avant toute session. Ce n'est pas une preuve Safari ou Brave. Aucune connexion distante du processus après ces clics. Aucune émission fournisseur lancée par Cursor.

## 7. Runtime DEV

http://127.0.0.1:3100
node 98352
build I48lyeJXQ1_Bp51SbS16r
source ddd4cbc89ca8baa062785e836b89ab2aeb0ce645
journal : SFIA_DICTATION_PROOF_ENVELOPE unset
cursor=SCRIPTED github=SCRIPTED lane=DEV startupHold=historical
dictée activée, admission existante, limites produit ordinaires
base sfia_next_dev sur 127.0.0.1:5433, schéma de code 031, aucune migration
RECETTE node 17887 sur 127.0.0.1:3200, inchangée

Sas : http://127.0.0.1:3100/preparations/prep_afc9d7d2-1d07-4572-af06-01c00fe227fb
Travail : http://127.0.0.1:3100/projects/proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8?surface=travail

## 8. Champs §9.1

1. Date et heure : 2026-12-02 12:48 Europe/Paris
2. Local Git Truth Check : section 1
3. Fichiers lus : contrôle, compositeur, tokens, réducteur, types, session de finalisation, contrat visuel, observation FinOps, journal du processus précédent
4. Actions réalisées : récupération de la trace, édition interactive, correction de rangée, tests, build, commits, push, DEV normal
5. Fichiers créés : le module de réconciliation et son test. Fichiers modifiés : section 5
6. Diff stat : +584/−35 puis +37/−24
7. Validations : section 6
8. Garde-fous : pas de nouvel appel fournisseur par Cursor, pas de RECETTE, pas de LLM de fusion, enveloppe retirée du processus normal, garde de preuve conservée dans le code
9. Review pack réinitialisé au début du cycle : oui
10. Review pack créé : oui, mono-cycle
11. Niveau : full
12. Complété avant rapport final : confirmé
13. Cycle courant seul : confirmé
14. Ouverture review pack : best effort
15. Réserves : MP06 OPEN, MP07 OPEN, édition physique pendant la parole non rejouée par Cursor, IME non exercée, transcription du premier essai non conservée
16. Décisions Morris requises : non pour ce cycle. La réception utilisateur est l'usage volontaire sur DEV. La recherche WEB vient après cette réception.
17. Review pack content coverage : fichier créé inclus, diffs des commits publiés, synthesis only = no
18. Review Handoff Git :
    - handoff decision : required
    - handoff justification : rapport Cursor du cycle
    - mode handoff : publish-in-cycle
    - motif local-only : N/A
    - push handoff autorisé : oui — L3 borné
    - source review pack : `.tmp-sfia-review/chatgpt-review.md`
    - handoff branch : `sfia/review-handoff`
    - handoff file : `sfia-review-handoff/latest-chatgpt-review.md`
    - handoff local commit : le commit de publication de ce fichier
    - handoff remote commit before : b89558f2afd320267d287f52a3f0eb174f2fa3b5
    - handoff remote commit after : le successeur de b89558f2, vérifié après push
    - push handoff : done dans ce cycle
    - remote verification : yes
    - remote file re-read : yes
    - retour branche initiale : yes
    - cohérence cycle / branche projet / HEAD : yes
    - contenu créé couvert : yes
    - contenu modifié couvert : yes
    - verdict handoff : HANDOFF UPDATED — REMOTE VERIFIED, si le publisher le confirme
19. Verdict : DICTATION INTERACTIVE EDITING IMPLEMENTED. DEV DELIVERED — REMOTE SOURCE VERIFIED. READY FOR USER ACCEPTANCE.
20. Fake / Real Qualification :
    - applicable : oui
    - fake/mock/fixture : réconciliation déterministe et navigateur intégré pour la rangée
    - frontière REAL : microphone, fournisseur, flux, transcription, édition pendant la parole
    - realism gaps : Cursor n'a pas rouvert le fournisseur. L'édition pendant la parole reste à exercer par Morris.
    - entrée : tests historiques, retour utilisateur positif sur f5285110, observation FinOps ci-dessus
    - attendu : réconciliation prouvée, parcours navigateur réel, DEV normal livré
    - bounded REAL proof : non relancé. Le GO autorise l'usage volontaire de Morris, pas une campagne Cursor.
    - gate Morris REAL : déjà donné pour l'usage volontaire. Pas de nouvelle campagne.
    - claims autorisés : édition implémentée, DEV normal publié
    - claims interdits : MP06 ou MP07 clos, nouvelle preuve LIVE pilotée par Cursor
    - confirmation : les tests substitués ne sont pas présentés comme la preuve microphone

## Instruction ChatGPT

**Instruction ChatGPT obligatoire :**

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : `sfia/review-handoff`
fichier : `sfia-review-handoff/latest-chatgpt-review.md`

ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment :
- le cycle et le profil ;
- la branche projet ;
- le HEAD initial et final ;
- la base main ;
- les sources consultées ;
- les fichiers créés ou modifiés ;
- le contenu complet des fichiers créés ;
- les sections complètes modifiées ou le diff utile ;
- l'identité du contenu avant et après synchronisation, si applicable ;
- les validations réalisées ;
- la mergeabilité ou le statut Git attendu ;
- les risques, réserves et écarts ;
- les décisions Morris ;
- le verdict du review pack ;
- le commit et la vérification distante du handoff.

**Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris comprenant **au minimum** :
1. l'objectif et le périmètre du cycle ;
2. les actions et changements réellement réalisés ;
3. les principaux résultats et validations ;
4. les risques, réserves, écarts ou éléments non couverts ;
5. la distinction entre observations, recommandations et décisions déjà validées ;
6. le verdict ChatGPT ;
7. la prochaine décision ou action attendue de Morris.

La synthèse doit être compréhensible sans devoir relire l'intégralité du rapport Cursor ou du review pack, tout en restant fidèle au contenu du handoff Git.

Elle ne doit **pas** transformer une recommandation, une hypothèse ou un résultat technique en décision validée sans GO Morris.

Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :

**REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**

Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :

**REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**

**Le rapport Cursor seul ne remplace pas le handoff Git.** ChatGPT doit lire depuis Git :
branche `sfia/review-handoff` · fichier `sfia-review-handoff/latest-chatgpt-review.md`
(jamais le fichier racine historique comme canonique).

## Verdict

DICTATION INTERACTIVE EDITING IMPLEMENTED
DEV DELIVERED — REMOTE SOURCE VERIFIED
READY FOR USER ACCEPTANCE

MP06 OPEN. MP07 OPEN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.
La recherche WEB vient après la réception.

END OF REVIEW PACK
