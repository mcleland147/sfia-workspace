# Review Pack FULL — N05 N06 consolidated rationalization

Cycle 9 — QA / validation. Profil Standard. Typologie RUN / Support.
Date : 2026-12-12 05:40 CET.
Guidance cognitive. Aucune décision Morris n'est prise par ce pack.

Verdict :

**N05 N06 INVESTIGATION PARTIALLY ESTABLISHED — REMEDIATION PROPOSAL WITH RESERVES**

La cause du résultat inaccessible est établie. La cause exacte du passage « À confirmer » pendant ce run ne l'est pas. La proposition n'est pas appliquée.

## 1. Git Truth

| Élément | Valeur |
|---|---|
| Dépôt | mcleland147/sfia-workspace |
| Branche | fix/next-governed-realization |
| HEAD initial | 043e50c933d8b80108d5b9d00b629ad45cb1692d |
| HEAD final | 6811609713f53c07c9765498712537a85629c4e0 |
| Alignement | fast-forward des commits 190f4307 et 68116097, suivi et registre seulement |
| Arbre web | 9aa6b6889f92334d3fc364e810a8f3e067287236, inchangé |
| Base origin/main | c2fd6f0551ae396d07a6e1d108a7b906b1702a43 |
| Avance sur main | 20 commits |
| Candidat RECETTE | 90644d31fba74abcc68dc61e348a5ca6e3edf7b0, même arbre web |
| Handoff d'entrée | 65e258a66e1f606b73be3e7822fb26ffb29df230 |
| Index | vide |
| Non suivi | .tmp-sfia-review/ |

Aucun commit projet, aucun push projet, aucun reset.

## 2. Runtime

RECETTE : PID 86429, port 3200, cwd du worktree supervision-20261211, BUILD_ID `1diAzmpupgj5IV6S0gPce`, SHA `90644d31`. DEV : PID 64071, port 3100. Lecture SQL READ ONLY. Aucune route d'effet.

## 3. Tentative V2

| Élément | Valeur |
|---|---|
| Tentative | efx_e16e46eb-4e3c-4914-8729-05893ab85621 |
| Statut | COMPLETED |
| Créée | 2026-12-11 22:23:46.112Z |
| Mise à jour | 2026-12-11 22:24:43.833Z |
| Contrat | tctr_2ba82a8f version 2 |
| Empreinte du plan | e0b3d17c6e3612d0…, celle de la V2 |
| Décision | dec_dbc3caef-4722-4ef8-a7e6-7dd75789a52c, CURSOR_EXECUTION_MANDATE, APPLICABLE, 22:23:47Z |
| Agent | agent-e852c176-c87e-4720-bef5-855a6b52949e |
| Run | run-0fd2ad9e-8e37-4606-9d16-2444392a1d33 |
| Modèle | composer-2.5 |
| Durée fournisseur | 50467 ms |
| Envoi | 22:23:47.877Z |
| Prise en charge | 22:23:52.117Z |
| Fin observée | 22:24:43.202Z |
| Texte transmis | 18937 caractères, empreinte préfixe 5e8092e775b7af53 |
| Mandat du plan | gitEffect read, publicationOps absent, exclusions create_branch, commit, push |

Les heures d'interface 23:23–23:24 à Paris correspondent à ces instants UTC. Ce n'est pas la tentative S2 `efx_9ef1f9c5`.

Activités outil persistées avec des heures distinctes à partir de 22:23:59.235Z, puis 22:24:01, 22:24:06, 22:24:08, 22:24:13, 22:24:15, 22:24:16. Sept lignes partagent 22:24:40.135Z. La fin est à 22:24:43.202Z. Dernière trace : réception 22:24:16.101Z, publication 22:24:16.144Z, getRun 6 ms, conversation 39 ms. La progressivité avant la fin est persistée. Le lot de 22:24:40 est un rattrapage proche de la fin, pas le seul lot.

## 4. Rapport original

Le rapport est présent. `parseStatus=not_json`, erreur `SDK_REPORT_NOT_JSON`, `reportStatus=RECEIVED`, 20358 caractères, empreinte préfixe `1530c00cf95c1324`, reçu à 22:24:43.202Z. Le texte commence par un titre Markdown d'analyse, puis les sections Synthèse, Vérification de la révision, Architecture, Cartographie règles/tests, Cohérence, Cas limites, Recommandations, Commandes, Questions métier. Il se termine par des chapitres « Rapport SDK » et « Review Handoff » encore en Markdown, pas en JSON. Trente-quatre titres. Ce n'est pas un objet JSON. Le contenu d'analyse demandé est dans ce texte. Il n'est pas recopié ici.

Collecte : pipeline COMPLETE entre 22:24:43.242Z et 22:24:43.830Z. SDK `format_incomplete` / `SDK_REPORT_NOT_JSON`. Review Handoff `not_received`. Productions `not_observed`. Aucun dépôt n'est porté par ces deux états. Le plan, lui, nomme `mcleland147/chantiers360`.

## 5. Pourquoi le Pilote ne voit pas le résultat

Deux mécanismes se superposent.

Le parseur exige un rapport JSON. Le texte reçu est du Markdown. `triple-restitution` pose `format_incomplete` et ne démarre pas la collecte Git, parce qu'il n'a pas de candidat interprété avec dépôt et SHA. Les états initiaux restent « non reçu » et « non observé ». La vue terminale exige trois disponibilités. Une seule est comptée. Le libellé devient « Réalisation terminée avec retour partiel ».

La vue qui retire STOP est celle-ci.

```259:275:projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
  if (
    input.observationState === "unavailable" ||
    input.observationState === "suspended" ||
    input.status === "AMBIGUOUS" ||
    input.terminalStatus === "unknown"
  ) {
    return view({
      kind: "confirm",
      badge: "À confirmer",
      action: "reconcile",
```

Le bouton n'est rendu que lorsque `view.action === "stop"`.

Ensuite, la consultation retire le texte. `presentLiveForConsultation` annule `originalText` lorsque aucun dépôt de restitution n'est rattaché à une source du projet, y compris quand le rapport lui-même est déjà stocké.

```2821:2834:projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
  const declared = visibleTriple.handoff.repository ?? visibleTriple.productions.repository ?? null;
  const source = sources.find((item) => item.fullName === repository);
  if (!source) {
    return {
      ...base,
      reportMarkdown: null,
      sdkOriginalReport: base.sdkOriginalReport
        ? { ...base.sdkOriginalReport, originalText: null }
        : base.sdkOriginalReport,
```

Ici les deux dépôts du triple sont vides. L'accès est marqué `not_collected`. Le rapport d'analyse, qui n'est pas un fichier Git, est donc effacé de la réponse API. Le cockpit n'a plus que l'étiquette « format incomplet ».

Le texte reste dans la ligne de tentative. Une consultation qui ne le retire plus le rendrait lisible sans nouvel appel Cursor et sans modifier le contrat, la décision ou l'empreinte.

## 6. T1 — Contrat

Le titre V1 a été envoyé par Nora : « Évaluer plusieurs approbateurs potentiels pour une même étape dans Procura », opération `same_intervention`, continuité `new`, intervention `riv_f592bd8e`. Ce n'est pas une reprise de la ligne du contrat de réalisation. Studio a persisté le titre reçu. Il ne vérifie pas l'unicité dans l'intervention. La V2, continuité `revise`, porte le titre d'analyse envoyé par Nora. Le renommage fonctionne. La règle Morris se place à la persistance d'un nouveau contrat : refuser un titre déjà porté par une autre clé de la même intervention, sans suffixe et sans réécrire les versions déjà enregistrées.

Le mandat V2 est celui déjà établi. Nora a omis `publicationOps` et a exclu les trois opérations d'écriture. Studio a conservé cette forme. La phrase « non établies » décrit l'absence de liste positive. Elle n'accorde pas d'écriture. Le correctif de lisibilité est d'afficher les exclusions comme le fait structuré suffisant, et de demander à l'outil, pour les prochains contrats, une liste vide explicite quand rien n'est prévu. Ne pas réécrire la V2.

Le tour V2 `tcmd_198deb6f` est COMPLETE, `recorded=true`, et `turnProjection.restitutionPending=true`. Le contrat est enregistré. La continuation cognitive après les faits n'a pas été jugée utilisable, et la réponse initiale de Nora a été conservée. Le motif précis de cette continuation (réponse vide, qualification indisponible, usage ou exception) n'est pas dans la ligne. La bannière actuelle dit seulement de reprendre l'échange. La cible est d'y nommer la version enregistrée et son titre, sans second appel de modèle.

## 7. T2 — Supervision et STOP

CA05 est corroboré par les heures ci-dessus. Le chantier de streaming ne se rouvre pas.

La vue « À confirmer » est choisie dès que `observationState` vaut `unavailable` ou `suspended`, ou que le statut est ambigu. Son action n'est pas STOP. Le bouton « Demander STOP » n'est rendu que si l'action de la vue est `stop`, c'est-à-dire seulement pour « En cours » ou « Bloquée ». Une lecture marquée indisponible remplace donc tout l'état établi et retire l'arrêt.

`noteObservationUnavailable` pose cet état, y compris après huit secondes de lecture lente. Une lecture suivante réussie le remet à `current`. La ligne finale de ce run est `current`, sans motif de suspension et sans observation de trou. Les lectures finales durent 6 ms et 39 ms. Le passage observé par Morris est compatible avec ce chemin, et il n'est pas conservé dans l'état final. Les trous d'observation ne sont pas des faits déterminants : le plafond de quarante lignes peut les avoir écartés. La cause de ce passage précis reste non observée. Le mécanisme qui retire STOP l'est.

Cible : si le run est identifié et non terminal, garder « En cours » et ajouter une ligne de fraîcheur quand la lecture est lente. Laisser STOP disponible. Réserver « À confirmer » à un état vraiment non établi, pas à une lecture lente. Ne pas promettre que l'arrêt est confirmé. CA07 n'a pas été exercé : la fin naturelle est arrivée avant la demande.

A23 retire l'accompagnement Nora pendant le run du périmètre de réception. Le constat historique reste : la réponse parlait de la réalisation précédente. Aucun chantier cognitif temps réel.

## 8. T3 — Restitutions

S2 avait une publication et un rapport exploitable pour la collecte. Les trois pièces ont été reçues. V2 est une consultation. Le rapport reçu est le résultat. Les obligations communes v1, injectées par Studio dans chaque contrat, demandent encore un rapport au schéma, un Review Handoff et des productions Git. Le texte de productions dit de ne pas inventer de commit si la mission ne modifie pas le dépôt, mais le parseur et la vue terminale traitent quand même l'absence de handoff et de production comme un manque.

Cible, sans second collecteur :

Nora continue de décrire le résultat utile. Cursor le produit. Studio conserve l'original et le montre dès qu'il est sûr, que le JSON soit valide ou non. Le JSON sert à l'interprétation, pas à l'accès. Les trois rubriques restent. Pour cette mission, Review Handoff et Productions Git sont « Non prévu », parce que les trois opérations d'écriture sont exclues et qu'aucun handoff de dépôt n'était une pièce attendue. « Non reçu » reste réservé à une pièce attendue absente. Une publication observée malgré l'exclusion resterait visible. Le retour partiel ne se déclenche plus pour une pièce non prévue.

La récupération de cette tentative est une correction de consultation : ne plus effacer `originalText` quand le dépôt Git n'est pas collecté. Aucune réécriture du rapport, du contrat ou de la décision. Aucun nouvel envoi.

Les contrats déjà enregistrés gardent leurs obligations gelées. Le changement d'injection des obligations communes ne vaut que pour les contrats futurs, et il change leur empreinte. C'est un arbitrage Morris, pas une migration.

## 9. Lot intégré

Un seul lot.

1. Consultation : montrer le rapport original déjà stocké. Libellés « Non prévu » et « Non reçu » distincts. Le retour partiel ignore les pièces non prévues.
2. Vue de suivi : une lecture lente ne retire pas STOP et ne remplace pas « En cours ».
3. Contrats futurs : unicité du titre dans l'intervention à la création ; affichage des exclusions quand la liste positive est absente ; outil qui demande une liste vide explicite. Pas de réécriture historique.
4. Bannière : nommer la version enregistrée quand la continuation Nora a échoué.
5. Oracles des cinq tests R24 réécrits, sans rétablir READY ni la fraîcheur globale.

Fichiers principaux : `cursor-attempt-service.ts` pour la consultation, `realization-followup.ts` pour l'état et STOP, `triple-restitution.ts` et `restitution-format.ts` pour ne plus exiger le JSON avant l'accès, `restitution-obligations.ts` seulement pour les futurs contrats, `contract-preparation-decision` ou la persistance pour le titre, `NoraConversation.tsx` pour la bannière, et les tests correspondants.

Hors lot : streaming, second superviseur, second collecteur, N07, réécriture de la V2.

Preuves : tests unitaires de la vue et de la consultation, un test PostgreSQL qui relit le rapport Markdown stocké sans dépôt Git, navigateur sur la tentative existante après livraison. CA07 reste un essai LIVE séparé. CA05 n'a pas besoin d'un nouveau run pour être consolidé. A23 retire S6 LIVE du gate.

## 10. Matrice CA

| Critère | État | Sortie |
|---|---|---|
| CA01 | Favorable, titre V1 dupliqué par Nora | Unicité à la création, sans réécriture |
| CA02 | S2 favorable, V2 sans écriture accordée | Afficher les exclusions, liste vide pour les prochains |
| CA03 | Décision, empreinte et transmission locale de V2 présentes | La réception intégrale fournisseur n'est pas attestée |
| CA04 | Fin V2 observée, distincte de la qualité du retour | |
| CA05 | Activités horodatées avant la fin | Favorable avec la réserve du lot de 22:24:40 |
| CA06 | Partiel | L'état et la fraîcheur sont encore confondus dans la vue |
| CA07 | Non exercé | GO d'interruption séparé |
| CA08–CA10 | Couverture déterministe partielle | Reprendre les harness, pas une nouvelle campagne |
| CA11 | S2 favorable, V2 illisible pour le Pilote malgré le texte stocké | Correction de consultation |
| CA12 | Cockpit apprécié, exigence cognitive retirée par A23 | Pas de S6 bloquant |

## 11. Fake / Real

Applicable. Aucun appel fournisseur dans ce cycle. Entrée REAL : S2 et la tentative V2 lues en base. Preuve REAL suivante : après correction, ouvrir la tentative existante en RECETTE, puis un STOP sous GO séparé. DETERMINISTIC PROVEN n'est pas READY FOR REAL.

## 12. Verdict

N05 N06 INVESTIGATION PARTIALLY ESTABLISHED — REMEDIATION PROPOSAL WITH RESERVES

Réserves : motif exact de la continuation Nora non stocké ; passage « À confirmer » de ce run non conservé dans l'état final ; R35 inchangé. Le résultat d'analyse est en base et la consultation le retire. C'est la correction à faire en premier.
