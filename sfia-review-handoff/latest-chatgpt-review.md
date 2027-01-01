# Review Pack FULL — Diagnostic restitution des bilans de réalisation

Date : 2027-01-01 17:35 CET
Cycle : 9 — QA / Validation
Typologie : RUN — diagnostic d'incident
Profil : Standard
Mandat : diagnostic lecture seule, sans correction
Méthode : SFIA v2.6
Review Pack : FULL
Review Handoff engineering : required / publish-in-cycle
ENV-01 : consulté, blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
Product Versioning : N/A — READ ONLY
Modèle du diagnostic : Grok 4.7
Effort du diagnostic : non attesté dans cette session
Modèle des tours incident Intune : `gpt-6-luna` admis et rapporté par le fournisseur ; proposition `gpt-6-luna medium` ; effort appliqué `UNVERIFIED`

## Verdict

DIAGNOSTIC COMPLETE — READY FOR CORRECTIVE SCOPE REVIEW

Aucune correction n'a été réalisée. Aucune anomalie n'est clôturée.
R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Gate Morris obligatoire avant toute implémentation.

## 1. Synthèse exécutive

Deux incidents RECETTE du 01/01/2027 produisent le même symptôme de projection, avec deux causes distinctes.

Incident 1 — Portail de suivi des demandes internes. Cause déjà établie par le diagnostic `1e7f8c38` : réalisation LIVE sans dépôt nommé, copie runtime du rapport SDK assimilée à un Review Handoff, `contentAuthorized=false` traité comme restriction globale. Le correctif source-aware `bc8f46d63` est servi en DEV et RECETTE. Après ce correctif, Morris a observé un bilan consultable. Ce diagnostic confirme que le correctif reste limité au cas local / SDK et ne couvre pas l'enrichissement d'un bilan Git.

Incident 2 — Automatisation du reporting Intune. La réalisation Git est terminée, les productions sont publiées, le premier bilan était consultable. Morris a demandé un complément. Studio a enregistré ce complément à 16:17:41 UTC. Le complément a fusionné dans `consulted` la référence D4 `subject:subj_315f3da8-5666-429c-8253-fcea27c7449b` avec couverture `CONSULTED`. `sourceRefRestricted` ne reconnaît pas le préfixe `subject:` et retourne `true`. `assessBilanRestriction` restreint alors le bilan canonique pour `DERIVED_SOURCE_RESTRICTED`. `recordedBilanRestricted` masque ensuite les réponses des deux tours de bilan. Aucune révocation Git n'est observée. Le sujet consulté appartient au même Pilote, au même projet et à la même préparation.

Le Review Handoff Intune est reçu et `INCOMPLETE` pour une cause séparée : le texte publié ne contient pas de section `Identification`. Cette incomplétude n'explique pas la restriction apparue après le complément.

## 2. Git Truth Check

| Élément | Valeur observée |
| --- | --- |
| Worktree | `/Users/morris/Projects/sfia-wt-next-bilan-restitution` |
| Branche | `fix/next-realization-bilan-restitution` |
| HEAD | `eb0b11be2d1212c5a048c36f83048ca316bcdae4` |
| Commit technique | `bc8f46d637032ee7a7b24ec9d21fc895dffa5683` |
| `origin/main` | `c3f8895804ab0df784f16fe27775430e6e675355` |
| Arbre web HEAD et commit technique | `1a7a3cc375bb8f42e303b73d13c8866f9d8436ca` |
| Working tree | propre hors `.tmp-sfia-review/` |
| Ahead vs `origin/main` | 2 commits locaux, aucun push projet |

Les références attendues sont confirmées. Aucune synchronisation destructive.

Dispositions intégrées dans `main` : le code de restitution antérieur au correctif. Dispositions présentes uniquement sur le candidat : le correctif source-aware, ses tests, le manifeste de livraison, et les mises à jour documentaires de livraison.

## 3. Identités runtime

Vérification sans redémarrage.

| Lane | Port | Processus | Worktree servi | Build | Login | Base |
| --- | --- | --- | --- | --- | --- | --- |
| DEV | 3100 | pid `26425` | `sfia-wt-next-bilan-restitution/.../web` | `8z-CukCzJBZ7HV9e9U4aM` | 200 | `sfia_next_dev` `:5433`, marqueur schéma `app_id` |
| RECETTE | 3200 | pid `28046` | `sfia-wt-recette-bc8f46d63/.../web` | `PcmWR9pdsbPeWlG9kkorO` | 200 | `sfia_next_recette_ml4` `:5434`, marqueur schéma `app_id` |

RECETTE worktree HEAD `bc8f46d637032ee7a7b24ec9d21fc895dffa5683`, arbre web `1a7a3cc375bb8f42e303b73d13c8866f9d8436ca`. Les identités correspondent au manifeste de livraison. RECETTE n'a pas été modifiée.

Consultation SQL exclusivement en `BEGIN READ ONLY`. Compteurs observés en début et en fin de diagnostic : 42 projets / 36 tentatives / 1493 messages / 16 handoffs / 15 qualifications / 737 tours / 186 acquis. L'écart avec la sauvegarde pré-correctif correspond aux objets Intune créés ensuite par l'usage RECETTE, avant ce diagnostic.

## 4. Sources lues

Méthode : routing guide, template d'exécution, engineering principles, decision engine, validation checklist.

Gouvernance Next : SEF, roadmap, ENV-01, product-versioning, naming, décisions 06/12, 12/12, 16/12 avec arbitrages 17/12, 30/12.

Architecture : dossier bilan, contrat de simplification, delivery-history, manifeste `bilan-restitution-delivery-manifest-20270101.md`.

Handoffs engineering lus intégralement depuis les commits immuables :
- diagnostic précédent `1e7f8c3832b49c70a7aae40935f650f17a7f2e7b`, blob `d90b923216aca1b4e283fed7474842d0ad974d11`
- correctif précédent `451bcccb953939fdc0806a0c1295c53d998a4621`, blob `6542af8b33453d10e28f3158c3094c8ff372c0e0`

Au début de ce diagnostic, `origin/sfia/review-handoff` pointait déjà vers `a04ca3cb1b1db0f284399ef6029c6e794dcd15ad`, commit produit « reporting Intune demo contrat V2 ». Ce fichier est le Review Handoff produit de l'incident 2. Il est distinct du Review Handoff engineering de ce cycle.

## 5. Incident 1 — reconstitution

Projet `proj_5a4a16c7-acf2-48ea-8d66-681e4ddd584c`. Tentative `efx_c604fd45-5d7f-40ba-967f-450f054d2069`. Dépôt nommé : aucun. Handoff Git : `not_received`. SDK fingerprint `d619430e…`. Ligne `rhf_5c30fea5-f394-470e-b2cf-43c9353cb2f7` toujours stockée, statut `RECEIVED`.

Chronologie UTC déjà établie, confirmée inchangée pour les objets historiques :
- 11:00:24 création du projet
- 11:14:17 démarrage LIVE
- 11:28:38 fin, durée fournisseur 857355 ms
- 11:55 premier bilan `created`
- 11:58 second tour `conflict`
- 13:28 rectification `rectified`, bilan mis à jour 13:29:57
- 14:03:35 `RECORD_DECISION` persistée

Sources `CONSULTED` actuelles du bilan Portail : contrat, `sdk-report`, `realization:…:sdk`, sections `bilan:…`. Les lectures handoff et workspace restent `DENIED`. Aucune référence `subject:` n'est enregistrée.

Après le correctif, Morris a observé le bilan consultable. La projection UI authentifiée n'a pas été rejouée dans ce diagnostic. L'état persisté du bilan Portail n'a pas changé depuis 13:29:57 UTC.

Dispositions corrigées sur le candidat servi :
- copie runtime SDK distincte d'un Review Handoff Git
- tentative consultable si le SDK est autorisé et que la raison n'est pas `ACCESS_NOT_CURRENT`
- bilan dont les sources `CONSULTED` restent autorisées, lisible même si le contenu Git n'est pas autorisé
- `ACCESS_NOT_CURRENT` toujours restrictif

Invariants maintenus : droit SDK distinct du droit Git ; workspace refusé hors droit Git ; isolation Pilote ; historique non réécrit.

Limite de couverture : le correctif n'a pas élargi le résolveur de références `sourceRefRestricted`. Toute référence `CONSULTED` inconnue reste fail-closed.

## 6. Incident 2 — reconstitution

### 6.1 Objets persistés

| Objet | Identifiant | État observé |
| --- | --- | --- |
| Projet | `proj_8cac2d24-fe04-402e-90c7-67f5dd7f9087` | créé 15:14:30 UTC, Pilote `mcleland147` |
| Contrat V1 | `tctr_140b0746-a7b2-4336-a21e-532e4effe222` | `DRAFT` |
| Contrat V2 | `tctr_238e7679-afdc-421a-9d7a-75ce19c146cd` | `DRAFT`, fingerprint `42d2b7a1…` |
| Tentative | `efx_ecc4486c-349c-4291-817a-2edfc46cbd23` | `COMPLETED`, LIVE, 15:52:38–15:56:26 UTC |
| Run | `run-3a128467-fc66-43a6-bf90-52f129f5b678` | `finished`, 211341 ms = 3 min 31 s |
| Agent | `agent-038aacc0-a88f-4e10-8b77-58099c4cdcbd` | persisté |
| Handoff | `rhf_f35296f2-4cb5-43ce-98e5-7e15f21287df` | `INCOMPLETE`, `GITHUB_REAL`, 15:56:24 UTC |
| Qualification / bilan | `rqual_8326c5bb-0522-4987-9fac-a45fe22f2f88` | créé 15:58:41, mis à jour 16:17:41 UTC |
| Conversation | `conv_c24af812-01c5-4193-b653-fa2b4aa980b6` | préparation `prep_ec59e69e-…` |
| Premier bilan | `tcmd_9c465d62-b83b-4a4b-b67f-1558d68ef0a7` | `COMPLETE`, résultat `created` |
| Complément | `tcmd_6afba23e-c413-4223-93f5-70ea7312d68f` | `COMPLETE`, résultat `complemented` |
| Point ouvert | `opn_2cc1e247-cffa-453e-a268-77bd7e19b6e2` | `OPEN`, 16:17:41 UTC |

Git du contrat : `mcleland147/sfia-workspace`, branche `demo/intune-reporting`, source `72428b165c904ad79b92c4ea11633a4c32b46352`, production `53401594badb3c683a37c0804a15c81e133d3bec`. Le commit de production est le tip observé de `origin/demo/intune-reporting`.

Aucun `project_git_links` n'existe pour ce projet. Le dépôt `mcleland147/sfia-workspace` est `ACTIVE` pour le Pilote, autorisation `CONNECTED`, App `6462862`. Le rattachement projet n'est pas le droit de lecture Git. Les consultations Git du premier bilan ont réussi.

### 6.2 Chronologie

Heures UTC, conversion CET = UTC+1.

| Instant | Fait | Nature |
| --- | --- | --- |
| 15:14:30 | Projet créé | persistance |
| 15:47:57 | Contrat V2 persisté | persistance |
| 15:52:38 | Tentative LIVE démarrée | production |
| 15:55:52 | commit de production `53401594` | production Git |
| 15:56:13 | fin fournisseur observée vers 16:56:13 CET | production |
| 15:56:24 | Handoff collecté, statut `INCOMPLETE` | persistance |
| 15:56:26 | Tentative `COMPLETED` | persistance |
| 15:58:01–15:58:41 | Premier bilan Nora, 6 consultations | production + persistance |
| 16:16:33–16:17:47 | Complément Nora, 7 consultations | production + mise à jour |
| 16:17:41 | Complément enregistré, point ouvert créé | persistance |
| 17:18 CET | Capture conversation : réponse retirée | projection |
| 17:23 CET | Capture Résultats & preuves : bilan non restituable | projection |

Les messages assistant des deux tours sont persistés, non vides, et ne contiennent pas le texte de retrait. MD5 premier message `9ba11887…`, 2892 caractères. MD5 complément `e242f61d…`, 1974 caractères. Le masquage est une projection de lecture.

Le complément a bien été enregistré : `realizationBilan.result=complemented`, un élément dans `complements`, titre « Complément — contrôle indépendant rapporté et réception avec réserves », 1936 caractères. `history_json` reste `[]` : le complément n'est pas une rectification historisée. Le premier texte d'analyse demeure dans le bilan canonique ; le complément s'y ajoute. Après 16:17:41, le bilan canonique courant est le bilan complémenté. Le premier bilan n'existe plus comme lecture canonique séparée.

### 6.3 Sources réellement consultées

Premier tour, couverture `CONSULTED` :
- `technical-contract:tctr_238e7679-…`
- `handoff-report:rhf_f35296f2-…` fingerprint `f69daf7f…`
- `sdk-report:efx_ecc4486c-…` fingerprint `fd5f6c1a…`
- `git-file:…/preuves/PREUVES_CA.md@53401594…`
- `git-file:…/output/journal_traitement.txt@53401594…`
- `git-file:…/README.md@53401594…`
- `git-commit:mcleland147/sfia-workspace:53401594…`

Complément, sources `CONSULTED` ajoutées :
- `bilan:efx_…:recommendation`
- `bilan:efx_…:analysis`
- `bilan:efx_…:gaps`
- `realization:efx_…:handoff`
- `subject:subj_315f3da8-5666-429c-8253-fcea27c7449b`

Le journal d'activité confirme `read_subject_knowledge` / `nora.source.d4` à la séquence 26 du complément, couverture `CONSULTED`. Le sujet est `ACTIVE`, même préparation, même projet, même Pilote.

`appendConsulted` conserve les sources du premier bilan et ajoute celles du complément. L'ancienne dépendance Git n'est pas réintroduite à tort : elle était déjà consultée. La nouvelle dépendance D4 est ajoutée, puis traitée comme restreinte.

### 6.4 Droits effectifs

Aucune modification de droits n'est observée après la réalisation. Autorisation Git `CONNECTED` depuis 11:28:41 UTC. Dépôt `ACTIVE`. Token d'autorisation encore non expiré à l'heure du diagnostic (`token_expires_at` 19:28:41 UTC). L'appartenance live du dépôt à l'installation GitHub n'a pas été rejouée via Studio, afin d'éviter tout rafraîchissement de jeton ou marquage `REMOVED`.

Les lectures Git et handoff du premier bilan ont réussi. Le SDK reste présent. Le sujet D4 appartient au dossier courant. Aucun fait persisté n'établit une révocation.

## 7. Cause racine de l'incident 2

**Confirmée.**

Chaîne :

1. Le complément consulte le sujet D4. Le lecteur enregistre `subject:subj_…` (`d4-read-tools.ts` L1478–1481).
2. L'écriture `complement` fusionne cette référence dans `bilan.consulted` (`realization-bilan.ts` L1356–1366, `appendConsulted` L596–612).
3. À la lecture, `assessBilanRestriction` évalue d'abord `derivedSourcesRestricted` (L407–410).
4. `consultedSourcesRestricted` retient les couvertures `CONSULTED` et `PARTIAL` (L1093–1095).
5. `sourceRefRestricted` reconnaît `d8:`, `sdk-report:`, `handoff-report:`, `studio-qualification:`, `realization-inventory:`, `realization:` / `bilan:`, `git-*`, `document:`, décisions, trajectoires, `workspace-file:`, contrats. Le préfixe `subject:` n'a aucun traitement. La fonction se termine par `return true` (L1075).
6. Une seule source `CONSULTED` restreinte suffit. Le bilan devient `restricted` avec `DERIVED_SOURCE_RESTRICTED`, même si `contentAuthorized` est vrai (L407–411).
7. `readRealizationBilan` masque alors le texte (`CanonicalBilanReading.tsx` L406–410).
8. `recordedBilanRestricted` voit `realizationBilan.attemptId` sur les deux tours et `withheldAssistantMessageIds` masque les deux réponses (`derived-consultation.ts` L226–238, L314–315 ; `service.ts` L573–592).

Le message UI « l'accès courant ne permet plus la lecture » est donc produit alors que la source D4 reste dans le dossier autorisé du Pilote. Le contrôle assimile une référence de provenance non résolue à une restriction de consultation.

Les références `bilan:…` et `realization:…` du même attempt ne provoquent pas cette restriction : `consultedAttemptId` les rattache à la tentative cible, et `linkedAttemptRestricted` retourne `false` pour cette tentative (L989–997, L1044–1046).

Cette cause est distincte de l'incident 1. L'incident 1 portait sur `contentAuthorized=false` / `ORIGIN_UNDETERMINED`. L'incident 2 porte sur une provenance `CONSULTED` non reconnue après enrichissement, dans un scénario Git autorisé.

## 8. Review Handoff et restitutions Intune

Origine : collecte Git C4, `sourceKind=GITHUB_REAL`, limites `C4_GIT_HANDOFF` et `NOT_A_D8_QUALIFICATION`. Chemin `sfia-review-handoff/latest-chatgpt-review.md`, commit handoff `a04ca3cb1b1db0f284399ef6029c6e794dcd15ad`. Le texte stocké a le même MD5 `9c58be3c…` et le même SHA-256 `f69daf7f…` que ce blob Git. Longueur 1309 / 1350 selon le décompte octets Git.

Complétude : `tripleRestitution.handoff.availability=format_incomplete`, raison `HANDOFF_IDENTITY_ABSENT`. `readHandoffIdentity` exige une section `## Identification` (`restitution-format.ts` L796–798). Le handoff produit commence par `# Review Handoff — Reporting Intune` et n'a pas cette section. `assessHandoffIdentity` retourne alors `absent` / `HANDOFF_IDENTITY_ABSENT` (`triple-restitution.ts` L59–60). La collecte marque `INCOMPLETE` dès que l'évaluation n'est pas `coherent` (L502–518).

Manifeste : `manifestAvailability=not_received`. La ligne stockée contient `{"entries":[]}`. Ce manifeste vide est la valeur par défaut lorsque la collecte Git n'a pas de manifeste validé (`triple-restitution.ts` L1064).

Conséquence sur la consultation : le premier bilan a lu le handoff (`CONSULTED`) et est resté consultable. L'incomplétude est une limite de qualification. Elle n'a pas, à elle seule, restreint le premier bilan.

Libellé « Réalisation terminée avec retour partiel » : `AVAILABLE` inclut `format_incomplete` (`realization-followup.ts` L101, L131). Le résumé peut donc afficher les trois restitutions comme reçues. `expectedComplete` devient faux si `productionGap` est vrai (L199–209). Les `productionRefs` persistées comprennent le dossier `projects/demo-intune-reporting/` en `inaccessible` et `output/reporting_intune.xlsx` en `received` / `CONTENT_PRESENT_NOT_CONSULTABLE`. `received` n'appartient pas à l'ensemble `{accessible, publication_observed}` utilisé par `productionGap`. Le titre partiel peut donc coexister avec trois restitutions dites reçues. Disponibilité, complétude, conformité et qualification restent distinctes. Les critères existants n'ont pas été modifiés.

Le SDK est `format_incomplete`, raison `SDK_REPORT_NOT_JSON`, fingerprint `fd5f6c1a…`, 3143 caractères. Il a été consulté.

Publication associée : le Review Handoff produit a été poussé sur `sfia/review-handoff`, branche du contrat engineering SFIA v2.6. Ce fait de publication est distinct de la restriction du bilan. Il explique aussi pourquoi le fichier canonique engineering a été remplacé avant ce diagnostic.

## 9. Chaîne de restitution et consommateurs

Source consultée → journal / `consulted` → bilan ou réponse → droits actuels → projection → affichage.

| Consommateur | Décision actuelle | Effet incident 2 |
| --- | --- | --- |
| `resolveStudioRestitutionAccess` | droit Git / SDK / handoff | non rejoué via Studio ; lectures Git du premier bilan réussies |
| `derivedRestitutionConsultable` | contenu autorisé, ou SDK hors `ACCESS_NOT_CURRENT` | ne bloque pas à lui seul un scénario Git autorisé |
| `sourceRefRestricted` | fail-closed sur référence inconnue | `subject:` ⇒ restreint |
| `assessBilanRestriction` | dérivés d'abord, puis droit contenu | `DERIVED_SOURCE_RESTRICTED` |
| `readRealizationBilan` | masque si restreint | bilan canonique non restituable |
| `withheldAssistantMessageIds` | tentative non consultable ou bilan enregistré restreint | deux réponses masquées |
| `realization-analysis.ts` L767–768 | visible si SDK ou contenu, hors révocation Git | logique plus permissive, surface distincte |
| `realization-continuity-context.ts` L180–185 | `factualOpen = sdk \|\| content` | logique plus permissive |
| `read_realization_handoff_report` | refuse `ACCESS_NOT_CURRENT` et `ORIGIN_UNDETERMINED` | premier bilan a pu lire le handoff Intune |
| `read_attempt_workspace_file` | refuse aussi `SDK_ONLY` | hors incident 2 |
| suivi de réalisation | disponibilité vs `productionGap` | « retour partiel » possible |

Les consommateurs ne portent pas une seule décision. Conversation et bilan canonique suivent la provenance enregistrée. Continuité et analyse suivent surtout `sdkAuthorized` / `contentAuthorized`. Une référence D4 inconnue peut donc masquer conversation et bilan tout en laissant d'autres surfaces ouvertes. Cette divergence est un écart d'architecture, pas un contournement à généraliser.

Cache : `assessBilanRestriction` mémorise par `stateFingerprint`. Le complément change cette empreinte. Le cache n'explique pas la restriction ; il évite seulement de recalculer la même décision dans une requête.

## 10. Autorité et sécurité

Invariants vérifiés sur le code et les données :

- Une révocation réelle `ACCESS_NOT_CURRENT` reste restrictive pour les dérivés conversationnels et pour un bilan qui a consulté le Git révoqué. Les tests S5/S6 du correctif précédent le couvrent.
- Une absence de preuve n'est plus, après le correctif candidat, assimilée automatiquement à une révocation globale. L'incident 1 le concernait.
- Le droit SDK ne confère pas un droit Git. Les lectures workspace restent refusées hors droit Git courant.
- L'incomplétude du handoff Intune n'a pas invalidé à elle seule le premier bilan.
- Aucune donnée de bilan, SDK ou handoff n'est recopiée dans ce pack.
- Isolation Pilote : le sujet consulté appartient au même Pilote. Les tests S8 restent la couverture d'isolation du correctif précédent.
- Le rattachement projet n'est pas devenu une permission Git. L'absence de `project_git_links` n'a pas empêché les lectures Git du premier bilan.

Le correctif recommandé ne doit pas élargir les habilitations. Il doit résoudre les références D4 déjà autorisées par leur lecteur propriétaire, et conserver le fail-closed pour une source réellement non autorisée ou inconnue après résolution.

## 11. Matrice de couverture

Les preuves déterministes ci-dessous sont des lectures de tests existants. Elles ne valent pas qualification LIVE/REAL. Aucun nouveau test n'a été créé. Les tests n'ont pas été réexécutés dans ce diagnostic.

| # | Cas | Attendu | Implémenté | Couverture | Preuve observée | Écart |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Local sans Git, SDK disponible | Bilan lisible, handoff Git constaté manquant | Correctif candidat source-aware | S1/S2/S9 PG | Incident 1 persisté ; observation Morris après correctif | UI actuelle non rejouée ici |
| 2 | Git et handoff complet | Bilan lisible si droits courants | Chemin nominal `AUTHORIZED` | S3 PG | Non rejoué LIVE dans ce cycle | Couverture LIVE handoff complet NON OBSERVÉE ici |
| 3 | Git et handoff incomplet | Incomplétude = limite ; sources autorisées restent lisibles | Premier bilan Intune lisible ; handoff `INCOMPLETE` | Pas de test dédié incomplet + consultation | Incident 2 avant complément | Critère d'identité absent côté produit |
| 4 | Git et SDK autorisés | Les deux sources consultables selon leurs droits | Lectures Intune réussies au premier bilan | S3 partiel | Activité 15:58 UTC | — |
| 5 | Source réellement révoquée | Dérivés dépendants retenus | `ACCESS_NOT_CURRENT` | S5/S6 PG | Non observé sur Intune | — |
| 6 | Source absente ou non collectée | Limite, pas révocation globale | Correctif candidat | S1/S4 | Incident 1 | — |
| 7 | Source non consultée | `DISCOVERED` / `DENIED` ne doivent pas restreindre | Filtre `CONSULTED`/`PARTIAL` | S4 | Portail : handoff `DENIED` | — |
| 8 | Enrichissement d'un bilan | Complément enregistré et encore restituable si sources autorisées | Complément enregistré puis restreint | Aucun test `subject:` | Incident 2 | Cause confirmée |
| 9 | Continuité Nora | Acquis et continuité selon droits actuels | Continuité plus permissive que le bilan | Pas de test D4 + bilan | Point ouvert créé ; lecture continuité NON OBSERVÉE | Divergence de consommateurs |
| 10 | Conversation / bilan / Résultats | Même droit, messages distincts selon surface | Conversation et bilan masqués ensemble après complément | S10 conversation du correctif local | Captures Morris 17:18 et 17:23 | Surfaces continuité/analyse non alignées |
| 11 | Isolation Pilotes | Refus autre Pilote / autre projet | Contrôles existants | S8 | Non rejoué LIVE | — |

## 12. Causes, responsabilités, blast radius

| Incident | Cause | Statut |
| --- | --- | --- |
| 1 Portail | Restriction globale sur `contentAuthorized=false` / copie runtime SDK | Confirmée par le diagnostic précédent ; correctif candidat livré, réception Morris avec réserves techniques déclarée par Morris |
| 2 Intune | Référence D4 `subject:` `CONSULTED` non résolue, fail-closed, après complément | Confirmée |

Causes distinctes. Point commun : la projection traite une limite de résolution ou d'origine comme une impossibilité actuelle de restituer.

Responsabilités :
- `d4-read-tools.ts` produit une référence légitime `subject:`
- `realization-bilan.ts` persiste cette provenance puis la déclare restreinte faute de résolveur
- `derived-consultation.ts` propage la restriction du bilan canonique aux réponses
- `triple-restitution.ts` / `restitution-format.ts` qualifient le handoff `INCOMPLETE` pour identité absente
- `realization-followup.ts` peut afficher « retour partiel » alors que les trois pièces sont dites reçues

Blast radius :
- tout bilan ou complément qui enregistre `subject:` en `CONSULTED` ou `PARTIAL`
- réponses des tours portant `realizationBilan.attemptId`
- probablement d'autres références D4 non listées dans `sourceRefRestricted`, par exemple acquis ou points ouverts, si elles sont journalisées sous un préfixe inconnu — hypothèse non observée sur cet incident
- pas d'élargissement de droit Git
- risque inverse d'un correctif trop large : rendre lisible une source D4 d'un autre Pilote ou une référence forgée

Hypothèses non établies :
- appartenance live actuelle du dépôt à l'installation GitHub, non rejouée via le jeton Studio
- projection UI actuelle de l'incident 1, non rejouée
- comportement live des surfaces continuité / analyse après le complément Intune
- effort effectivement appliqué par le fournisseur

## 13. Recommandation corrective

Un seul lot, sans nouveau moteur, store, compensation ni couche de projection.

1. Faire converger `sourceRefRestricted` avec les références déjà produites par les lecteurs existants, en commençant par `subject:` via le propriétaire D4 et le contrôle Pilote / préparation / projet.
2. Conserver le fail-closed pour une référence réellement non autorisée, introuvable, ou appartenant à un autre Pilote.
3. Ne pas traiter une référence de provenance non encore résolue comme une révocation d'accès lorsque le lecteur propriétaire peut encore autoriser la source.
4. Aligner conversation, bilan canonique et, si Morris le retient, continuité / analyse sur la même décision de consultation dérivée.
5. Laisser l'incomplétude du Review Handoff comme limite de qualification. Ne pas modifier les critères d'identité dans ce lot, sauf mandat distinct.
6. Traiter séparément, si Morris le retient, le libellé « retour partiel » et la publication du handoff produit sur `sfia/review-handoff`.

Hors lot automatique : statut contrat `DRAFT`, absence de lien Git projet, manifeste vide, classeur Excel `CONTENT_PRESENT_NOT_CONSULTABLE`.

Stratégie de non-régression :
- conserver S1–S9 du correctif précédent
- ajouter la restitution d'un bilan Git après complément ayant consulté un sujet D4 autorisé
- vérifier qu'un sujet d'un autre Pilote reste restreint
- vérifier qu'une révocation Git réelle reste restrictive même si le sujet D4 reste lisible
- vérifier qu'un handoff `INCOMPLETE` consulté ne masque pas à lui seul le bilan
- rejouer en RECETTE, sans nouvelle réalisation Cursor : lecture du bilan Intune complémenté, conversation, Résultats & preuves

Critères d'acceptation Morris :
- le complément Intune déjà enregistré redevient consultable sans réécriture des données
- les deux réponses de bilan redeviennent lisibles si leurs sources restent autorisées
- le handoff Intune reste présenté `INCOMPLETE` tant que l'identité manque
- une révocation Git réelle continue de masquer les dérivés Git
- aucun droit Git nouveau n'est accordé
- l'isolation Pilote est conservée

Parcours de recette ciblés :
- Portail local : bilan toujours consultable après le premier correctif
- Intune : conversation, bilan canonique, Résultats & preuves, après le complément déjà persisté
- contrôle négatif : autre Pilote, et révocation Git sur fixture isolée hors RECETTE réelle

## 14. Réserves

- Diagnostic lecture seule. `resolveStudioRestitutionAccess` n'a pas été réexécuté dans le runtime RECETTE.
- Consultation UI authentifiée réservée à Morris ; les captures 17:18 et 17:23 sont les observations Pilote.
- Contenus privés des bilans, du SDK et du handoff non recopiés.
- Tests existants non réexécutés.
- Roadmap candidate conserve le checkpoint documentaire du 30/12 ; `delivery-history` du candidat porte la livraison du correctif. `main` n'a pas ces dispositions.
- Collision du fichier canonique `sfia/review-handoff` avec le handoff produit Intune, antérieure à ce diagnostic.

## 15. Git final projet

Branche, HEAD et working tree inchangés hors `.tmp-sfia-review/`. Aucun fichier projet créé ou modifié. Aucun push projet.

## Instruction ChatGPT obligatoire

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
> **Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris.
>
> La prochaine action appartient à Morris après revue du diagnostic par ChatGPT.
