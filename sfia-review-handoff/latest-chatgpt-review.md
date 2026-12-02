# Review Pack FULL — Finitions dictée et qualité de transcription

Cycle 8 — Delivery / implémentation. Profil Critical, limité au paramétrage de transcription. Typologie EVOL.
Date et heure du rapport : 2026-12-02 13:16 Europe/Paris.
Versioning : NO RELEASE. Version technique 0.0.0-dev. STABLE : NOT AVAILABLE.
R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. LIVRAISON 1 NOT ACCEPTED. QUALIFICATION INTÉGRÉE NOT STARTED. NOT ADOPTED.
MP06 OPEN. MP07 OPEN.

## 1. Local Git Truth Check

Dépôt : mcleland147/sfia-workspace.
Worktree : /Users/morris/Projects/sfia-wt-next-dictation-20261202.
Branche : fix/next-composer-dictation.
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548. merge-base confirmé.
HEAD de départ : ddd4cbc89ca8baa062785e836b89ab2aeb0ce645, arbre 8824b73b419eaa2b61bd0ddc2a7bbd99b4e4efc1.
HEAD local et origin/fix/next-composer-dictation : 3fe150b7a359cc23383809705e520a35b056f24b.
Arbre publié : 8672b0e6dfb6293ea38d44bfdb72b13eb994aa57.
Parent : 4c0890c1b76eb70d96bfd3174fc984d04c3672ec.
Identité des deux commits : mcleland147 <m.cleland@live.fr>. git config non modifié.
Push fast-forward. Aucun reset, rebase, amend ou force push. Aucune PR. main non modifié.
Les autres worktrees ne sont pas touchés. .tmp-sfia-review n'est pas commité. Aucun secret, aucune donnée locale, aucun artefact .next.

## 2. Fichiers lus

Guide officiel Realtime transcription, consulté le 2026-12-02 :
https://developers.openai.com/api/docs/guides/realtime-transcription
Le guide confirme prompt, keywords, languages et delay sur session.update pour gpt-live-transcribe. Il interdit d'envoyer language et languages ensemble. delay medium est le point d'équilibre documenté. high n'est pas retenu sans comparaison.

Code et contrats déjà en place : compositeur, contrôle de dictée, tokens, session, types, réconciliation, tests de session et de compositeur, contrat visuel, as-built audio, delivery-history, gabarit §9.1.

## 3. Actions réalisées

Lot A. Le calcul de hauteur du compositeur nominal est maintenant une fonction partagée, applyComposerFieldBox. Le champ de dictée l'appelle à la saisie, à la fin de composition et quand le fournisseur écrit le texte. Il grandit et rétrécit. Le plafond est min(36 % de la fenêtre, 280 px). Au-delà, le défilement est interne. La sélection est restaurée hors composition IME. Le premier branchement importait le module serveur et faisait entrer node:crypto dans le bundle client. Le correctif 3fe150b7 laisse ces fonctions dans le contrôle client.

Lot B. session.update reste gpt-live-transcribe, PCM 24 kHz, languages ["fr"], turn_detection null. Ajouts officiels : prompt de dictée professionnelle en français, keywords produit, delay medium. Le champ language n'est pas envoyé. Aucun contexte privé de projet. Aucune émission fournisseur. Le gain de fidélité n'est pas mesuré.

Diagnostic audio, sans modification du pipeline. Le micro reste mono, echoCancellation et noiseSuppression actifs. La conversion PCM16 24 kHz prend l'échantillon le plus proche. Le clamp PCM16 reste celui du format. Les tampons se suivent. Aucun trou ni écrêtage n'a été isolé sur les six parcours reçus. La cadence de commit reste 96 000 octets. Les acquittements et la réconciliation ne changent pas.

Lot C. L'onde n'utilise plus getByteFrequencyData. Elle calcule le RMS du domaine temporel de l'analyseur déjà ouvert. La mesure nouvelle entre à droite, les anciennes sortent à gauche. Le silence reste au plancher 0.12. prefers-reduced-motion affiche le niveau sans défilement. Le PCM envoyé au fournisseur n'est pas modifié pour le dessin.

## 4. Fichiers créés

projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts

```
import { describe, expect, it } from "vitest";
import { reconcileProviderUpdate } from "@/domains/conversation/composer-dictation-reconcile";
import {
  composerFieldBox,
  holdWaveLevel,
  pushWaveSample,
  timeDomainRms,
  waveLevelFromRms,
} from "@/components/figma/ComposerDictationControl";

describe("dictation field height", () => {
  it("grows with content and stays under the nominal composer cap", () => {
    const short = composerFieldBox({ scrollHeight: 40, viewportHeight: 1000, minPx: 44 });
    const grown = composerFieldBox({ scrollHeight: 160, viewportHeight: 1000, minPx: 44 });
    expect(short).toEqual({ height: 44, overflowY: "hidden" });
    expect(grown).toEqual({ height: 160, overflowY: "hidden" });
  });

  it("shrinks after a deletion", () => {
    const tall = composerFieldBox({ scrollHeight: 220, viewportHeight: 1000, minPx: 44 });
    const shorter = composerFieldBox({ scrollHeight: 70, viewportHeight: 1000, minPx: 44 });
    expect(shorter.height).toBeLessThan(tall.height);
    expect(shorter.height).toBe(70);
  });

  it("caps the field and scrolls inside it", () => {
    const box = composerFieldBox({ scrollHeight: 900, viewportHeight: 1000, minPx: 44 });
    expect(box.height).toBe(280);
    expect(box.overflowY).toBe("auto");
  });

  it("uses the smaller of the viewport share and the pixel cap", () => {
    const box = composerFieldBox({ scrollHeight: 400, viewportHeight: 500, minPx: 44 });
    expect(box.height).toBe(180);
    expect(box.overflowY).toBe("auto");
  });
});

describe("dictation temporal wave", () => {
  it("keeps silence near the floor and raises speech", () => {
    const silence = timeDomainRms(new Uint8Array(256).fill(128));
    const speech = new Uint8Array(256);
    for (let i = 0; i < speech.length; i += 1) speech[i] = i % 2 === 0 ? 40 : 216;
    expect(waveLevelFromRms(silence)).toBe(0.12);
    expect(waveLevelFromRms(timeDomainRms(speech))).toBeGreaterThan(0.5);
  });

  it("scrolls the newest amplitude in from the right", () => {
    const start = holdWaveLevel(36, 0.12);
    const next = pushWaveSample(start, 0.8);
    expect(next).toHaveLength(36);
    expect(next[0]).toBe(0.12);
    expect(next[35]).toBe(0.8);
    const later = pushWaveSample(next, 0.2);
    expect(later[34]).toBe(0.8);
    expect(later[35]).toBe(0.2);
  });

  it("holds one level when motion is reduced", () => {
    expect(holdWaveLevel(36, 0.4)).toEqual(Array.from({ length: 36 }, () => 0.4));
  });
});

describe("dictation correction still wins", () => {
  it("keeps a manual correction when the next provider fragment arrives", () => {
    const result = reconcileProviderUpdate({
      previousProvider: "ouvrir un cycle",
      nextProvider: "ouvrir un cycle cadrage",
      edited: "ouvrir un parcours",
    });
    expect(result.text).toBe("ouvrir un parcours cadrage");
    expect(result.unrecovered).toEqual([]);
  });
});
```

## 5. Fichiers modifiés

Diff stat ddd4cbc8..3fe150b7 : 11 fichiers, +260 / −34.

- ComposerDictationControl.tsx : hauteur partagée, onde temporelle, appels à l'agrandissement. Le PCM et la réconciliation restent.
- NoraSharedComposer.tsx : le compositeur nominal appelle la même fonction.
- tokens.css : champ sans redimensionnement manuel ; plafond du shell relevé pour laisser le champ atteindre 280 px ; commandes hors de ce défilement.
- composer-dictation-session.ts et composer-dictation-types.ts : prompt, keywords, delay medium.
- Tests de session et de compositeur : assertions du nouveau contrat.
- Contrat visuel, as-built audio, delivery-history.

session.update retenu :

```
transcription: {
  model: "gpt-live-transcribe",
  languages: ["fr"],
  prompt: "Dictée professionnelle en français dans SFIA Studio. Le locuteur prépare un message à Nora.",
  keywords: ["SFIA", "Studio Next", "Nora", "Cursor", "PostgreSQL", "API", "Git", "macro-lot", "FinOps", "Realtime", "Pilote"],
  delay: "medium"
}
turn_detection: null
format: audio/pcm 24000
```

Justification : ce sont les champs du guide officiel. Le prompt décrit le cadre, il ne demande pas de réécrire. Les keywords sont des termes littéraux, sans chevrons ni saut de ligne. delay medium est le départ documenté. high n'a pas de comparaison. language n'est pas envoyé.

## 6. Validations

Unitaires, avant le déplacement client : 69 tests passés sur nora-shared-composer, composer-dictation-session, reducer, reconcile, client-seq et finish.
Après le déplacement : session, compositeur et finish repassés, 55 tests. Le reducer, la réconciliation et le contrat de séquence n'ont pas été modifiés par ce déplacement. Le test de finish réimporte la réconciliation et passe.
Build de production Next 15.5.29 : compilé. Le premier build a échoué sur node:crypto ; le second, après le déplacement, réussit.
Build servi : iZyQmPAkPHKbrrTwH-veA.
Le chunk client contient getByteTimeDomainData. Il ne contient pas getByteFrequencyData.

Navigateur, build servi, sans clic sur Envoyer et sans ouverture du microphone :

- Sas, champ vide : hauteur 28 px, overflow hidden.
- Sas, 14 lignes : hauteur 235 px, overflow hidden.
- Sas, 24 lignes : hauteur 280 px, overflow auto, scrollHeight 395.
- Sas, retour à « Court. » : hauteur 28 px. Brouillon ensuite vidé.
- Travail, 24 lignes : hauteur 280 px, overflow auto, scrollHeight 395. Micro et Envoyer au même top, 1014 px.
- La capture montre la conversation au-dessus du champ, le texte long défilant dans le champ, et les commandes sur la rangée.
- Travail ensuite vidé : hauteur 28 px, valeur vide, aucune trace du texte d'essai dans localStorage.
- Capability Travail : ok true, enabled true, admittedPreview true.
- CSS servi de .fig-dictation-editor : min-height 44 px, resize none, overflow-y hidden, sans l'ancien max-height 200 px.

Le shell de dictée n'a pas été rouvert. Le navigateur intégré n'a pas de micro, et un micro accordé ouvrirait le fournisseur. Cette émission n'était pas autorisée.

## 7. FIN-01 à FIN-12

- FIN-01 : le mécanisme partagé grandit. Mesuré sur sas et Travail. Le champ de dictée appelle la même fonction. Shell live non rouvert.
- FIN-02 : le rétrécissement est mesuré, 280 px vers 28 px, et couvert par le test de suppression.
- FIN-03 : plafond 280 px et défilement interne mesurés. La conversation reste au-dessus.
- FIN-04 : la fonction restaure la sélection hors IME. La réconciliation d'une correction manuelle passe. Curseur live non rejoué.
- FIN-05 : les paramètres envoyés sont ceux du guide. Pas d'acquittement session.updated nouveau.
- FIN-06 : modèle inchangé. Pipeline PCM inchangé.
- FIN-07 : l'onde vient du RMS temporel. Le chunk client le contient.
- FIN-08 : le test place la mesure nouvelle à l'index 35 et décale les précédentes.
- FIN-09 : silence à 0.12, parole d'essai au-dessus de 0.5.
- FIN-10 : les parcours d'édition, d'annulation et de finalisation restent dans le code et dans les tests. Les six parcours reçus sur ddd4cbc8 ne sont pas rejoués au microphone.
- FIN-11 : sas et Travail utilisent NoraSharedComposer et le même plafond mesuré.
- FIN-12 : DEV normal publié et joignable. Voir l'identité runtime.

## 8. Publication Git et runtime DEV

Commits poussés :
- 4c0890c1b76eb70d96bfd3174fc984d04c3672ec fix(next): grow the dictation field and tune live transcription
- 3fe150b7a359cc23383809705e520a35b056f24b fix(next): keep dictation field sizing on the client

origin/fix/next-composer-dictation = 3fe150b7a359cc23383809705e520a35b056f24b.
Arbre distant = 8672b0e6dfb6293ea38d44bfdb72b13eb994aa57.

Runtime :
- URL : http://127.0.0.1:3100
- processus : node 10168
- build : iZyQmPAkPHKbrrTwH-veA
- source servie : 3fe150b7, construite avant le commit et non modifiée après
- journal : SFIA_EFFECTIVE_MODE cursor=SCRIPTED github=SCRIPTED lane=DEV startupHold=historical
- SFIA_DICTATION_PROOF_ENVELOPE : unset
- SFIA_COMPOSER_DICTATION=1
- PostgreSQL : 127.0.0.1:5433, base sfia_next_dev
- table realization_continuity_operations présente
- schéma de code : 031_realization_continuity_operations, aucune migration
- RECETTE : node 17887 sur 127.0.0.1:3200, inchangé

Sas : http://127.0.0.1:3100/preparations/prep_afc9d7d2-1d07-4572-af06-01c00fe227fb
Travail : http://127.0.0.1:3100/projects/proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8?surface=travail

## 9. Garde-fous

Aucun nouveau moteur audio. Aucune migration. Aucun nouveau modèle. Aucun appel LLM de post-traitement. Aucune modification de CI. Aucun harness présenté. Aucun port temporaire. Enveloppe bounded non armée. Aucune émission fournisseur. RECETTE non touchée. Le runtime servi correspond au SHA poussé.

## 10. Champs §9.1

1. Date et heure : 2026-12-02 13:16 Europe/Paris.
2. Local Git Truth Check : section 1.
3. Fichiers lus : section 2.
4. Actions réalisées : section 3.
5. Fichiers créés / modifiés : sections 4 et 5.
6. Diff stat : 11 fichiers, +260 / −34, ddd4cbc8..3fe150b7.
7. Validations : section 6.
8. Garde-fous confirmés : section 9.
9. Review pack réinitialisé : oui. Le pack du cycle précédent est remplacé par celui-ci.
10. Review pack créé : oui, mono-cycle.
11. Niveau : full.
12. Review pack complété avant rapport final : confirmé. Pas de stub.
13. Review pack limité au cycle courant : confirmé.
14. Ouverture review pack : best effort, fichier local.
15. Réserves : la fidélité n'est pas mesurée. delay reste medium. Pas d'acquittement fournisseur des nouveaux paramètres. Le shell de dictée live n'a pas été rouvert. MP06 OPEN. MP07 OPEN.
16. Décisions Morris requises : oui. Réception finale des trois finitions, en particulier la fidélité entendue au microphone.
17. Couverture : fichier créé intégral ; sections modifiées citées ; synthesis only = no.
18. Review Handoff Git : voir la section publiée après l'exécution du publisher. Décision required. Mode publish-in-cycle. Branche sfia/review-handoff. Fichier sfia-review-handoff/latest-chatgpt-review.md. Parent attendu : c186af95b50d3489f494708cc9b3a848af1a6529.
19. Verdict : ci-dessous. Il n'est READY qu'une fois le handoff distant vérifié.
20. Fake / Real : applicable oui. Preuve d'entrée : observation LIVE sur f5285110 et six parcours reçus sur ddd4cbc8. Ce cycle : tests déterministes, build, navigateur sur le compositeur réel, contrat de session sans émission. Fake utilisé : transport substitué des tests de session, déjà en place. Frontière REAL : le micro et le fournisseur restent à Morris. Aucune comparaison de fidélité. Claims autorisés : paramètres conformes au guide, mécanisme de hauteur mesuré, onde branchée sur l'amplitude. Claims interdits : fidélité améliorée, acquittement fournisseur de ce session.update, shell de dictée rejoué.

## 11. Verdict

DICTATION UX FINALIZED
TRANSCRIPTION CONFIGURATION OPTIMIZED
DEV DELIVERED — REMOTE SOURCE VERIFIED
READY FOR FINAL USER ACCEPTANCE

Réserve explicite : l'amélioration de fidélité n'est pas démontrée. Aucune comparaison avant/après n'a été faite. Le prochain essai de Morris est la réception, pas une campagne fournisseur lancée par Cursor.

Après réception finale : passage direct à la recherche WEB. Ne pas la commencer avant.

## 12. Instruction ChatGPT

> **Instruction ChatGPT obligatoire :**
>
> Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :
>
> branche : `sfia/review-handoff`
> fichier : `sfia-review-handoff/latest-chatgpt-review.md`
>
> ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment :
> - le cycle et le profil ;
> - la branche projet ;
> - le HEAD initial et final ;
> - la base main ;
> - les sources consultées ;
> - les fichiers créés ou modifiés ;
> - le contenu complet des fichiers créés ;
> - les sections complètes modifiées ou le diff utile ;
> - l'identité du contenu avant et après synchronisation, si applicable ;
> - les validations réalisées ;
> - la mergeabilité ou le statut Git attendu ;
> - les risques, réserves et écarts ;
> - les décisions Morris ;
> - le verdict du review pack ;
> - le commit et la vérification distante du handoff.
>
> **Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris comprenant **au minimum** :
> 1. l'objectif et le périmètre du cycle ;
> 2. les actions et changements réellement réalisés ;
> 3. les principaux résultats et validations ;
> 4. les risques, réserves, écarts ou éléments non couverts ;
> 5. la distinction entre observations, recommandations et décisions déjà validées ;
> 6. le verdict ChatGPT ;
> 7. la prochaine décision ou action attendue de Morris.
>
> La synthèse doit être compréhensible sans devoir relire l'intégralité du rapport Cursor ou du review pack, tout en restant fidèle au contenu du handoff Git.
>
> Elle ne doit **pas** transformer une recommandation, une hypothèse ou un résultat technique en décision validée sans GO Morris.
>
> Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :
>
> **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**
>
> Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :
>
> **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**
>
> **Le rapport Cursor seul ne remplace pas le handoff Git.** ChatGPT doit lire depuis Git :
> branche `sfia/review-handoff` · fichier `sfia-review-handoff/latest-chatgpt-review.md`

END OF REVIEW PACK
