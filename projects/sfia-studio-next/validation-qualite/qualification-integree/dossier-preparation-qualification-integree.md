# SFIA Studio Next — Dossier de préparation à la qualification intégrée

| Champ | Valeur |
|---|---|
| Date | 2 décembre 2026 |
| Version documentaire | v0.3 — checkpoint factuel de reprise, non normatif |
| Statut | DOCUMENTED / CANDIDATE — STRATEGY TO ARBITRATE / NO QUALIFICATION GO |
| Périmètre | ML1–ML5, ML4B/C/D, sortie R5 et préparation R6 ; Studio Next exclusivement |
| Autorités | Morris décide ; ChatGPT analyse et prépare ; Cursor exécute les contrats autorisés |
| Mandat | GO Morris du 02/12 : publier ce dossier de préparation et consolider les deux documents ML5 existants ; aucune décision de stratégie ni modification produit |
| Branche documentaire / base | docs/next-openai-studio-convergence-20261126 / 7cd807f7bf6b9d2ba96614137a895965567f9301 |
| Main observé | 997897fd7cf914771e7d08e8030dc7123fab7d25 |
| Produit ML5 observé | d265611b19508401df2f53b9808bb6dc04ba4c82 |
| Handoff courant observé | b99d942cea8b39341a68b115fd3e3f375f88fbbc |
| Environnement local | NON OBSERVÉ ; aucun test, navigateur ou runtime exécuté dans ce mandat documentaire |
| Versioning | 0.0.0-dev / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

## Checkpoint 02/12/2026

Le dossier v0.2 (`5585a70a`) place la dictée puis la recherche WEB comme prérequis, sans stratégie intégrée. Ce checkpoint n'importe pas le reste de la branche documentaire.

La dictée est reçue le 02/12 sur `3fe150b7`, avec des réserves de confort et de fidélité non bloquantes. La recherche WEB publique est diagnostiquée sur le même candidat : le catalogue ne suffit pas pour un sujet nouveau, et le message dédié en français est rattaché à la décision humaine déjà prévue.

Une émission bornée a ensuite eu lieu sur le projet fictif. Une recherche et deux pages nodejs.org ont été observées. La campagne s'est suspendue sur la réservation de tokens de sortie avant la réponse sourcée. Le hors catalogue n'a pas été exécuté. Le DEV est revenu à WEB OFF. G-WEB-MIXED reste fermé. La réception globale ML5 n'est pas prononcée.

Une seconde campagne, avec 120 000 tokens de sortie réservés et une sélection explicite du sujet de catalogue, a mesuré deux recherches et trois ouvertures. Elle s'est arrêtée après 12 tentatives HTTP, avant une réponse sourcée. Le hors catalogue reste non exécuté. Ces deux arrêts restent au dossier.

La correction qui conserve les extraits et réserve la restitution a ensuite été éprouvée. La campagne `g-web-public-20261202-convergence`, aux mêmes plafonds, a produit une réponse COMPLETE : Node.js 26.14.0 LTS, maintenance jusqu'à fin avril 2029, sources `https://nodejs.org/en/download/current/` et `https://nodejs.org/en/blog/release/v26.13.0`. Consommation : HTTP 10/12, une recherche hébergée mesurée, trois ouvertures, entrée 142 768, sortie mesurée 1 722. Le hors catalogue n'a pas été relancé, le reste d'enveloppe ne couvrant pas un second parcours. L'enveloppe est retirée. Morris confirme le maintien de la recherche publique en DEV normal. Ce n'est pas une réception ML5.

Morris retire ensuite le catalogue, les autorisations systématiques et les quotas de campagne du fonctionnement ordinaire. Nora recherche librement un sujet public. Le serveur filtre la requête ; la confidentialité absolue n'est pas démontrée. Les campagnes ci-dessus restent des preuves historiques, pas la règle produit.

L'essai utilisateur de 18:18–18:19 sur le projet « Qualification Cursor — Chantiers360 » (`proj_31db2993-dbff-47fb-9f8e-0dc02ac64035`, conversation `conv_8867060b-4a37-4032-8918-b746c04855cf`, tour `tcmd_0fdb7cac-a3bd-4a70-9bbc-5fc19ca80e31`) a découvert les pages postgresql.org sans aucune ouverture attestée. La qualification structurée était UNAVAILABLE avec disposition SUSPEND. Le conducteur a traité ce résultat comme un échec technique et n'a pas continué. L'activité de découverte est restée en cours. Le correctif `af66e19d` poursuit une fois ce cas dans un segment du conducteur, rend à nouveau ouvrable une URL dont la note de découverte contient un extrait, et classe la découverte comme limitée plutôt qu'en cours. La revue a ensuite montré que la qualification initiale du tour Travail retourne avant ce conducteur. Ce retour est conservé pour une vraie erreur, et une découverte publique avec un objectif intelligible entre dans le conducteur sans rattacher la qualification indisponible à un travail existant. La réception LIVE n'est pas faite.

Le 02/12/2026 vers 19:15 et 19:26 (Europe/Paris), Morris a reçu deux réponses sourcées jugées bonnes : PostgreSQL (`tcmd_0358e0ff-7078-4955-a94d-5701a26a4b21`, environ 79 s) et USB-C (`tcmd_4b8d149e-5439-45a8-8682-5e2a53394197`, environ 7 min 51 s). Le coût estimé du second tour, couverture PARTIAL, est d'environ 0,53 USD, surtout 32 recherches isolées Terra medium. Aucune proposition de modèle n'est stockée sur ces checkpoints. L'efficience LIVE de la simplification et le démarrage Luna en DEV ne sont pas encore reçus.

Le même soir, vers 20:02 Europe/Paris, sur « Prototype situations fictives » (`proj_46b9a462-8b62-4f13-820b-2118791f07a0`, tour `tcmd_7683f0e3-554e-4632-8583-be9cb2cf522c`, génération `gen_3a13c8fa-751a-4560-910b-9ac1d7c41f34`), la même question USB-C a découvert les pages officielles puis s'est arrêtée en UNKNOWN. Une recherche isolée a réussi. La catégorie enregistrée est PROVIDER_ERROR. La qualification indisponible n'a pas d'objectif, donc la lecture unique ne partait pas. Morris a validé Luna medium comme ressource initiale. L'allocation adaptative n'est plus dans le périmètre du correctif WEB. La réception de la recherche corrigée n'est pas faite.

Vers 20:27, sur « Assistant de conduite » (`proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8`, tour `tcmd_d2515346-ed9e-4a76-b8c1-667488db8f60`), la même question s'arrête encore en UNKNOWN. Deux recherches Terra réussissent, puis les deux générations Luna (`gen_db132466-2c90-4028-862d-3f427c6294d9`, `gen_0a05d9f1-8342-499e-a51f-6d51679db04b`) sont refusées par `ProviderEmissionRefusedError`, même empreinte `8ec9a0b7fe5cde1f`. La reproduction sur la frontière réelle donne `MODEL_EFFORT_NOT_ADMITTED` : l'admission Terra écrase le contexte Luna. Morris autorise l'option C, un appel Responses direct, et une admission propre à chaque invocation.

Le 02/12 vers 20:53–20:54, sur le projet `reprise-isolee-pre-effet` et le candidat `d2623541`, Morris reçoit une réponse USB-C correcte, structurée, sourcée et COMPLETE, en environ deux minutes ou moins, contre 7 min 51 s sur l'ancienne architecture. L'affichage rapporte 220 000 tokens, 14 requêtes fournisseur, 2 segments Luna medium et 0,01 USD estimé. La couverture FinOps reste partielle : le coût complet du service WEB n'est pas attesté. Morris accepte la restitution et le temps de réponse, avec cette réserve. Aucun nouveau chantier WEB n'est ouvert.

Morris demande ensuite le candidat commun. La dictée reçue sur `3fe150b7` est déjà ancêtre. Luna medium devient la ressource initiale de la RECETTE lorsque v0.2 est admis par `qualified-v0.2`. Le gate RECETTE reste. v0.1, une RECETTE non admise et les autres lanes conservent leur comportement. L'allocation adaptative LIVE n'est pas démontrée et reste différée. Cette intégration ne clôt ni ML5, ni R5, ni R6. G-WEB-MIXED n'est pas déclaré PASS. La confidentialité absolue n'est pas démontrée.

## Checkpoint de reprise — 02/12/2026, après l'essai utilisateur de 18:18–18:19 (Europe/Paris)

**Verdict courant : DICTATION ACCEPTED WITH RESERVES / WEB USER ACCEPTED WITH RESERVES / LUNA-FIRST VALIDATED BY MORRIS / ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED / COMMON RECETTE ACCEPTANCE PENDING / QUALIFICATION INTÉGRÉE NOT STARTED.** Les paragraphes ci-dessous décrivent l'état observé au moment de leur rédaction. Le checkpoint du 02/12 en tête du dossier porte les décisions ultérieures.

### Vérité Git et environnements

- Dépôt `mcleland147/sfia-workspace`, racine `projects/sfia-studio-next/`.
- `main@6042d4ff1ca8ac42f0f66f1486b0520f952fa548`, PR #692 intégrée (produit, rangement documentaire et CI Next). CI post-merge 46851147402 SUCCESS sur ce main, pas sur le nouveau candidat WEB. Le chantier de classification/fusion sémantique des documents est abandonné sur décision Morris ; ne pas le reprendre. L'ancien complément documentaire divergent n'a pas été mergé.
- Branche `fix/next-public-web-search` : dernier SHA **code** `188fd1182ddc8671e47de08aab41810da166b17a`, arbre `7d65d4ff9bcbb0fc7284b75e0b3217e57f2ee725`, parent `6e4e2d785675726076befb92de2b481239943bd1`. Le présent commit documentaire ne modifie pas le code servi. Contrôler le nouveau HEAD et son diff avant reprise.
- Dictée reçue sur `3fe150b7a359cc23383809705e520a35b056f24b`, ancêtre du candidat WEB.
- Handoff canonique : branche `sfia/review-handoff`, chemin `sfia-review-handoff/latest-chatgpt-review.md`, commit `5e05245b1cca11f4a0dcc8b6efd0fc0e87876054`, blob `97df24c7e49195b12a73e33a31e8e72adbacee1c`. Revu depuis Git, diffs distants consultés ; pack encore incomplet au sens strict du template (diffs utiles et bloc Instruction ChatGPT non intégralement présents). Ne pas assimiler publication du handoff à preuve LIVE.
- DEV rapporté : http://127.0.0.1:3100, node 76021, build `CVgzVgK2EOFSRQt35T0CS`, code 188fd118, WEB=1/LIVE=1, isolation=0, aucune campagne, Cursor/GitHub SCRIPTED, PostgreSQL sfia_next_dev:5433, schéma 031.
- RECETTE protégée : http://127.0.0.1:3200, node 17887, PG 5434, dernière identité rapportée `d265611b19508401df2f53b9808bb6dc04ba4c82` / `3KM1bdarpCjcauDCvnEMD` / schéma 031. Aucun changement de RECETTE lors de ces travaux. État local, processus, données et configurations effectives NON OBSERVÉS directement par ChatGPT ; les vérifier au prochain contrat.
- Préserver les worktrees de consolidation et ML5/CI/Figma ; trois surfaces Figma locales non intégrées et C4-R01/R04 à réconcilier lors du lot approprié. Aucune PR, merge ou promotion de la branche WEB autorisés par ce checkpoint.

### Capitalisation de la journée : dictée

Correction du WebSocket (bufferutil optionnel, WS_NO_BUFFER_UTIL), visibilité des erreurs du microphone, preuve LIVE réelle, suppression de la limitation temporaire à un essai, édition interactive du texte pendant écoute et réconciliation déterministe, annulation préservant le brouillon, dictées successives, auto-agrandissement et onde temporelle défilante, paramètres français de gpt-live-transcribe. Le premier essai LIVE est rapporté à 31,6 s / 1 392 640 octets PCM / 0,00822 USD estimé. Six parcours fonctionnels explicitement réussis par Morris : dictée, correction pendant écoute, poursuite après correction, finalisation, nouvelle dictée, annulation avec brouillon. Finitions reçues avec réserves le 02/12 ; fidélité et confort perfectibles, amélioration supplémentaire reportée. Les six parcours couvrent la connexion, l'écoute, la correction, la finalisation, une nouvelle dictée et l'annulation. MP06 et MP07 sont donc reçus avec réserves sur ces parcours, et restent ouverts : le contrat de fidélité, de confort et de jugement complet de l'onde n'est pas soldé. Ne pas relancer un lot audio. Handoff de dernière livraison dictée : `4a1d183073c20e6ad982f95a09a3b57e50a4d347`.

### Capitalisation de la journée : WEB

| Candidat / étape | Résultat et limite |
|---|---|
| e250a669 | Diagnostic WEB OFF ; raccordement de l'autorisation humaine hors catalogue. 65 tests rapportés PASS. Aucune émission. |
| 46b50c7a | Acte humain strict ; campagne 1 : 1 recherche, 2 ouvertures, 6/12 HTTP, 70 734 tokens entrée, 772 sortie ; STOP CAMPAIGN_OUTPUT_TOKENS_EXHAUSTED (60 000 réservés). |
| cc5c8986 | Repli catalogue silencieux supprimé ; campagne 2 : 2 recherches, 3 ouvertures, 12/12 HTTP, 174 259 entrée, 1 542 sortie ; STOP CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED. |
| 09aca1c8 / 6e4e2d78 | Extraits bornés dans notes du checkpoint, préservation de restitution après interruption, garde de restitution de campagne ; campagne 3 COMPLETE sur Node.js : 67 s, 10/12 HTTP, 1 recherche, 3 ouvertures, 142 768 entrée, 1 722 sortie. Réponse et citations rapportées par Cursor. Preuve historique sur ancien mécanisme, non transposable au candidat simplifié. |
| 188fd118 | Arbitrage Morris : retrait catalogue, autorisation systématique et quotas de campagne du fonctionnement nominal. 20 fichiers, +170/−3681, 7 suppressions ; build et 32 tests ciblés rapportés PASS, aucune nouvelle émission LIVE par Cursor. |
| 188fd118 — essai Morris 18:18–18:19 | **FAIL utilisateur : recherche démarrée, sources découvertes, aucune page ouverte, réponse structurée indisponible, statut UNKNOWN.** WEB non reçu. |

Les anciennes campagnes sont documentées dans [dossier G-WEB-PUBLIC A3](convergence-openai-studio/dossier-g-web-public-a3-20261127.md). Elles ne constituent plus le contrat produit. Les limites de facturation hébergée et les deux STOP restent historiques ; ne pas réintroduire des campagnes, catalogues ou autorisations comme condition d'utilisation quotidienne.

### Arbitrage produit Morris à respecter

Nora recherche librement sur Internet lorsqu'une information externe est utile, choisit requêtes, sites, sources, profondeur et moment de répondre. Aucune commande spéciale, autorisation préalable, liste de sujets ou sites, référence de catalogue, confirmation systématique ni quota de campagne imposé à l'utilisateur. Conserver la confidentialité des données sensibles, la sécurité technique réseau et les droits des autres capacités. Le besoin est une recherche WEB simple, autonome et fiable, pas un nouveau système de gouvernance de la recherche. Ne pas remplacer la complexité retirée par une complexité équivalente.

### Dernier échec — preuve utilisateur à reprendre

Projet DEV « Qualification Cursor — Chantiers360 », Travail, `proj_31db2993-dbff-47fb-9f8e-0dc02ac64035`. Demande : « Recherche les versions actuellement maintenues de PostgreSQL et présente-moi leurs dates de fin de support, avec tes sources. » Les deux captures Morris (18:18:48 et 18:19:01) montrent le même tour :

- « Réponse structurée indisponible — acquis observés uniquement. »
- « Sources découvertes non ouvertes » ; activité : cinq sources identifiées, domaines www.postgresql.org/postgresql.org ; couverture DISCOVERED, aucune lecture attestée.
- Issue du tour UNKNOWN ; orientation du travail limitée ; consultation des sources affichée en cours, historique Partiel ; lien « Politique officielle de versionnement PostgreSQL — page repérée, non consultée ».
- Aucune liste des versions maintenues, aucune date de fin de support ; bannière finale de réponse non consolidée et de non-relance automatique des mutations.

La découverte de sources est observée en UI. L'exécution exacte du worker et les causes du défaut de réponse structurée ne sont pas démontrées pour ce tour. Les captures n'établissent ni épuisement de budget ni erreur fournisseur précise. Ne pas inventer le diagnostic. Captures originales dans le chat de travail ; pas de copie binaire ni de données locales publiées ici.

### Pistes de reprise, non décisions d'architecture

1. Relever les traces du **tour utilisateur exact** sur DEV : génération, opération, catégorie d'erreur, sortie structurée/parsing, SDK, modèle/effort, outils effectivement exécutés, disposition, checkpoint, consommation, état d'activité. Vérifier si une tentative de lecture a été demandée/refusée ou si la génération s'est arrêtée avant. Comparer à la preuve Node.js COMPLETE historique. Examiner aussi un fil neuf public synthétique si nécessaire pour distinguer continuité du fil et défaut intrinsèque ; ne pas masquer l'échec réel.
2. Lire les propriétaires effectifs : `web/src/domains/conversation/nora-adapter.ts`, `run-nora-cognitive-turn.ts`, `cognitive-conductor.ts`, `investigation-continuation.ts`, `investigation-state.ts`, `public-web-search-frontier.ts`, `tool-source-journal.ts`, `web-search-sanitize.ts`, politique cognitive et frontière fournisseur. Le retrait du SUFFICIENT forcé dans 188fd118 est justifié pour éviter des restitutions prématurées transverses ; son effet causal sur ce tour reste à établir. Le worker conserve maxTurns 6 et les budgets ordinaires du conducteur. Des types/paramètres historiques de registre restent sans admission active ; ne pas en faire un chantier de nettoyage autonome.
3. Corriger la cause minimale confirmée, sans augmenter arbitrairement des budgets ni reconstruire Nora. Le résultat attendu est une réponse réellement utile et sourcée, pas seulement une activité WEB. Reproduire sur chemin produit, puis essai normal DEV par Morris sans catalogue ni autorisation. Pas de nouvelle émission automatisée par Cursor sans mandat applicable.
4. Confidentialité : worker query-only et filtres actuels sont conservés ; leur efficacité sur des faits métier non marqués n'est pas prouvée. Le test « Client Fictif Nord » injecte le marqueur explicitement ; le runtime fournit surtout des identifiants techniques. Ne pas déclarer une garantie absolue de non-divulgation ; tester uniquement des données fictives et maintenir la séparation des autres droits. Pas de nouvelle architecture de sécurité disproportionnée. G-WEB-MIXED non prouvé.
5. Le présent arbitrage est déjà consigné en tête des contrats fonctionnel/technique, mais des sections historiques et champs hérités subsistent. Les lire sous l'arbitrage du 02/12 et synchroniser seulement les contradictions utiles au prochain lot. Roadmap main stale par rapport aux derniers candidats ; actualisation au lot d'intégration, sans clôture anticipée.

### Suite après réception WEB (pas de GO implicite)

Intégrer les changements dictée/WEB et le delta de ce dossier dans un candidat commun cohérent, vérifier la CI Next et les réserves transverses, puis mise à disposition RECETTE sous mandat. Ne pas merger la branche documentaire historique entière. Ensuite seulement préparer avec Morris la stratégie de qualification intégrée ML1–ML5 (parcours utilisateur réel de bout en bout), en capitalisant ce dossier et les sources propriétaires. R5 IN PROGRESS ; ML5 OPEN ; L1 NOT ACCEPTED ; qualification intégrée NOT STARTED ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Aucune PR, merge, promotion, clôture ou adoption par ce commit documentaire.

---

## 1. Objet, posture et provenance

La construction par macro-lot laisse place à la validation du produit dans son ensemble. Le service à démontrer : permettre au Pilote de conduire durablement un projet, de sa préparation à sa réalisation technique et à l'exploitation de ses résultats, avec une assistance cognitive pertinente, une gouvernance opposable et une continuité sûre.

Cette synthèse reprend l'analyse transverse ML1–ML5 réalisée avec Morris. Elle est un **dossier de préparation**, pas un cahier de recette concurrent, un nouveau registre d'exigences, une politique ou une validation de stratégie. Les référentiels, preuves, réserves et décisions propriétaires restent canoniques. La stratégie, les seuils de sortie, les campagnes et gates seront arbitrés ensuite.

**Hiérarchie :** Git et preuves primaires > décisions > documents > synthèses/mémoire > hypothèses. Les quatre refs ci-dessus ont été contrôlées à nouveau le 02/12 ; les sources textuelles ciblées (Roadmap main, SEF, décisions, index de vision, ML4B, registre UX, dossiers de convergence et suivis ML5, contrat d'acceptation, handoffs C4) ont été relues. La revue n'est pas un audit exhaustif de chaque RG/PF, test, PNG fondateur ou chemin de code ML1–ML5. Les constats historiques sont qualifiés par leur source et leur date, non promus au SHA actuel. La distinction DOCUMENTED / VALIDATED SPEC / IMPLEMENTED / COVERAGE VERIFIED / BEHAVIOR PROVEN / ADOPTED est conservée.

**Frontière Git :** main conserve le checkpoint du 22/11 (E08) ; ML5 est sur branche candidate, les documents de convergence sur branche distincte. La publication source, le build servi, la recette, l'intégration Git, la promotion et l'adoption sont des actes différents. Aucune qualification globale ne résulte de ce document.

## 2. Vision du produit à qualifier

Selon l'[index de la vision fondatrice](../../cadrage/vision-cible/README.md), le Pilote exprime ses objectifs, échange, arbitre et décide ; Nora comprend, investigue, produit, recommande et interprète ; Studio gouverne les identités, droits, persistance, transitions, effets et preuves ; Cursor réalise techniquement sous contrat ; GitHub porte les sources et productions. HumanDecision préserve l'autorité du Pilote. Les trois PNG sont référencés par l'index mais n'ont pas été inspectés dans cette contribution textuelle ; leur contenu précis reste à lire lors de la qualification qui les mobilise.

Les espaces portefeuille, préparation, Travail, Projet, Trajectoire, Journal, Documents Nora, Sources Git, Exécution et Résultats & preuves ne sont pas des silos : ils partagent objets et responsabilités. Identité, cognition, provenance, sécurité, résilience, FinOps et observabilité traversent ces espaces. PostgreSQL conserve états et filiations métier. Les frontières OpenAI, Cursor et GitHub nécessitent des niveaux de preuve distincts. Un connecteur disponible ne démontre ni sa mobilisation cognitive pertinente ni un effet réel conforme.

Chaîne de service : **Pilote → travail avec Nora → connaissance/production/pilotage → décisions → réalisation gouvernée → résultats et preuves → reprise du travail.** Cette représentation est fonctionnelle, pas une nouvelle architecture.

## 3. Histoire de la construction ML1–ML5

### 3.1 ML1 — Accès, préparation et création de projet

Finalité : entrer dans Studio, préparer un besoin avec Nora, créer un projet durable et conserver son contexte. Capacités : authentification/session, portefeuille, préparation, sas, création gouvernée, persistance, reprise et navigation. La réconciliation ML4B recense huit capacités et A01–A16 ; 115 IDs D1/D2 indexés. Les mécanismes transactionnels et d'idempotence sont à capitaliser selon les preuves exactes. La Roadmap main confirme ML1 CLOSED WITH RESERVES, PR #649 MERGED ; la recette historique 0db58be / PMCGeil9wv8DZNBfEGf4H est acceptée avec réserves ENV-01.

Enjeu actuel : la préparation et la création mobilisent aussi la cognition enrichie ML5 ; vérifier reprise après interruption, droits, cohérence du portefeuille et conservation des rattachements jusque dans le projet créé.

Sources : [contrats ML1](../../construction/historique-livraisons/ml1-entree-et-continuite/qualification.md), [spécification](../../construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md), [matrice](../../construction/historique-livraisons/ml1-entree-et-continuite/matrice-tracabilite.md), [bilan ML4B](../../construction/historique-livraisons/reconciliation-produit/README.md), [Roadmap main](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/projects/sfia-studio-next/governance/roadmap.md).

### 3.2 ML2 — Produire et capitaliser avec Nora

Finalité : dépasser la simple conversation par la structuration des sujets, acquis, points ouverts, productions et révisions. Capacités : conversation et continuité, sujets de travail, acquis, points ouverts, production documentaire, révision, historique des versions, inspection, journal et contexte projet. La réconciliation recense 17 capacités ML2-COH-01..17, 164 références D3/D4, Q01–Q29, COG-01–07 et OBS-Q01–12 ; couverture documentaire ≠ comportement prouvé. Preuves PG/FAKE/LIVE historiques bornées. Roadmap : PR #659 MERGED, recette fonctionnelle Morris 9/9 acceptée avec réserves. **Aucune décision distincte ML2 CLOSED retrouvée**.

ML4C/D et ML5 modifient fortement les chemins actuels. Une connaissance stockée n'est pas une connaissance mobilisée utilement ; vérifier pertinence des acquis, documents et décisions, révisions successives, continuité et provenance.

Sources : [spécification ML2](../../construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md), [matrice](../../construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md), [réconciliation](../../construction/historique-livraisons/reconciliation-produit/README.md), Roadmap main.

### 3.3 ML3 — Piloter et décider

Finalité : conduire la trajectoire en conservant l'autorité humaine. Capacités : activités et cycles, trajectoire, guidance, CKI, points de décision, HumanDecision, restrictions et mandats, historique et transitions. Transactions, sérialisation des transitions et idempotence à préserver. Roadmap : CLOSED WITH RESERVES sur D5/D6 + CKI guidance bornée, PR #661 MERGED. RCT-02 T01–T08 : 8/8 PASS sur 61fe295b / ZCkIWQ341KK1KOHTD1a5L ; C03 intercycles TARGETED LIVE PASS sans preuve DELIVERED indépendante ; réserves cookies ENV-01, restauration PostgreSQL et PG-DBFAIL-03 conservées.

ML5 mobilise directement ces mécanismes pour autoriser/refuser les contrats et corrections : vérifier l'opposabilité de la décision, de la version et du mandat, pas seulement l'affichage.

Sources : [cadrage ML3](../../construction/historique-livraisons/ml3-pilotage-et-decisions/cadrage-lancement.md), [spécification](../../construction/historique-livraisons/ml3-pilotage-et-decisions/specification-technique.md), [traçabilité](../../construction/historique-livraisons/ml3-pilotage-et-decisions/tracabilite-r2-r3-r4.md), [retest RCT-02](../../construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md), Roadmap.

### 3.4 ML4 — Collaboration et publication Git gouvernées

Finalité : consulter des sources autorisées et publier des productions documentaires sous mandat. Intégrations, autorisation GitHub App et dépôt distinctes du login et du rattachement projet ; Git facultatif pour créer/poursuivre un projet ; lecture versionnée, mobilisation de sources, inspection diff, commit, PR, merge séparément autorisé, observation des preuves. La [décision ML4/ML5](../../governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md) distingue publication éditoriale native et réalisation de code par Cursor, sans second moteur D7.

Roadmap : PR #672 MERGED, pas d'acceptation globale déduite. ML4B : 213 références D7/D8/D9, 22 ML4-AT qualifiés ; campagne du 10/11 historique 3 PASS / 10 PARTIAL / 8 NOT RUN / 1 KNOWN GAP HARD-BLOCKED, pas un état courant de tous les tests. Des lectures GitHub REAL bornées sont rapportées dans les sources. Les évolutions E08 sont intégrées sur main ; la Roadmap du 22/11 conserve MERGE REAL / Nora LIVE merge NOT PROVEN, WRITE-07 ACK-loss/retry REAL non exercé, PREVIEW PARTIAL, audit D6/D7/D8 REAL partiel et visibilité incomplète des protections GitHub. Distinguer consultation Git, publication native Studio, publication Cursor, collecte de preuves et qualification.

Sources : [contrat](../../construction/historique-livraisons/ml4-integration-git/contrat-acceptation.md), [matrice](../../construction/historique-livraisons/ml4-integration-git/matrice-acceptation.md), [recette historique](../../construction/historique-livraisons/ml4-integration-git/recette-ml4-r01-r14-anomalies.md), [réconciliation](../../construction/historique-livraisons/reconciliation-produit/README.md), Roadmap main.

### 3.5 ML4B — Réconciliation produit

Comparaison vision R1, contrats R2, UX R3, architecture R4, R5, code, tests et comportements. Gate B accepté avec réserves le 11/11 ; objectif documentaire clôturé avec réserves. Le diagnostic CP1 rapproche 628 IDs RG/PF, sept parcours E2E et 43 étapes ; huit familles X-01..08 conservent leurs preuves et limites. Ce total est une couverture documentaire, pas 628 PASS. Capitaliser cet inventaire et réconcilier les fermetures ultérieures sans créer un second référentiel.

Source : [dossier ML4B](../../construction/historique-livraisons/reconciliation-produit/README.md) et ses dossiers ML1–ML4/transverse ; [décision de Gate B](../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md).

### 3.6 ML4C — Convergence fonctionnelle

Convergence de Nora, continuité, pilotage et gouvernance vers des propriétaires communs. La Roadmap confirme CLOSED WITH RESERVES / PRODUCT & DOC MERGED / POST-MERGE CI VERIFIED au 15/11 ; les réserves S05-06, S05-08, TTL/S01-05, ENV-R09, Git REAL, Nora LIVE, D4/CKI partiels et ML4C-A-014 sont conservées. Réconcilier les écarts X-01..08 et familles complémentaires avec les preuves exactes de fermeture ; ne pas présumer que tous les écarts de CP1 ont disparu.

Sources : [contrat intégré](../../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md), [as-built continuité](../../construction/as-built/convergence-fonctionnelle/as-built-continuite-nora-documents.md), [journal recette](convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md), [qualification complémentaire](convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md), Roadmap et [décision](../../governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md).

### 3.7 ML4D — Convergence UX/UI globale

Les ensembles 01–08 de la trajectoire de convergence couvrent les surfaces historiques : accès/connexion, portefeuille/cockpit, sas/préparation, fondations de l'espace projet et du rail, Travail avec Nora, Documents/Journal, Projet/Trajectoire, Git/publication. Ce sont des familles de compréhension, non une nouvelle nomenclature des ensembles. E05 : composition visuelle acceptée avec réserves, pas acceptation de tous les oracles UX ; E06 PR #683, E07 PR #687 et #686, E08 intégration et CI post-merge vérifiées au 22/11. La clôture d'un éventuel ensemble 09 n'est pas établie ici. Gate C accepté avec réserves et GO ML5 du 23/11 rapportés dans les checkpoints candidats ; Roadmap main conserve l'état historique Gate C OPEN. Ne pas assimiler réception visuelle bornée à conformité F2 globale.

Capitaliser maquettes, composants, contrats de transposition et preuves navigateur ; qualifier les interactions entre espaces, leur cohérence et les données représentatives sans recommencer mécaniquement toutes les campagnes visuelles.

Sources : [registre central UX](../revues/convergence-ux-ui-globale/registre-central-revues.md), [conception Travail](../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md), [contrat documents](../../ux-ui/contrats-visuels/convergence-ux-ui-globale/documents-contrat-realisation.md), [as-built E07](../../construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md), [décision convergence](../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md), Roadmap.

### 3.8 ML5 Livraison 1 — Cognition transverse et convergence OpenAI–Studio

Finalité : une assistance cognitive commune, pertinente, durable et observable dans l'ensemble des travaux. Les travaux portent sur :

| Famille | Capacités / question de qualification |
|---|---|
| Conducteur cognitif | Compréhension d'intention/multi-intentions, investigation, outils, checkpoints, reprise, terminalisation et activité ; un seul conducteur D3, propriétaires D4–D9 conservés. |
| Allocation cognitive | Modèle, effort de raisonnement, budgets/enveloppes, consommation, latence, observabilité ; démontrer l'adaptation effective, pas seulement la présence d'un catalogue. |
| Intelligence documentaire | Recherche exacte/lexicale + embeddings dérivés PG, révisions, consultation de sources, PDF/viewer et vision ponctuelle ; pertinence des résultats, droits, incertitude et provenance. File Search/Vector Stores permanents différés selon bilan du 27/11. |
| Connaissance et continuité | Sujets, acquis, points ouverts, documents, décisions et réutilisation ; cohérence temporelle et reprise durable. |
| FinOps | Usage local et estimation versionnée, attribution aux activités, corrélation des émissions/coûts, restitutions ; coût fournisseur certifié non établi, collecte Admin différée. |
| Compositeur / dictée | Écoute, transcription, brouillon, envoi et expérience conversationnelle ; preuves déterministes distinctes d'une dictée réelle réussie. |
| WEB | Les deux STOP et la réponse Node.js sourcée restent historiques. WEB simplifié actif en DEV sur 188fd118, mais essai utilisateur PostgreSQL du 02/12 à 18:18–18:19 échoué (UNKNOWN, sources non ouvertes). G-WEB-MIXED non prouvé. |

**Trajectoire à ne pas confondre :** le [bilan convergence du 27/11](../../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md) décrit trois macro-lots internes : socle fournisseur natif/observabilité, cognition spécialisée/intelligence documentaire, convergence intégrée. Le [suivi correctif continuité/fiabilité](../../construction/chantiers-actifs/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md) décrit ensuite cinq ensembles internes E1 continuité, E2 orchestration/reprise/allocation/FinOps, E3 convergence UX, E4 compositeur/dictée, E5 qualification. Ces désignations ne sont pas les macro-lots programme R5 ni les ensembles ML4D.

**Historique des recettes :** Pilotage360 et RoomBooking ont révélé des limites cognitives, de continuité et de conduite. MaintiPlan : candidat e8e6e069 / rpEczSp61evIZ7d6fnIWR (PG 027), recette suspendue après T08, 17 MP ouverts (1 critique, 11 hautes, 5 moyennes à ce checkpoint), R06 FAIL, autres preuves partielles ; CA-01/03/09/10 partiels, CA-02 WEB OFF, CA-04–08 réalisation non exercée dans cette campagne. Le suivi correctif du 27/11 rapporte un nouveau candidat RECETTE 0ae9e1f7 / p0S18hfVdGrMjGeNMGlbV et E5 READY WITH RESERVES, pas acceptation des 17 MP. Equipéo : campagne STOPPED BY MORRIS après T09 bis, T08 DEFERRED, T10–T13 NOT RUN ; 8/13 tours exercés + répétition T09, R00 partiel. Le [suivi Equipéo v0.37 du 28/11](../../construction/chantiers-actifs/suivi-trajectoire-corrective-post-recette-equipeo.md) rapporte sept lots correctifs : L1–L5 ACCEPTED WITH RESERVES, L6 dictée NOT READY / différé (LIVE FAILED / TOOLING GAP), L7 M1–M6 ACCEPTED WITH RESERVES BY MORRIS ; RECETTE technique intégrée acceptée avec réserves, qualification utilisateur ouverte, 17 MP et 17 contrôles RECETTE ouverts. Candidat RECETTE historique 785253fd / 1vUakgaqdIX7rRYMZIJQE, PG 029. Ces identités historiques ne constituent pas le runtime RECETTE courant.

**Réception : Livraison 1 NOT ACCEPTED.** Les corrections sont capitalisables ; la preuve cognitive positive, la révision durable, la pertinence des outils, la dictée réelle, l'allocation et la continuité restent à réconcilier et qualifier. Ni les tests de construction ni la mise à disposition RECETTE ne valent acceptation globale.

Sources : [bilan intégré](../../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md), [contrat fonctionnel](../../conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md), [contrat technique](../../architecture-technique/nora/convergence-openai-studio/contrat-technique.md), [PV MaintiPlan](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md), [cahier R01–R08](../recettes/cahier-recette-integree-ml5-convergence-20261127.md), suivis continuité et Equipéo ci-dessus.

### 3.9 ML5 Livraison 2 — Réalisation technique gouvernée

Les travaux de réalisation ont été organisés en trois lots après regroupement de l'ancien lot 4 avec le lot 3. La [conception v0.21](../../construction/chantiers-actifs/convergence-realisation-gouvernee-et-resultats.md) et le [suivi ML5 §8.5](../../construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md) portent la consolidation courante.

| Lot | Résultat construit | Réception et réserves |
|---|---|---|
| 1 — Préparation et contractualisation | Investigation Nora, intervention, contrat structuré et versionné, critères, inspection, applicabilité, mandat et filiation corrective | NOT ACCEPTED ; UX DEV acceptée bornée, qualification cognitive positive unchanged_applicable, Q1→Q2 navigateur et campagne neuve à compléter |
| 2 — Exécution et supervision | Autorisation exacte, transmission, dispatch, supervision, observations, STOP, refus pré-effet, reprise, réconciliation, collecte et triple restitution | ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; preuve LIVE/REAL historique Chantiers360 bornée, rapport SDK normalisé, pipeline PARTIAL et limites de résilience/atomicité distribuée |
| 3 — Résultats, qualification et continuité | Dossier, consultation des pièces, qualification factuelle D8/D9, analyse cognitive Nora, retour dans Travail contextualisé, acquis et suite corrective | C1–C3 construits ; C4 correctif publié, R02 soldé sur périmètre déterministe, R03 accepté visuellement, R01 et R04 ouverts ; FINAL ACCEPTANCE PENDING |

Triple restitution : rapport SDK original, Review Handoff métier et productions Git effectivement détenues au commit exact. Studio qualifie les faits et preuves, Nora analyse et recommande, Pilote décide. Les documents, connaissances, décisions et réalisations restent filiés ; la reprise n'induit ni requalification ni redispatch ni réutilisation d'une autorisation antérieure.

**Derniers candidats vérifiés :** c1be7469 puis [d265611b](https://github.com/mcleland147/sfia-workspace/commit/d265611b19508401df2f53b9808bb6dc04ba4c82), [handoff b99d942c](https://github.com/mcleland147/sfia-workspace/blob/b99d942cea8b39341a68b115fd3e3f375f88fbbc/sfia-review-handoff/latest-chatgpt-review.md). DEV rapporté :3100, build DLs9abZnsJOcVhTkY-dAz, PID 21264, PG 031. RECETTE :3200 PID 68594 rapporté inchangé. Le suivi ML5 rapporte 61976b98 / jPuqiNPLoh9eKUdBF_ttz comme identité RECETTE conservée avant ces derniers correctifs ; aucune observation runtime directe ici. Rollback, DB et empreinte rapportés ; aucun nouveau contact fournisseur. R01 : contrôle d'identité/droits courants commun à compléter. R04 : espacement vertical parent-enfant à réduire, aucun cycle UX autonome. C5 initial à réarbitrer, aucun GO.

Sources : conception et suivi ci-dessus, [as-built produit au SHA exact](https://github.com/mcleland147/sfia-workspace/blob/d265611b19508401df2f53b9808bb6dc04ba4c82/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md), [delivery history au SHA exact](https://github.com/mcleland147/sfia-workspace/blob/d265611b19508401df2f53b9808bb6dc04ba4c82/projects/sfia-studio-next/construction/delivery-history.md), [contrat d'acceptation](../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md).

## 4. Cartographie fonctionnelle transverse

Cette carte donne une compréhension du produit, pas un décompte d'exigences ni un lotissement de qualification.

| Espace / capacité | Origine principale | Évolutions et dépendances |
|---|---|---|
| Connexion, identité, session | ML1 | Intégrations ML4, ENV-01 |
| Portefeuille | ML1 | Convergence ML4C/D |
| Préparation / création | ML1 | ML2, ML4C, cognition ML5 |
| Travail avec Nora | ML2 | ML3, ML4, ML4C/D, ML5 |
| Connaissance, sujets, acquis, points ouverts | ML2 | ML4C et ML5 |
| Documents Nora, inspection, versions | ML2 | ML4D, intelligence documentaire ML5 |
| Journal | ML2–ML3 | ML4C/D, ML5 |
| Projet et trajectoire | ML1–ML3 | ML4D, projections ML5 |
| Décisions, mandats | ML3 | ML4, ML5 |
| Sources Git / intégrations | ML4 | ML4D, ML5 |
| Publication documentaire | ML4 | Cognition et gouvernance ML5 |
| Exécution | ML5 L2 | Contrat, décision, fournisseur, preuves |
| Résultats & preuves | ML5 L2 | Triple restitution, qualification, retour Nora |
| Intelligence documentaire / allocation | ML5 L1 | ML2, D3/D4, ressources et intégrations |
| Activité, observabilité et FinOps | ML5 | Cognition et réalisation |
| Dictée / compositeur | ML5 L1 | Travail, préparation et convergence UX |
| Confidentialité, droits, identité et provenance | Transverse | Tous les lots |
| Résilience, persistance, reprise | Transverse | Tous les lots |

ML5 mobilise identité ML1, connaissance ML2, autorité ML3, Git ML4 et UX ML4D ; ses modifications affectent aussi les chemins historiques. Les preuves isolées ne suffisent donc pas à établir la cohérence de l'ensemble.

## 5. Grandes chaînes de fonctionnement à comprendre

Les chaînes ci-dessous regroupent les résultats utilisateur. Ce sont des angles de lecture, **pas** des scénarios de recette ou un découpage en cycles adoptés. Réutiliser les sept parcours E2E R1, 43 étapes ML4B et les CA/T/Q/PF existants.

| Chaîne | Service de bout en bout | Interdépendances |
|---|---|---|
| A — Entrer, préparer, créer | Connexion → préparation avec Nora → compréhension du besoin → décision de création → projet durable et contextualisé | ML1, ML2, ML4D, cognition ML5 |
| B — Travailler et produire de la connaissance | Demande → investigation → mobilisation documents/acquis/sources → analyse et production → révision/capitalisation → réutilisation | ML2, ML4, ML4C/D, ML5 L1 |
| C — Piloter et décider | Comprendre situation → identifier décision → arbitrer → appliquer sous contrôle → observer conséquences dans trajectoire, activités et journal | ML3, D5/D6, ML2, ML5 |
| D — Produire et publier dans Git | Production documentaire → inspection/version → mandat → écriture/publication → PR/merge si distinctement autorisés → preuves | ML2, ML3, ML4, ML5 |
| E — Réaliser techniquement et exploiter les résultats | Investigation → intervention/contrat → inspection/autorisation → Cursor → suivi/collecte → dossier → qualification Studio/analyse Nora → capitalisation et suite corrective | ML1–ML5 |
| F — Reprendre et poursuivre | Nouvelle session, interruption ou nouveau contexte → retrouver état et filiations → continuer sans refaire les effets ni perdre les sources | Transverse aux cinq chaînes |

Le point central est la continuité : un projet réel ne s'exécute pas en une seule session. Il comporte plusieurs sujets, décisions, révisions, interruptions et réalisations. La qualité dépend de la capacité à retrouver le bon contexte et les droits, distinguer états historiques/courants et éviter les effets répétés.

## 6. Dimensions de qualité

| Dimension | Question de qualification |
|---|---|
| Complétude fonctionnelle | Les capacités prévues sont-elles disponibles et conformes aux exigences applicables ? |
| Qualité cognitive Nora | Comprend-elle, investigue-t-elle, mobilise-t-elle les outils et produit-elle une analyse pertinente, avec incertitude et continuité ? |
| Intégration fonctionnelle | Les propriétaires/espaces coopèrent-ils sans perte de contexte ni états concurrents ? |
| Gouvernance et sécurité | Autorité, droits, révocation, confidentialité, isolation et mandats sont-ils opposables ? |
| Intégrité et résilience | Concurrence, idempotence, persistance, reprise et réconciliation sont-elles maîtrisées ? |
| Expérience utilisateur | Navigation, lisibilité, adaptation, accessibilité et fidélité utile sont-elles satisfaisantes ? |
| Performance et efficience | Latence, effort cognitif, allocation, consommation et attribution sont-ils maîtrisés ? |
| Frontières externes | OpenAI, Cursor et GitHub sont-ils prouvés aux niveaux requis, avec erreurs et refus réels exercés sous mandat ? |

Ces dimensions ne constituent pas huit lots. Une même campagne peut en couvrir plusieurs. Les tests unitaires, intégration PG/API, navigateur et LIVE/REAL sont complémentaires ; la réception humaine juge en plus le service rendu. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Aucune preuve LIVE ne remplace un invariant déterministe de concurrence.

## 7. Capital documentaire et preuves à réconcilier

| Famille | Usage et corpus à réutiliser |
|---|---|
| Vision R1 et trois schémas | Service attendu, responsabilités et parcours E2E ; lire effectivement les PNG lorsque nécessaires |
| R2 | Spécifications, RG, PF et CKI ; volumétrie historique rapportée 9 spécifications, 300 RG, 241 PF, 15 CKI à recompter si utilisée comme dénominateur actuel |
| R3/Figma | Contrats visuels, propriétés natives, variations, preuves navigateur, F1/F2 et adaptations validées |
| R4 | Propriétaires, architecture, contrats, invariants et décisions ; confronter à l'as-built |
| R5/as-built/delivery history | Candidats, preuves, tests et réserves ; maintenir le lien au SHA |
| ML4B/C/D | 628 IDs indexés, sept E2E/43 étapes, matrices de diagnostic et écarts, contrats de convergence et recettes ; réconcilier fermetures, pas de second inventaire |
| Registre ML5 / contrat | 99 exigences, 56 Q, 12 T et 10 CA identifiés dans le corpus ; ces ensembles se recouvrent, ne pas les additionner |
| Cahiers et PV de recette | Réutiliser les scénarios définis et résultats historiques par candidat, notamment MaintiPlan/Equipéo, LOT 1–3 et réserves ML4 |
| Décisions Morris | Autorités, gates, acceptations et réserves explicitement assumées |

### Sources principales et état de lecture

- [SEF](../../governance/SEF.md), [Roadmap main au SHA observé](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/projects/sfia-studio-next/governance/roadmap.md), [décisions](../../governance/decisions), [ENV-01](../../governance/environnements-recette-et-promotions.md), [versioning](../../governance/product-versioning.md). SEF méthode de construction ; SFIA v2.6 processus externe ; aucun nouveau template.
- [Vision cible](../../cadrage/vision-cible/README.md), [R2 index](../../conception-fonctionnelle/README.md), [R3 contrat transposition](../../ux-ui/contrat-transposition-figma-code.md), [R4 cadrage](../../architecture-technique/cadrage-r4.md), [référence R5](../../construction/reference-delivery-r5.md). À relire individuellement selon les exigences et parcours sélectionnés ; PNG non inspectés dans ce mandat.
- [Réconciliation](../../construction/historique-livraisons/reconciliation-produit/README.md), [convergence fonctionnelle](../../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md), [registre UX](../revues/convergence-ux-ui-globale/registre-central-revues.md).
- [Registre ML5 sur branche documentaire](../couverture/ml5-registre-couverture-et-revue-de-developpement.md) et [contrat d'acceptation](../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), [cahier R01–R08](../recettes/cahier-recette-integree-ml5-convergence-20261127.md), [suivi L1](../../construction/chantiers-actifs/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md), [suivi Equipéo](../../construction/chantiers-actifs/suivi-trajectoire-corrective-post-recette-equipeo.md), [conception L2](../../construction/chantiers-actifs/convergence-realisation-gouvernee-et-resultats.md), [suivi L2](../../construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md).
- [Conducteur cognitif et production Nora](../../architecture-technique/conducteur-cognitif-et-production-nora.md), [qualification écarts cognitifs/exécution](../../architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md), [préparation cognitive/réalisation](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), [méthode Figma–Cursor v1.2](../../ux-ui/methodologie-contrat-figma-cursor.md). Sources identifiées pour relecture ciblée, pas de nouveau verdict d'architecture.
- Processus externe : [routing guide](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/method/sfia-fast-track/core/sfia-cycle-routing-guide.md), [template SFIA v2.6](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/prompts/templates/sfia-cycle-execution-template.md).

**Point documentaire concret :** le registre ML5 sur la branche documentaire (blob b5679f83e1f1fd75e367bc33a35e4f596b429688) conserve des checkpoints anciens ; sur le candidat produit, l'index de répertoire Git indique un blob 39e1b28cd48866da6aed2ffef8d81ea88d4ac983, mais la lecture directe par chemin a retourné 404 pendant la réconciliation. Ne pas remplacer un registre par l'autre ni considérer les 99 IDs requalifiés ; identifier et réconcilier le propriétaire exact avant d'en faire un critère opposable. Ce point est un écart d'accès/cohérence à instruire, pas une preuve d'absence du fichier.

## 8. Réserves et sujets ouverts — index de préparation, non registre concurrent

| Sujet | Nature | Point à éclaircir / propriétaire |
|---|---|---|
| ML1–ML4D | Réserves historiques | Matrices ML4B, décisions et Roadmap ; ENV-01 cookies/restauration PG/PG-DBFAIL-03, ML4C S05-06/S05-08/TTL/ENV-R09, réserves E05–08 |
| ML5 Livraison 1 | Réception globale absente | MaintiPlan 17 MP, Equipéo et 17 contrôles RECETTE ; rapprocher corrections et preuves, MP/contrôles restent ouverts au dernier checkpoint connu |
| Cognition Nora | Preuves positives partielles | Qualité, pertinence des outils, contexte long, production/révision et analyse post-réalisation |
| Intelligence documentaire | Couverture et qualité | Recherche hybride, actualisation des index, droits, provenance, erreurs et ambiguïtés |
| WEB | USER ACCEPTED WITH RESERVES sur d2623541 | Réponse USB-C COMPLETE vers 20:53. Couverture FinOps partielle. G-WEB-MIXED non prouvé. Les échecs antérieurs restent historiques. |
| Dictée | ACCEPTED WITH RESERVES sur 3fe150b7 | Six parcours reçus. MP06/MP07 reçus avec réserves et non clos : fidélité, confort et jugement complet de l'onde restent ouverts. |
| FinOps | Corrélation/attribution | Mesure locale, projection, modèle/effort, consommation réelle et périmètre fournisseur |
| L2 Lot 1 | NOT ACCEPTED | Qualification positive contractualisation, Q1→Q2, campagne neuve |
| L2 Lot 2 | Réserves DEV | Résilience, ambiguïtés, réconciliation, normalisation SDK et collecte PARTIAL |
| L2 Lot 3 | Réception ouverte | Analyse Nora, continuité réelle, droits et consultation |
| C4-R01 | Écart connu | Contrôle commun identité/droits disponibles dans les deux espaces ; sortie avant validation de l'invariant |
| C4-R04 | UX non bloquant | Rapprocher titre et carte sans cycle dédié |
| C4-R02 | Preuve déterministe | Historique sans métadonnées et variabilité LIVE non couverts |
| Triple restitution | Quatre échecs rapportés | Reproduire et comparer à baseline ; antériorité non démontrée indépendamment |
| TypeScript | 16 diagnostics rapportés | Identifier et qualifier les diagnostics réels ; ne pas se limiter au comptage |
| GitHub REAL | Preuves partielles | Lecture autorisée au SHA exact, écritures/PR/merge sous mandats, ACK-loss/retry et droits |
| CI | Locale de ce lot à consigner dans delivery-history | La CI distante pré-merge attend l'ouverture de la PR. Un push de branche ne la déclenche pas. |
| RECETTE | Candidat commun à recevoir par Morris | Schéma 031 déjà présent sur `sfia_next_recette_ml4`. Réception utilisateur distincte de la mise à disposition. |

Chaque entrée renvoie à son registre propriétaire lors de la qualification. Distinguer comportement incorrect démontré (correction), capacité absente (écart de couverture), capacité présente non exercée (qualification), limite connue assumée (réserve), preuve applicable (capitalisation), évolution souhaitable (arbitrage). Ne pas solder une réserve par simple mention.

## 9. Préparation de la fiabilisation documentaire et de l'intégration

Points à instruire, sans décision de stratégie anticipée :

1. Réconcilier main, branche produit, branche documentaire, leurs bases et les dernières décisions ; identifier les écarts de synchronisation et de propriété documentaire.
2. Reconstituer la correspondance conception → as-built → code → tests → preuve → réception en réutilisant les corpus canoniques. Distinguer preuves historiques encore applicables et preuves devenues obsolètes.
3. Vérifier la cohérence des contrats et propriétaires, vrais appelants, états persistés, invariants critiques. Code/doc contradictoires = KNOWN GAP, pas correction silencieuse.
4. Préparer l'inventaire des anomalies et réserves en réutilisant les registres propriétaires ; gravité, périmètre, preuve, dette/exit et gate.
5. Instruire les conditions de mise à disposition RECETTE : candidat figé, manifeste SHA/build, version/schéma/dataset, isolation code/build/DB/roles/volumes/ports/sessions/secrets, sauvegarde/rollback, smoke et conditions de recette. Ne pas copier les données DEV sans mandat. Candidat RECETTE réellement servi à revérifier : les checkpoints historiques Equipéo puis ML5 ne sont pas des observations runtime actuelles.
6. Préparer CI, PR readiness, intégration main, post-merge et promotion STABLE selon ENV-01, politique de versioning et décisions Morris. Aucun de ces effets n'est autorisé par le dossier.
7. Conserver double publication source DEV et Review Handoff pour les deliveries sous mandat : revue du code complet et des preuves, pas simple synthèse. Ne pas publier secrets, bases ou builds locaux.

**Distinction des gates :** sortie construction R5 et réception ML5 à définir ; qualification globale R6 distincte, non engagée ; intégration Git et promotion STABLE sous décisions séparées. La mise à disposition RECETTE n'est ni la validation du produit ni une release. Les corrections R01/R04 restent à intégrer au prochain cycle approprié ; ce dossier ne déclenche pas ce cycle.

## 10. Questions ouvertes pour la stratégie (Morris / ChatGPT)

- Quel résultat utilisateur doit constituer la condition de sortie R5, et quel périmètre relève ensuite de R6 ?
- Quels parcours existants couvrent le mieux les interdépendances de Studio ? Quels angles restent non couverts ?
- Comment mesurer la qualité cognitive dans un contexte non déterministe, avec des oracles reproductibles sans surcontraindre les réponses ?
- Quels invariants de sécurité, droits, autorité et persistance doivent être bloquants ?
- Quelles preuves déterministes, navigateur et LIVE/REAL sont nécessaires, et lesquelles sont réutilisables au candidat courant ?
- Comment organiser qualifications et corrections par lots cohérents sans revenir à des micro-cycles ou à un monolithe ?
- Comment maîtriser réserves, anomalies, dette et régressions avec exit explicite ?
- Quel candidat RECETTE, quelles données, quels contrôles et quel gate de mise à disposition ?
- Quels critères de réception humaine, d'intégration Git, de promotion et de traçabilité des décisions ?
- Comment industrialiser le dispositif en conservant arbitrages humains et effets REAL sous mandat ?

Aucune réponse normative n'est arrêtée. Ce support doit permettre une discussion progressive et une stratégie fondée sur les sources, non une nouvelle campagne automatique.

## 11. État de maturité et limites

| Périmètre | Construction / intégration connue | Réception |
|---|---|---|
| ML1 | Implémenté, PR #649 intégrée | CLOSED WITH RESERVES |
| ML2 | Implémenté, PR #659 intégrée | RECETTE ACCEPTED WITH RESERVES, clôture formelle distincte non établie |
| ML3 | Implémenté, PR #661 intégrée | CLOSED sur D5/D6 + CKI borné, réserves |
| ML4 | PR #672 et évolution E08 intégrées | REAL partiel, pas acceptation globale déduite |
| ML4B | Réconciliation 628 IDs/43 étapes | Gate B accepté avec réserves |
| ML4C | Convergence intégrée | CLOSED WITH RESERVES |
| ML4D | Ensembles 01–08 intégrés | Gate C accepté avec réserves selon checkpoint candidat, main historique |
| ML5 L1 | Capacités construites et corrections successives | NOT ACCEPTED |
| ML5 L2 Lot 1 | Construit | NOT ACCEPTED |
| ML5 L2 Lot 2 | Construit | ACCEPTED IN DEV WITH DOCUMENTED RESERVES |
| ML5 L2 Lot 3 | Construction principale réalisée | FINAL ACCEPTANCE PENDING ; R01/R04 ouverts |

R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. Aucun pourcentage global de complétude : dénominateur courant et preuves non réconciliés individuellement.

**Conclusion :** le sujet central devient Studio Next en tant que produit, non ML5 comme chantier isolé. Passer de la construction d'une capacité à la validation du service rendu, de l'implémentation au comportement et à sa continuité, de l'outil disponible à la cognition effectivement pertinente. Ne pas redémarrer la construction générale, ne pas supposer que tous les comportements sont acquis ; organiser la qualification à partir de ce capital documentaire.

**Limites de ce mandat :** refs et sources textuelles ciblées contrôlées ; historique consolidé à partir des sources lues, mais revue détaillée des spécifications R2, architecture R4, code et tests historiques ML1–ML4, statuts individuels, décisions candidates, PNG et archives runtime reste à réaliser en fonction de la stratégie. Aucun test ni effet runtime dans ce mandat. Les chemins et dates des recettes historiques restent datés ; pas de déclaration de conformité courante. Aucun GO Cursor, C5, R6, CI, PR, merge, RECETTE, promotion ou adoption.
