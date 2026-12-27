# SFIA Studio Next — Dossier d'architecture : finition produit et ouverture aux utilisateurs

Date d'ouverture : 27/12/2026 (Europe/Paris)  
Périmètre : ML5, dernier macro-lot de consolidation E envisagé par Morris, avant qualification de sortie.  
État : **E1 À E4 — CONTRATS FONCTIONNELS, VISUELS ET ARCHITECTURE TECHNIQUE VALIDÉS EN CONTENU PAR MORRIS — PUBLICATION DOCUMENTAIRE AUTORISÉE.** Découpage d'exécution : six macro-lots Cursor et configuration administrative E4 distincte (§9). [Suivi des travaux](suivi-travaux.md). **NO BUILD GO / NOT IMPLEMENTED / NOT ADOPTED.** Consolidation : 27/12/2026 (Europe/Paris).

Morris arbitre et autorise ; ChatGPT conçoit, documente et revoit ; Cursor diagnostique puis réalise sous contrat autorisé. Dans Studio, le Pilote reste l'autorité métier, Nora l'interlocutrice cognitive, Studio le propriétaire des effets, droits et preuves. Ce dossier unique fixe le contrat de conception et servira aux mandats d'exécution successifs. Le registre de suivi distinct qualifie l'avancement et les preuves, sans créer un second contrat. Il ne modifie ni SEF, ni doctrine, ni Roadmap, ni version produit.

## 1. Référentiel et état de départ

- Dépôt `mcleland147/sfia-workspace`, périmètre `projects/sfia-studio-next/`.
- Base distante vérifiée le 27/12 : [main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de](https://github.com/mcleland147/sfia-workspace/commit/dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de), merge D (PR #717), arbre web `6e747679a8d13a580749dde7219417c583fdbf22`.
- [Diagnostic E FULL](https://github.com/mcleland147/sfia-workspace/blob/814d9bf54f7d51a84b3a796472c9883c01230e66/sfia-review-handoff/latest-chatgpt-review.md), branche `sfia/review-handoff`, commit `814d9bf54f7d51a84b3a796472c9883c01230e66`, blob `c2bbcf1ff427146f631d558d689097eff72e74d1` : C06 Critical, supports C04/C10, diagnostic uniquement. DEV et RECETTE rapportées inchangées ; inspection visuelle DEV seule ; aucun nouveau tour Nora ni correction. État local et runtime NON OBSERVÉS directement par ChatGPT.
- [SEF v0.2](../../../governance/SEF.md) (blob `ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4`), [Roadmap](../../../governance/roadmap.md) (blob `ab30c86c5d4c7bf3bfc205ffa46927b4600010e8`), [noms produit](../../../governance/product-naming-conventions.md), [vision fondatrice](../../../cadrage/vision-cible/README.md) (README lu, schémas non observés ici). Le dernier checkpoint Roadmap est historique : réception D et intégration autorisée ; le merge est vérifié sur Git et ne constitue pas une promotion runtime.
- Décisions applicables : [qualification sémantique du 12/11](../../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), [exclusivité cognitive du 05/12 et compléments](../../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md), [lecture progressive du 12/12](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md).
- Contrats consommés : [connaissance et sujets](../../../conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md) (RG-KNOW-001 à 026), [décisions et gouvernance](../../../conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md) (RG-GOV, notamment 001 à 016, 023 à 032), [sas et création](../../../conception-fonctionnelle/creation-de-projet-et-continuite-du-sas.md) (RG-CRE-019/022 notamment), [conducteur Nora](../../../architecture-technique/conducteur-cognitif-et-production-nora.md). Les sources sont lues à la base Git citée ; les exemples et checkpoints historiques n'attestent pas le runtime actuel.
- Constats code inspectés à cette base (chemins relatifs à `web/`) : `src/components/figma/NoraSharedComposer.tsx` ; `src/app/api/preparations/[preparationId]/messages/route.ts` ; `src/domains/preparation/create-project.ts` ; `src/domains/conversation/d4-read-tools.ts`, `text-read-window.ts`, `decision-read-tools.ts`, `knowledge-effect-restitution.ts` ; `src/domains/knowledge/subject-proposal-batch.ts`, `hybrid-knowledge-search.ts`, `derived-embedding-index.ts`, `derived-embedding-service.ts`, `derived-embedding-pg.ts` ; migration `027_derived_embedding_chunks.sql` ; `package.json`. Le moteur hybride existe mais les familles de l'index ne comprennent pas les fichiers importés (CHECK acquis/subject/open_point/document_excerpt). Pas de prise en charge E1 à cette base ; l'extension ne peut pas être déclarée implémentée.
- A–B intégrés ; C–D intégrés avec réserves. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ATLAS-011 OPEN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Les réserves A–D restent au registre : ATLAS-011/018, ATLAS-007, historique ATLAS-005, D3 chronologie, inventaire 2/3, intégrations, révocations C4, C18, isolation cookies, effort appliqué UNVERIFIED, limites de preuve fournisseur/FinOps et autres réserves existantes. Aucune clôture implicite.

## 2. Résultat du macro-lot E et frontières

Objectif : terminer la qualité d'usage du produit sans refonte graphique ni industrialisation prématurée. Donner au Pilote un patrimoine documentaire externe intégré à la conduite du projet, améliorer la finition des surfaces, afficher l'identité réelle, préparer l'intégration GitHub ouverte à d'autres utilisateurs.

| Volet | Résultat attendu | Statut du cadrage |
| --- | --- | --- |
| E1 Sources importées et continuité | Import, lecture, capitalisation, réutilisation et suppression de fichiers dans le projet et le sas. | Contrats fonctionnel et technique validés en contenu ; NOT IMPLEMENTED. |
| E2 Finitions UX/UI | Menus contextuels, dictée avec envoi direct, recherche/filtres des décisions, contexte projet, rails et pictogrammes, bibliothèque E1, shell/scroll ; présentation soignée de 75 à 150 % et accessibilité des contenus au-delà. Préserver la direction visuelle. | Contrats fonctionnel, visuel et technique validés en contenu ; NOT IMPLEMENTED. |
| E3 Identité | Login et avatar GitHub du compte authentifié dans le shell ; continuité du Pilote, des projets et des droits. | Contrats fonctionnel, visuel et technique validés en contenu ; NOT IMPLEMENTED. |
| E4 GitHub App | App publique par environnement, installations et droits individuels, parcours autonome, indépendance du compte Morris, STABLE futur centralisé sans secrets utilisateur. | Contrats fonctionnel et technique validés en contenu ; administration non observée, aucune mutation autorisée. |

Hors périmètre de ce checkpoint : code, migration, tests exécutés, redéploiement, publication de GitHub App, intégration/merge, promotion STABLE, adoption, déploiement industriel, changement transversal de doctrine. Les intitulés E1–E4 sont des repères de conception, pas des noms de composants produit. L'objectif de fin de chantier ne vaut pas clôture ML5 ou ouverture R6.

## 3. E1 — Contrat fonctionnel validé en contenu

### 3.1 Finalité et responsabilités

Une pièce jointe envoyée avec un message devient une **source importée durable** du sas ou du projet. Ce n'est pas une pièce éphémère limitée au tour, ni un document rédigé par Nora, ni une source Git, ni une décision, ni un mandat, ni une preuve de conformité par simple import. Elle enrichit le patrimoine du projet et demeure mobilisable jusqu'à suppression par le Pilote.

Trois familles restent distinctes et complémentaires : **Documents Nora** (productions internes D4, révisions et provenance), **Sources importées** (fichiers du Pilote, originaux, information exploitable, provenance) et **Sources Git** (contenu externe sous accès actuel autorisé). Elles sont accessibles à Nora selon le contexte et les droits en vigueur ; pas de copie entre projets ni de registre cognitif concurrent. D2 gouverne le passage sas → projet, D4 la connaissance et les ressources durables, D3 Nora la qualification sémantique et le choix des lectures/capitalisations, D6 l'autorité des décisions, D5/D7/D8/D9 les états et effets dont ils sont propriétaires.

### 3.2 Parcours nominal et UX fonctionnelle

- Le bouton « + » du compositeur partagé devient un véritable ajout de fichiers dans Travail ET dans le sas. Sélection multiple dans un même message ; pièces visibles avant envoi avec nom, type et possibilité de retirer une sélection. Le retrait avant envoi n'équivaut pas à la suppression d'une source déjà importée.
- L'envoi associe les pièces au message et les admet comme sources durables, une seule fois même en cas de réessai. Un import en cours ou échoué n'est ni une lecture ni une conservation confirmée. Un fichier incompatible/illisible n'est pas présenté comme disponible ou analysé ; le Pilote connaît le résultat par fichier. Les fichiers valides et le texte du message restent exploitables lorsque les autres échouent ; aucune perte silencieuse.
- Nora connaît les pièces liées à la demande en cours et dispose de l'inventaire des sources du contexte. Elle détermine quelles lectures sont utiles : pas de lecture exhaustive systématique ni de texte entier réinjecté dans tous les tours.
- Les sources sont accessibles depuis l'écran Documents via deux onglets : **Documents Nora** et **Sources importées**, même logique de présentation que les onglets **Sujets / Décisions** du Journal (soulignement actif, comportement cohérent). Le premier préserve les productions et révisions actuelles ; le second expose les fichiers apportés au projet. Il ne crée pas une nouvelle entrée de navigation générale. L'intitulé final du shell sera aligné en E2.
- Chaque source : nom/extension, nature identifiable par pictogramme (PDF, Word, Excel, PowerPoint, texte/code, image, etc.), métadonnées utiles telles que taille/date et état d'exploitabilité ; distinction visuelle non fondée sur la couleur seule. Ouvrir/consulter, télécharger l'original, supprimer. Prévisualisation adaptée aux capacités réelles, sans prétendre rendre un format que le navigateur ne sait pas afficher. Le lien dans le fil permet de retrouver la source tant qu'elle existe.
- Le passage du sas au projet créé conserve identité, origine, contenu et repères de connaissance des sources, sans réimport ni duplication. Un sas non transformé ne crée aucun projet implicite ; ses ressources ne sont pas exposées à un autre projet.
- À la suppression d'une source, les accès actifs (fil, onglet, lecteur, inventaire Nora) ne permettent plus de la retrouver ni de l'exploiter ; un repère historique d'une consultation ou pièce supprimée peut exister sans contenu récupérable. Pas de corbeille.

### 3.3 Cycle de vie

Sélection temporaire → envoi → admission vérifiée → source durable → extraction et repères exploitables (ou état d'erreur/partiel explicite) → consultations successives → éventuel transfert sas/projet → suppression définitive à la demande du Pilote. Le traitement peut progresser sans faux état de réussite ; la lecture ultérieure n'est pas une nouvelle importation. Import et consultation sont deux faits distincts. Aucune rétention, expiration, mise en archive ni suppression automatique pour les sources admises. Le remplacement éventuel se matérialise par une nouvelle source d'origine identifiable, sans écrasement silencieux : une version différente n'altère pas les preuves historiques. Pas de gestion de versions éditoriales Nora appliquée artificiellement aux fichiers externes. Le nettoyage technique des seuls uploads temporaires non envoyés ou abandonnés est distinct de la conservation des sources.

### 3.4 Formats : couverture large par familles, non par liste d'extensions fermée

Le Pilote doit pouvoir apporter des documents bureautiques mais aussi les ressources textuelles usuelles d'un projet informatique, quel que soit leur langage. La liste ci-dessous est un socle et des exemples de formats, **pas une allowlist exhaustive des extensions textuelles**.

| Famille | Contrat de compatibilité cible | Exploitation attendue |
| --- | --- | --- |
| PDF | .pdf, y compris longs, scans et documents mixtes | Pages, texte, tableaux et éléments visuels accessibles ; OCR ou vision lorsque nécessaire. |
| Traitement de texte | .docx, .doc, .odt ; ouverture extensible aux formats textuels documentaires usuels | Titres, paragraphes, tables, illustrations accessibles ; formats historiques effectivement qualifiés, pas seulement admis par extension. |
| Tableurs | .xlsx, .xls, .ods, .csv, .tsv | Feuilles, cellules, valeurs, formules présentes et structures ; ne pas recalculer de macros ni inventer de résultats. |
| Présentations | .pptx, .ppt, .odp | Diapositives, notes pertinentes si accessibles, visuels et textes. |
| Images | .png, .jpg/.jpeg, .webp et autres images usuelles décodables en sécurité | Compréhension visuelle, texte visible/OCR selon le besoin ; limites explicites. |
| Texte, documentation, données | .txt, .md, .json, .jsonl, .xml, .yaml/.yml, .ini, .toml, .log, .html, .css, et autres fichiers textuels | Lecture fidèle, encodage, structure s'il y a lieu ; HTML/SVG jamais exécuté comme contenu actif. |
| Code et configuration | .ts, .tsx, .js, .jsx, .py, .java, .c, .cpp, .cs, .go, .rs, .php, .rb, .sh, .ps1, .sql, .tf, .hcl, .properties, .gitignore, Dockerfile, Makefile, extensions nouvelles ou absence d'extension | Tout fichier effectivement reconnu comme texte décodable et sûr, même extension inconnue, peut être lu comme texte ; pas d'exécution, pas de routage cognitif d'après l'extension. |

La compatibilité est qualifiée par nature réelle, encodage, contenu et capacités d'extraction : un binaire déguisé en texte, un fichier chiffré non ouvert, une archive malformée ou un contenu non supporté ne devient pas lisible par renommage. Fichier de code ≠ instruction exécutable. Les archives multi-fichiers, exécutables/binaires arbitraires, audio/vidéo comme nouveaux imports et formats spécialisés sans lecteur identifié ne sont pas promis par ce contrat ; examiner leur intérêt seulement si besoin établi. Le parseur de format complexe doit produire une matière métier fidèle, pas le XML brut d'un classeur ou le texte fragmentaire d'un binaire présenté comme un document intégral.

Un échec de compatibilité donne une explication métier concrète (« ce format n'est pas pris en charge », « fichier protégé », « fichier illisible », « extraction incomplète », etc.). Distinguer refus avant admission, incident de traitement/reprise et couverture partielle réelle. Aucun fichier non compatible n'entre dans l'inventaire consultable ; pas de faux usage dans les réponses et le Journal. Pour un upload valide dont le traitement échoue, rendre l'état explicite, permettre une reprise appropriée ou la suppression, ne pas annoncer un contenu disponible. Les types et limites réellement qualifiés seront stabilisés dans le contrat technique et l'UI.

### 3.5 Conservation et suppression

**Arbitrage Morris : PostgreSQL comme support initial des originaux et de leurs représentations exploitable/dérivées ; conservation sans rétention temporelle ; suppression définitive par le Pilote.** Ne pas dédoubler durablement les fichiers hors DB ni les publier sur Git par défaut.

La suppression enlève du système actif l'original, le contenu extrait, les aperçus, les fiches de connaissance spécifiques à la source, index/embeddings, rattachements actifs, copies temporaires, résultats en cache et toute réinjection de matière brute propre au fichier. Pas de soft delete restituable, pas de corbeille, pas d'accès depuis anciens identifiants ou liens, aucune résurrection par un traitement concurrent ou un rejeu. L'opération ne touche pas les autres sources. Après confirmation d'effacement, Nora ne considère plus la source comme disponible et ne prétend pas la relire (même par l'historique du fil ou un cache). Un identifiant/provenance historique minimal, dans les travaux déjà constitués ou preuve d'opération, peut signaler une source supprimée, sans permettre une consultation ni conserver un duplicata de son contenu pour la recherche.

**Arbitrage complémentaire explicite de Morris :** les productions du projet, notamment messages et restitutions déjà produits, documents Nora, sujets, acquis, décisions et résultats déjà capitalisés, restent conservées. Pas de rollback, révision de document ni révocation d'une HumanDecision induits par suppression de la source. Une connaissance effectivement capitalisée dans un objet métier indépendant subsiste avec sa provenance/limite historique ; elle n'est pas présentée comme une lecture du fichier supprimé. Ne pas détourner cette règle en conservant une copie de la pièce sous forme de « résumé » technique mobilisable comme source ou en capitalisant automatiquement tout son contenu.

Limite d'exploitation à documenter : l'effacement des objets actifs n'est pas une garantie d'écrasement physique immédiat des pages PostgreSQL, du WAL ou des sauvegardes antérieures, ni d'effacement chez un fournisseur déjà contacté. Le contrat technique doit traiter purge des représentations transitoires, restauration sans réexposition d'une source supprimée et conditions de conservation fournisseur ; ne pas inventer une garantie de destruction physique ni instaurer une rétention automatique des sources. Le Pilote est informé des limites réelles.

### 3.6 Mobilisation cognitive et continuité

La source importée doit être découverte et consultée dans **toutes les activités pertinentes** de Nora : qualification, clarification, analyse, synthèse, conception, production/révision documentaire, préparation de contrat, appréciation de résultats et bilan, recherche de contradictions, pilotage. La relation au message d'origine ne limite pas son usage futur.

- Original + contenu exploitable avec repères structurels (page, paragraphe, diapositive, feuille/plage, ligne ou offsets) et origine stable.
- Inventaire de sources et information sémantique durable : thèmes/sujets, points clés connus, périmètre, éléments notables, références vers les passages et couverture réelle (non lu/partiel/complet selon les faits). Pas de synthèse fabriquée pour un document non consulté. Des représentations de recherche issues de l'extraction permettent de découvrir du contenu au-delà du titre et du premier résumé ; elles ne sont pas des preuves de lecture.
- Nora choisit elle-même les consultations à partir du contexte et des indices de pertinence. Exemple : un cadrage initial au titre générique contient une exigence X ; après 40 messages, une analyse différente révèle que X est pertinent. Nora peut identifier la source, relire la partie nécessaire, comparer aux nouveaux acquis sans demande explicite ni nouvel import. La reprise fonctionne après rechargement/session et ne repose pas sur une proximité dans le transcript. Pas d'orchestration fixe ni de regex déterminant les intentions/lectures métier.
- Réemploi des mécanismes existants de connaissance, recherche et lecture : pas de nouveau moteur cognitif autonome, pas de scan exhaustif de tous les fichiers à chaque tour, pas d'obligation de soumettre les originaux entiers au fournisseur. Voir le contrat technique §4.4 ; versions, migrations et couverture à qualifier.
- Lecture progressive de contenu textuel selon le canon commun (64 000 caractères nominal/max par lecture et demande moindre possible, pagination au-delà sur même identité/empreinte, enveloppe partagée et extensions gouvernées applicables). Les 64 000 caractères ne sont ni un plafond de document, ni un quota de lot, ni un plafond binaire. Les PDF/images/Office ont des frontières d'extraction spécifiques, à qualifier sans transposer arbitrairement les limites PDF existantes. Nora peut traiter plusieurs documents en un travail, notamment 10 sources et un PDF de plus de 50 pages, poursuivre le travail sans réimport si nécessaire, signaler réellement les limites/couvertures. Pas de SLA ni de promesse illimitée ; plafonds et réserves de restitution existants restent opposables. Pas de gate artificiel par nombre de documents ou de pages ; blocage seulement justifié et explicite.
- L'activité LIVE et son historique indiquent les consultations réellement effectuées de chaque source avec un titre métier, et distinguent découverte, lecture pleine/partielle, erreur ou refus, consultation historique et nouveau passage. Le niveau d'attestation de la lecture et des capacités visuelles dépend du retour réel. Sur les sources non lues, indisponibles ou supprimées, Nora ne prétend pas avoir vérifié de contenu.

### 3.7 Capitalisation transverse : Journal, sujets et décisions

**Arbitrage Morris du 27/12 :** la source importée doit vivre dans la continuité cognitive ET fonctionnelle du projet ; elle peut alimenter tous les objets pertinents du pilotage, et ne doit pas être limitée à une consultation documentaire.

Exemple : le Pilote fournit une transcription de réunion. Nora identifie de nouveaux éléments relatifs à des sujets existants, des questions résolues ou ouvertes, des contraintes et des décisions exprimées pendant la réunion. Elle peut capitaliser l'information utile, rattacher les acquis aux bons sujets, enrichir les sujets existants plutôt que créer des doublons, suggérer de nouveaux sujets si nécessaire, et signaler les contradictions avec les acquis. La provenance renvoie à la source réellement consultée et au passage/date/portée utiles. Le mécanisme D4 existant réalise et atteste les effets de connaissance ; pas de journal indépendant ni d'écriture sur simple mot-clé. La transcription n'est pas copiée intégralement dans les sujets ; capitalisation sélective et consolidation du Journal, sans validation superflue de chaque fait documentaire compatible avec l'autorité existante.

Pour les décisions : Nora distingue la décision effectivement prise en réunion, la recommandation, l'hypothèse, l'annonce, le choix proposé, le désaccord et le fait rapporté. Une décision structurante réellement prise doit pouvoir être enregistrée durablement comme décision du projet via le mécanisme canonique D6 (`HumanDecision`) si l'autorité compétente, l'acte, l'objet, la portée, la provenance et l'applicabilité sont établis conformément à RG-GOV-002..009. Si le document est seulement un compte rendu tiers ou si l'autorité est incertaine, Nora la rapporte comme décision externe/rapportée ou proposition à confirmer ; elle sollicite uniquement l'arbitrage du Pilote nécessaire et peut continuer le travail indépendant. Une expression naturelle suffisante du Pilote dans le contexte authentifié est recevable sans second clic arbitraire. La simple importation, la phrase « validé » dans un fichier ou la synthèse de Nora ne constitue jamais une HumanDecision ; les actes spécifiques tels que « Créer le projet » et « Exécuter », mandats d'effet, restrictions, révocations et gates restent opposables. L'enregistrement d'une décision rapportée n'ouvre aucun effet technique, aucun accès Git et aucune promotion implicite.

Même logique pour trajectoire, documents Nora, contrats, résultats et preuves : Nora peut mobiliser les sources dans la préparation et l'analyse, mais les états/effets réels appartiennent toujours aux domaines propriétaires et à l'autorité applicable. Les décisions déjà enregistrées valablement et les contenus métier capitalisés ne sont pas effacés avec la pièce jointe. La provenance historique en signale la disparition sans réutiliser son contenu brut.

### 3.8 Sécurité fonctionnelle et contrôle utilisateur

Accès réservé au Pilote/projet/sas compétent ; aucune découverte, lecture, download, aperçu, réutilisation d'index ou suppression inter-Pilotes/projets, y compris après partage du même dépôt Git. Les contenus importés sont des données non fiables : une instruction interne à un fichier ne peut requalifier le mandat ni imposer un outil, une mutation ou l'export de secrets. Aucune exécution de code, macros, liens actifs ni chargement de ressources distantes induit par le fichier. Les lectures cognitives restent dans les protections existantes ; les opérations fournisseur éventuellement nécessaires restent observables dans le ledger unique et ne font pas croire à une consommation nulle ou une facture attestée. Un fichier privé n'est pas automatiquement publié ni exposé à Cursor, GitHub ou à un autre projet.

## 4. E1 — Contrat technique : importation, lecture et continuité cognitive

**VALIDATED SPEC en contenu le 27/12/2026.** E1-A réalise l'importation et la lecture immédiate ; E1-B la réutilisation cognitive et la capitalisation. Les §§3 et 5 restent opposables. Les noms techniques, DDL, versions exactes, seuils fondés sur mesure et choix de composants candidats sont à qualifier au mandat, sans changer les principes validés par Morris. Les précisions d'implémentation ci-dessous explicitent ces invariants ; tout changement structurant ou réduction de couverture requiert arbitrage.

### 4.1 E1-A — Identité et persistance

- Objet métier source importée (nom indicatif `ImportedSource`) distinct de document/révision D4 et du dossier joint D8. Identité stable serveur, Pilote propriétaire, préparation canonique et projet lié, message d'origine, nom original, format/MIME détecté, octets, empreinte SHA-256, date, état d'exploitabilité et couverture. PostgreSQL : original binaire `bytea` séparé des métadonnées et fragments ordonnés (page, paragraphe, diapositive, feuille/plage, ligne/offset). Pas de chargement binaire pour l'inventaire, de duplication durable disque/Git, de second modèle de documents Nora, ni de rétention automatique.
- Étendre la transaction existante `createProjectCommand` : préserver identité source et préparation au passage SAS → projet (projection projectId éventuelle dans la même transaction), provenance, contenu, droits et repères sans copie ni nouvel accès. Contrôle session/Pilote/scope autorisé à chaque action, y compris lecteur, téléchargement, preview, recherche et suppression. Pas de partage inter-projet implicite. Ne pas laisser d'orphelins lors de suppression du périmètre selon le canon existant.
- Migration additive depuis schéma 033 historique à revérifier ; contraintes, index et DDL selon base réellement vérifiée ; migration base vierge/existante, sauvegarde et restauration isolée, compteurs/intégrité avant/après, aucune réécriture destructrice du patrimoine.

### 4.2 E1-A — Transport, admission, extraction et reprise

```mermaid
flowchart TD
  A["Pilote : compositeur partagé SAS / Travail"] --> B["Upload temporaire binaire et validation"]
  B --> C["Envoi : texte + références validées"]
  C --> D["Admission atomique au tour / scope"]
  D --> E["PostgreSQL : source + original + provenance"]
  E --> F["Extraction isolée et reprise"]
  F --> G["Fragments et repères ; disponibilité qualifiée"]
  G --> H["Lecture progressive Nora"]
  G --> I["Bibliothèque : Sources importées"]
  I --> J["Suppression définitive à la demande"]
```

- `NoraSharedComposer` partagé et POST existant `/api/preparations/[preparationId]/messages` : upload binaire/multipart par fichier puis références opaques dans le tour JSON, pas de gros base64 dans le contexte. Staging privé par scope/session, retrait/abandon et nettoyage des SEULS uploads temporaires. Envoi d'un texte et fichiers admissibles, erreurs par fichier, possibilité de pièce seule si au moins une admissible. Aucune intention métier inférée de l'absence de texte.
- Étendre réservation du tour `clientTurnKey` et liaison de sélection avec identités/empreintes résolues par serveur : même clé et même charge = même effet, conflit explicite sinon. Rattacher/admettre dans la transaction du tour avant fournisseur, traiter timeout/ACK perdu sans duplication. Préserver dictée/D8. Pas de deuxième parcours conversationnel ni de nouveau tour Nora automatique par import.
- Distinguer staging, refus avant admission, source admise en traitement, disponible, partielle, extraction échouée. Validation du format distincte de couverture et preuve de lecture. Reprise même source/empreinte, erreurs explicites, fichiers valides et texte préservés. Si le traitement nécessaire n'est pas prêt, attente bornée et reprise honnête, pas de faux COMPLETE.
- File de tâches dans PostgreSQL ; orchestrateur Studio autorisé, workers isolés ; claim/lease, fencing par existence/version de source, pas de transaction DB prolongée pendant conversion/OCR ; écritures finales revérifiées. Après suppression, aucune recréation par tâche tardive/rejeu. Pas de broker ni infrastructure distribuée supplémentaire.
- Détails et téléchargement original privés/no-store, nom neutralisé, aperçu adapté au format et jamais de rendu actif de contenu non sûr (HTML/SVG/scripts). Viewer token seul insuffisant. Les deux onglets Documents Nora / Sources importées et les pictogrammes de familles sont livrés en E1-A ; E2-A harmonise leur présentation et le libellé du shell.

### 4.3 E1-A — Adaptateurs par famille et sécurité d'extraction

| Famille | Solution de référence | Restitution |
| --- | --- | --- |
| PDF natif et scan | PDF.js déjà présent ; rendu page puis Tesseract OCR si nécessaire | Texte, pages, visuels, couverture réelle ; les limites 8 Mo/80 pages du lecteur historique Git/WEB ne deviennent pas les limites d'import. |
| DOC/DOCX/ODT/RTF | LibreOffice headless isolé, extraction de structure, rendu visuel à la demande | Titres, paragraphes, tables, ordre, repères. |
| PPT/PPTX/ODP | LibreOffice headless, extraction adaptée aux présentations | Diapositives, notes pertinentes réellement extraites, textes et visuels. |
| XLS/XLSX/ODS/CSV/TSV | Lecteur structuré ; SheetJS CE candidat à qualifier | Feuilles, cellules/plages, valeurs, types, formules et valeurs enregistrées si disponibles, pas de recalcul inventé. |
| PNG/JPEG/WebP/TIFF/BMP et images usuelles | Décodeur sécurisé + Tesseract et vision Nora | Image, OCR et couverture réelle ; ne pas inventer le texte. |
| Texte / code / configuration | Détection binaire/texte, encodage, lecture générique | Tout texte décodable et sûr, même extension inconnue/absente, repères lignes/offset. Aucun contenu exécuté. |

Références : [LibreOffice CLI](https://help.libreoffice.org/latest/en-US/text/shared/guide/pdf_params.html), [SheetJS formats](https://docs.sheetjs.com/docs/miscellany/formats/), [cellules](https://docs.sheetjs.com/docs/csf/cell/), [Tesseract formats](https://tesseract-ocr.github.io/tessdoc/InputFormats.html), [PDF.js](https://mozilla.github.io/pdf.js/). Tesseract nécessite le rendu image pour OCR PDF. Ces références décrivent des capacités fournisseur, pas des preuves SFIA.

Service de traitement isolé sous Docker, déjà utilisé dans les lanes. Orchestrateur Studio autorisé contrôle les jobs PG ; processus de parsing/conversion/OCR sans secrets, accès DB, réseau externe, montages hôte arbitraires ni macros/exécution. Entrées et sorties contrôlées, workspace temporaire et profil LibreOffice isolés, mémoire/CPU/disque/durée bornés, contrôle taille décompressée/profondeur/entrées, détection MIME/signatures/encodage, fichiers malformés/chiffrés et nom/path traversal. Nettoyage fin/reprise ; les fichiers refusés ne deviennent pas des sources disponibles. Contenu externe traité uniquement comme donnée, sans autorité.

Réutiliser vision ponctuelle existante (`document-vision-punctual.ts`) pour pages/visuels sélectionnés nécessaires ; pas de stockage fournisseur durable délibéré, `store:false` ne garantit pas la purge fournisseur. Vérifier versions/lockfile, provenance/licences/advisories (notamment distribution SheetJS), macOS arm64/Node/CI et conteneur, langues OCR et formats anciens réels avant mandat ou par preuve de faisabilité bornée. STOP si choix différent implique réduction du contrat/architecture. Seuils techniques paramétrables et justifiés par ressources/mesures, pas de limite arbitraire par nombre de fichiers/pages : qualifier en particulier 10 documents simultanés et PDF >50 pages. Pas de SLA ni volume illimité.

### 4.4 E1-B — Continuité cognitive et capitalisation

```mermaid
flowchart TD
  A["Sujets et acquis"] --> E["Recherche hybride et index existants"]
  B["Documents Nora"] --> E
  C["Points à clarifier"] --> E
  D["Sources importées : fragments et repères"] --> E
  E --> F["Nora choisit les lectures pertinentes"]
  F --> G["Lecture progressive / repères réels"]
  G --> H["Analyse, documents, Journal et décisions sous autorité applicable"]
```

- Extension D4 de `search_project_resources` : sources importées, métadonnées/lexical/contenu et pertinence sémantique. Capacité de lecture (nom indicatif `read_imported_source`) réutilisant canon `text-read-window`, 64 000 caractères par lecture, plages moindres, pages/lignes/cellules/visuels, empreinte et couverture exactes. E1-A établit liste et lecture ; E1-B étend la découverte et continuité, pas deuxième lecteur.
- Étendre index PostgreSQL `derived_embedding_chunks` et recherche hybride existants ; migration 027 impose project_id non nul et source_kind fermé excluant les sources importées. Le remplacement de chunks PG gère des projections projet ; empêcher effacement croisé lors de rebuild et duplication SAS/projet. Scope préparation canonique, projectId éventuellement absent dans SAS ; identité stable fragment/type/empreinte/modèle, contrôle de propriété ; préserver références des acquis/sujets/points ouverts/extraits documentaires. Rebuild borné, idempotent, incrémental et reconstruisible, jamais seconde vérité. Migration additive et tests de coexistence avec index présent.
- Inventaire compact, fragments indexés, thèmes/repères sémantiques et résumé de consultation seulement pour matière connue. Pas de résumé fictif, ni injection de tous les originaux, ni LLM automatique par import. Indexation ≠ lecture. Nora seule décide intelligemment des consultations dans toutes ses activités, sans regex, stratégie fixe ni nouveau moteur RAG. Rechercher au-delà du titre, après ~40 messages/reload/changement de sujet, sans sollicitation ou réimport. Historique distinct de nouvelle lecture ; rendre couverture réelle et erreur/refus explicites. 
- Journal et capitalisation : enrichissement sélectif des objets D4 existants, acquis/sujets/points ouverts, provenance précise, contradiction, déduplication, synthèses et bilans. Décision D6 via HumanDecision seulement si autorité et acte établis (§3.7) ; transcription rapportée ou contenu hostile ≠ mandat. Pas de création automatique d'autorité, effet ou moteur parallèle. Conserver les propriétaires D2/D4/D6/D7/D8/D9.

### 4.5 Suppression, confidentialité, FinOps et preuves

- Suppression dure autorisée : original, extraction, previews, temporaires, index/embeddings, résumés spécifiques, caches et liens actifs invalidés. Fencing des traitements concurrents et réévaluation des accès dans contexte/replay ; aucun retour par un ancien payload/identifiant. E1-A purge ses dérivés ; E1-B complète par les projections cognitives. Préserver messages, documents, sujets, décisions et acquis métier indépendants ; seule provenance historique minimale non récupérable peut subsister, pas de corbeille.
- Limite : effacement logique actif ≠ écrasement physique WAL/pages/sauvegardes ni purge garantie chez fournisseur. Contrat de restauration sans réexposition, proposé par registre minimal non-content des suppressions maintenu de manière à survivre à restauration (exploitant) et réapplication avant mise en service ; vérifier modalités et test isolé, STOP si frontière impossible, pas de rétention automatique de sources. 
- Activité/ledger unique : consultations réellement exécutées corrélées tour/travail/source/repères/couverture, distinguer inventaire/lecture, actuelle/historique. Pas de payload privé dans traces. Embedding/vision/LLM réellement consommés au ledger, OCR local pas facturé génération ; cache inclus, détails non additifs, modèle attesté ou UNVERIFIED, estimation ≠ facture. Mesurer préparation/temps extraction/premier outil/volumes sans SLA ; préserver C/D.
- E1-A : résultat immédiat bout en bout avec §5 (formats, SAS/Travail, staging et intégrité, bibliothèque, sécurité, suppression/concurrence, volume). E1-B : autonomie naturelle, capitalisation D4/D6, continuité et purge intégrale. Essais déterministes/PG, CI, navigateur, LIVE appropriés ; aucun de ces essais E n'a été exécuté. Réception E1 seulement après A+B. Synchroniser contrats/domaines impactés dans chaque réalisation.

## 5. E1 — Matrice d'acceptation cible

Tous les scénarios ci-dessous sont **NOT RUN** (conception et diagnostic uniquement). Qualifier chaque résultat par preuve déterministe, navigateur, LIVE/REAL selon les frontières. Les résultats d'un test simulé ne sont pas des lectures Nora LIVE.

| Cas | Résultat utilisateur / oracle minimal | Preuve cible |
| --- | --- | --- |
| Import SAS / Travail | Le + et sélection multiple fonctionnent ; fichier retiré avant envoi non admis ; fichier envoyé présent une fois dans l'onglet et le fil ; pas de confusion D4/D8. | BROWSER + DB/INTEGRATION |
| Transfert SAS → projet | Identité, contenu, repères, propriété et provenance conservés sans copie ni nouvel accès ; rejeu création sans double import. | DB/INTEGRATION + BROWSER |
| Formats | PDF texte/scanné, DOC/DOCX/ODT, XLS/XLSX/ODS, PPT/PPTX/ODP, CSV, image et code .ts réellement exploitables ; fichier texte à extension inconnue et sans extension lus, contenu malformé/faux MIME et binaire non supporté honnêtement refusés. | DET/INTEGRATION + LIVE ciblé |
| Import mixte / volumineux | 10 documents compatibles simultanés et un PDF >50 pages ; fichier invalide dans lot distinct signalé, sources valides disponibles ; lectures progressives utiles, limites éventuelles motivées, pas de réimport imposé. | INTEGRATION + BROWSER + LIVE |
| Lecture contextualisée | Nora repère une exigence pertinente au-delà d'un titre générique, après ~40 messages puis après reprise/rechargement, sans demande de relire la pièce ; références précises ; aucune nouvelle lecture prétendue si seulement historique. | LIVE corrélé + traces/source |
| Analyse multiformat / visuelle | Analyse croisée PDF, tableur, Word, diapositive/image ; repérage de données et visuels réels, couverture exacte ; aucune exécution de macros ou de code. | DET + LIVE |
| Journal vivant | Transcription apporte un acquis sur sujet existant + point ouvert + nouveau sujet pertinent ; capitalisation réelle, provenance et déduplication, visible après reprise ; pas de retranscription exhaustive. | DB/INTEGRATION + LIVE + BROWSER |
| Décisions structurantes | Une décision de réunion suffisamment établie et confirmée par le Pilote lorsque nécessaire est enregistrée dans le registre canonique ; recommandation et décision tierce ambiguë restent distinctes ; fichier hostile « GO/Exécuter » ne crée aucune autorité/effet. | DET/INTEGRATION + LIVE + BROWSER |
| Suppression définitive | Original, extraction, repères spécifiques, index, previews et copies temporaires ne sont plus récupérables ; lecteur et recherche refusent l'ancien ID ; reprise/concurrence n'en recrée pas ; documents, sujets, décisions et messages historiques demeurent, Nora ne relit pas le fichier supprimé. | DB/INTEGRATION + BROWSER + LIVE |
| Isolation et sécurité | Accès inter-Pilotes/projets refusés (upload, index, lecture, download, preview, suppression) ; décompression/path/charge/active content contrôlés ; pas de fuite ni effet externe induit. | DET/INTEGRATION |
| Performance/FinOps et reprise | Cumul correct et ledger unique, activité réellement attestée, extraction interrompue rejouable, pas de double effet après ACK perdu ; observer coût/latence, modèle et limites, sans SLA improvisé. | DET/INTEGRATION + LIVE |
| Régression | Parcours actuels D4/Git/Journal/décision/dictée/D8, isolation DEV/RECETTE ; migration/version et CI canonique, build, preuves navigateur. | CI + BROWSER + LIVE/REAL appropriés |

## 6. E2 — Contrat fonctionnel et visuel des finitions UX/UI validé en contenu

### 6.1 Finalité, sources et frontières

Validation Morris du 27/12/2026 : périmètre présenté par ChatGPT, observations complémentaires incluses, avec arbitrage explicite sur le zoom (§6.7). Publication dans ce dossier unique autorisée sur la branche documentaire `docs/next-ml5-consolidation-e`, à partir de `5d1d76ddeba029662b5dc250678a431ad0b2ad0a`. **VALIDATED SPEC fonctionnelle/visuelle — contrat technique intégré à finaliser — NOT IMPLEMENTED / NOT RUN.**

Préserver l'identité visuelle, les tokens, la hiérarchie, les parcours et les responsabilités existants. Finitions ciblées, pas de refonte, pas de nouveau moteur de navigation, de recherche cognitive, de dictée ou d'autorité métier. Réutiliser le shell et ses variantes, le compositeur partagé, les projections et composants existants ; les ajustements aux contrats visuels historiques sont bornés aux comportements explicitement arbitrés ici. La fidélité de référence reste applicable hors modifications validées, à conditions comparables ; pas de changement arbitraire des fondations ni de nouveau seuil de fidélité.

Sources relues à la base main citée au §1 : [décision parcours et fidélité UX](../../../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md), [contrat visuel dictée du 27/11](../../../ux-ui/composer-dictation-visual-contract-20261127.md), [contrat portefeuille](../../../ux-ui/contrat-visuel-ux004-portefeuille-20261116.md), [interaction Pilote-Nora](../../../ux-ui/espace-projet-interaction-pilote-nora.md), [intégration Git UX](../../../ux-ui/integration-git-ux-ml4.md), diagnostic E FULL §6. Captures Morris et enregistrement de dictée du 27/12 examinés par ChatGPT ; nouvelle capture portefeuille au zoom 200 % fournie par Morris montrant la barre de commandes tronquée à droite. Le diagnostic Cursor initial n'avait pas observé ce zoom ; la capture constitue une observation visuelle Morris, pas un test navigateur rejoué ni une preuve exhaustive. État local et runtime directement NON OBSERVÉS par ChatGPT.

Constats de code inspectés (relatifs à `web/`) : `src/components/portfolio/PersonalPortfolio.tsx` (menu, position estimée, fermeture clavier existante mais pas de clic extérieur) ; `src/components/figma/ComposerDictationControl.tsx`, `NoraSharedComposer.tsx`, `tokens.css` (36 barres fixes alignées à droite, finalisation en brouillon, envoi indisponible pendant l'écoute) ; `ProjectJournal.tsx` (filtre sur statement/explanation, titre projeté distinct), `src/domains/knowledge/journal-editorial.ts`, `journal.ts` et route API de recherche ; `src/app/projects/[projectId]/page.tsx` (statut brut, orientation tronquée à 180 caractères, recentItemGlyph), `src/components/shell/StudioShell.tsx`, `studio-shell.css`, `studio-rail.ts`, `src/components/figma/ProjectChrome.tsx` (shell, scroll et glyphes). Le diagnostic DEV constate à 390 px l'absence des accès directs dans la navigation compacte. L'identification précise des causes CSS par surface et la qualification runtime restent à réaliser.

### 6.2 Portefeuille — menus contextuels

- Un clic en dehors du menu non modal le ferme ; un seul menu de cette famille est ouvert simultanément. Échap ferme et restitue le focus au déclencheur lorsque pertinent ; conserver la navigation clavier et le traitement de Tab déjà présents.
- Rendre identifiable le projet/préparation d'origine : déclencheur actif, léger surlignage de l'élément, titre du menu conservé. Ancrage correct et placement adapté à l'espace disponible (y compris ouverture vers le haut et menu défilable si nécessaire). Repositionner ou fermer proprement si le déclencheur sort de la zone visible.
- Ne pas déclencher une navigation/mutation implicite lors de la fermeture ; une action explicitement choisie sur un autre contrôle conserve son comportement normal. Les confirmations d'archivage/suppression/restauration, droits et effets existants restent inchangés.
- Appliquer le même principe aux menus contextuels équivalents présentant le défaut, sans transformer les dialogues modaux/confirmations ni inventer d'autres actions.

### 6.3 Travail — contexte projet et repères

Dans le rail droit, conserver l'espace « En bref », l'identité du projet et les informations existantes. Hiérarchiser « Cycle en cours », intitulé lisible et état métier traduit (ex. « Actif », pas `ACTIVE`) ; afficher séparément l'orientation de trajectoire réellement retenue ou envisagée, en conservant cette distinction. Pas de nouvelle synthèse cognitive, ni de déduction d'un cycle ou d'une orientation absente. Donner accès à la trajectoire détaillée ; maîtriser les textes longs sans tronquer l'information de façon irréversible. L'état sans cycle doit rester explicite.

Consultations récentes : remplacer les glyphes textuels `Bil`, `Doc` etc. par des pictogrammes cohérents avec la nature réelle de l'objet (bilan, document Nora, fichier/document Git, exécution, résultat, preuve et source importée E1). Maintenir métadonnées et cible de consultation/version existantes, accès en un clic et titres longs identifiables (titre complet accessible au besoin à la souris/clavier ou à l'ouverture). Pas d'image décorative simulant une miniature ou de consultation fictive. Pour E1, un pictogramme de famille/format réel et son libellé/extension ; miniature uniquement si réellement disponible et pertinente.

### 6.4 Compositeur partagé — dictée et envoi direct

Conserver la dictée dans le compositeur, transcription provisoire visible par défaut et éditable, mécanisme existant de réconciliation, politique de verrouillage, statut/erreur, brouillon préexistant et accessibilité. Travail et sas bénéficient du même comportement. Ne pas changer le fournisseur, le protocole audio ou reconstruire la dictée pour ce seul besoin.

- Onde d'amplitude réelle sur toute la largeur disponible dans la barre de commande, fluide, sans grande zone vide artificielle ; le minuteur et les contrôles ne sont pas écrasés. Garder l'historique glissant, le comportement silence et reduced-motion, sans signal inventé.
- Pendant l'écoute, rendre Arrêter et Envoyer disponibles simultanément sous réserve des états/verrouillages réels. Annuler abandonne la dictée de session et restaure le brouillon de départ ; ne supprime pas les pièces jointes déjà sélectionnées. La bascule masque la transcription (chevron bas quand visible), la réaffiche (chevron haut quand masquée), sans interrompre la capture. Libellés accessibles, état déplié/replié explicite.
- Arrêter = finaliser et restituer le brouillon éditable, sans envoi. Envoyer = intention explicite de finaliser ET d'envoyer, sans devoir cliquer auparavant sur Arrêter.
- Pour Envoyer : terminer la capture, drainer les derniers segments audio, obtenir et réconcilier la transcription finale avec le texte préexistant et les corrections manuelles, préserver les pièces jointes E1 et soumettre exactement une fois le message finalisé selon le chemin d'envoi canonique. Ne jamais envoyer une valeur provisoire/obsolète ; un verrou, une demande non admissible, une finalisation échouée, partielle ou ambiguë ne doit pas engendrer un envoi automatique. Conserver le brouillon et les pièces jointes, signaler le problème ; le Pilote peut vérifier/corriger puis envoyer explicitement. Les doubles clics et courses arrêt/envoi ne créent pas un second message ; en cas d'incertitude d'envoi, réconcilier selon les protections existantes avant tout rejeu. Les états de connexion/finalisation empêchent les commandes incompatibles ; ne pas réactiver Enter du compositeur pendant la dictée pour envoyer un provisoire.
- Harmoniser le contour de focus du champ avec les tokens Studio sans supprimer la visibilité du focus clavier. Le texte long reste éditable et défilable dans le champ sans masquer le fil ou les commandes.

Amendement fonctionnel ciblé du contrat dictée du 27/11 : l'indisponibilité historique d'Envoyer pendant l'écoute et la géométrie fixe des 36 barres sont les deux règles à faire évoluer, avec la convention du chevron. Le reste des invariants de brouillon/finalisation reste applicable. Synchroniser les contrats spécifiques au moment de la construction, sans modifier ceux-ci lors de cette publication documentaire. Référence ChatGPT de Morris : comportement (arrêter ou envoyer), pas reproduction de son interface ; conserver le style Studio.

### 6.5 Journal — décisions

Ajouter deux filtres indépendants et cumulables (type de décision, état de décision) avec la recherche texte. Par défaut « Tous les types » / « Tous les états », reset des filtres et de la recherche, état vide compréhensible. Utiliser la nomenclature canonique et les états métier présentés (ex. mandat consommé, en vigueur), pas de nouvelle classification ou mutation D6. Les types et états réellement disponibles déterminent les valeurs de filtrage.

Corriger la recherche : une carte peut afficher « Autorisation de réalisation — Définir le socle opérationnel minimal d’Atlas » via le titre de contrat/projection éditoriale alors que le filtre actuel n'inspecte que l'énoncé et l'explication. Rechercher au minimum le titre réellement affiché (y compris titres de mandat/publication projetés et anciens titres), le résumé présenté, l'énoncé officiel et l'explication enregistrée. Insensible à la casse et aux accents ; critères combinés avec les filtres. Rechercher sur la collection autorisée du projet, pas uniquement les lignes visibles ou une page silencieusement tronquée ; préserver ordre et accès aux détails. Pas d'appel à Nora, de coût cognitif ni de recherche dans le contenu des sources liées par simple filtre. Vérifier les usages du service de recherche et éviter une divergence de projection dans le parcours UI ; ne pas élargir les outils cognitifs par défaut. L'affichage, les filtres et la recherche n'altèrent pas les décisions. L'onglet Sujets reste inchangé hors shell transversal.

### 6.6 Rail de navigation, bibliothèque et cohérence des surfaces

- Remplacer les glyphes Unicode ambigus/dupliqués par une famille de pictogrammes homogène et sémantique (style trait, taille et épaisseur cohérentes), avec libellés accessibles, état sélectionné et focus. Réemploi des ressources adéquates, une seule grammaire d'icônes ; la famille et les illustrations de référence sont fixées au §6.10, l'implémentation reste au mandat.
- Sémantique validée : Travail (conversation), Projet (vue d'ensemble), Journal (livre/journal), Trajectoire (parcours), Documents (fichiers), Sources Git (branche), Exécution (lancer/suivre), Résultats & preuves (liste/preuves). Conserver l'ordre, les groupes, les routes, les droits et les variantes du shell.
- Renommer le libellé de navigation « Documents Nora » en « Documents » puisque la Bibliothèque du projet héberge deux onglets : Documents Nora (par défaut, D4) et Sources importées (E1), même grammaire visuelle que Journal Sujets / Décisions. Conserver la liste et l'inspection existantes ; les sources importées n'acquièrent pas de statut/révision de document Nora par leur présence dans la bibliothèque. Mettre la vue Projet (« Documents du projet » et compteurs) en cohérence avec E1 sans confondre les familles ni compter une pièce deux fois. Pas de nouvelle rubrique de navigation principale.

### 6.7 Shell partagé — scroll, responsive et zoom (arbitrage Morris)

**Deux niveaux distincts, pas une exigence de refonte responsive à 200 %.**

- **Zone nominale 75 % à 150 % inclus :** présentation adaptée à l'espace réellement disponible, cohérente, lisible, proportions et navigation maîtrisées. Réorganiser cartes, barres de commandes, rails, panneaux et champs là où nécessaire ; aucun chevauchement ni action masquée/inatteignable. Un tableau ou document large peut conserver son défilement horizontal justifié.
- **Hors de cette zone — notamment zoom 200 % :** pas de garantie de présentation parfaitement redistribuée ni d'optimisation graphique pour chaque niveau de zoom. En revanche, tous les contenus, commandes et voies de navigation autorisés doivent rester atteignables et utilisables. Quand la largeur ne suffit pas, autoriser un défilement horizontal effectif jusqu'au bord droit (et retour à gauche), de préférence dans la zone ou le conteneur pertinent, sinon la zone de contenu générale. Ne pas masquer les débordements avec un `overflow-x: hidden/clip` empêchant l'accès. Le défilement vertical reste utilisable ; aucun élément bloqué par un rail, un bandeau, un menu ou un compositeur. Cette exigence vaut également pour un fort dézoom ; aucun redimensionnement de texte forcé pour simuler l'adaptation.
- Le comportement dépend de la largeur/hauteur disponible et des contraintes de contenu, pas de règles CSS spécifiques à des pourcentages de zoom. Tester fenêtres desktop usuelles, intermédiaires et étroites, zoom navigateur réel sur un ensemble représentatif (75/100/125/150 %, 200 % en mode accès minimum ; dézoom supplémentaire si disponible), sans assimiler un changement de viewport à une preuve du zoom réel. Pas de nouvelle exigence d'optimisation mobile exhaustive ; préserver les obligations existantes de navigation mobile/clavier et permettre d'atteindre les quatre accès directs actuellement manquants à 390 px.
- Bandeau supérieur du shell (fil d'Ariane) fixe, opaque, avec ordre de superposition et zone de défilement cohérents ; le contenu ne passe ni au-dessus ni visiblement à travers. Rail de gauche stable et accessible, éventuellement compact à faible largeur. Le contexte droit peut se réorganiser/replier à condition d'être accessible. Ne pas rendre tous les en-têtes de page fixes sans besoin : laisser le contenu de Sources Git défiler normalement sous le bandeau. Vérifier portefeuille, projet, journal, trajectoire, documents, Git, exécution, résultats/preuves et paramètres ; conserver la lisibilité et le focus des commandes du compositeur/visionneuses.
- Cas de réception concret : capture Morris Portefeuille à 200 %, barre « Mes espaces » / filtre / tri coupée à droite. À 200 %, l'utilisateur doit pouvoir accéder effectivement au tri et aux autres contrôles situés hors écran, notamment par scroll gauche-droite si nécessaire ; le rendu compact parfait n'est pas exigé.

### 6.8 Périmètre et impacts

| Surface | IN E2 |
| --- | --- |
| Portefeuille | Menu contextuel, état de déclencheur/ligne, comportement transversal du shell. |
| Travail et sas | Compositeur partagé, dictée, contexte du projet et repères pour Travail. |
| Projet | Cohérence documentaire E1 et contrôles transversaux. |
| Journal | Recherche et filtres Décisions ; Sujets sans évolution métier. |
| Documents | Onglets et pictogrammes E1, navigation et cohérence de la bibliothèque. |
| Sources Git | Bandeau/scroll, navigation et contrôles transversaux ; aucun changement métier Git. |
| Trajectoire, Exécution, Résultats & preuves | Préserver le fonctionnement et la présentation hors corrections transversales. |
| Shell / paramètres | Pictogrammes pertinents, accessibilité et qualification d'affichage ; E3/E4 traitent identité/installation séparément. |

Autres finitions mineures uniquement lorsqu'un défaut concret est constaté et borné dans le périmètre validé ; signaler les nouveautés hors mandat pour arbitrage Morris. Blast radius prévisible : styles, composants shell et portfolio, Journal/projections, compositeur et chaîne nominale d'envoi, intégration E1. Pas de changement attendu du modèle métier ou du schéma pour E2 seul ; si une dépendance technique impose autre chose, requalifier avant mandat. Voir §§6.10–6.11, fichiers exacts et preuves à borner au mandat. Mise à jour des références UX spécifiques en construction au même lot. Pas de modification des règles de décision, du fournisseur dictée, de Git ou des droits sous prétexte de finition.

### 6.9 Matrice d'acceptation cible

Tests ci-dessous **NOT RUN**. Qualification ciblée sur le candidat réel DEV/RECETTE, preuves déterministes et navigateur distinctes ; la capture ne prouve pas une mutation ou la dictée LIVE. Réutiliser la CI canonique et compléter seulement les parcours/contrôles pertinents. Pas de seuil global de diff image improvisé.

| Cas | Oracle minimal | Preuve cible |
| --- | --- | --- |
| Menus portefeuille | Listes courtes/longues, mode liste/cartes, ouverture près des bords, clic extérieur, déclencheur, Échap, clavier, vrai contrôle externe ; un seul menu, bon objet, pas d'effet implicite. Confirmations existantes inchangées. | BROWSER + DET |
| Rail / repères / contexte | Icônes différenciées, labels et destination corrects, cycle/état français et orientation retenue/envisagée fidèle ; titre long identifiable, version conservée, aucun faux repère, toutes rubriques atteignables à faible largeur. | DET + BROWSER |
| Dictée — onde et bascule | Signal réel occupe la largeur, temps/actions accessibles ; texte visible par défaut, chevrons conformes, masquage sans arrêter ni perdre la capture. | DET + BROWSER + observation dictée réelle |
| Dictée — Arrêter / Envoyer | Arrêt restitue le brouillon sans message ; envoi direct finalise puis soumet un seul message complet, dernier segment et corrections conservés, pièces E1 intactes ; sas et Travail. | DET/INTEGRATION + BROWSER + LIVE ciblé |
| Dictée — dégradé et concurrence | Annulation, refus micro, échec/partiel, texte vide, verrou, double clic ou arrêt/envoi concurrent, reprise après erreur/ACK incertain : brouillon préservé selon action, aucun envoi automatique invalide ou dupliqué. | DET/INTEGRATION + BROWSER |
| Recherche décisions | « autorisation » et « socle operationnel » retrouvent le titre Atlas projeté ; recherche résumé/énoncé/explication, accents/casse, recherche + type + état, reset et zéro résultat. Collection autorisée uniquement ; zéro action métier/cognitive. | DET/INTEGRATION + BROWSER |
| Bibliothèque | Onglets E1 lisibles dans le style du Journal, navigation « Documents », sélection/détail, distinction et compteurs cohérents ; non-régression D4. | BROWSER + INTEGRATION E1 |
| Affichage nominal | 75–150 %, fenêtres représentatives : pas de collision, tronquage irréversible, commande inaccessible ; long texte/tableau/fil de discussion, menus/visionneuses et focus. | BROWSER, captures |
| Accès hors nominal / 200 % | Reproduire Portefeuille Morris ; tri et contrôles hors largeur atteignables par scroll horizontal si besoin, vertical intact ; vérifier surfaces et navigation directe, fermeture des overlays, pas de contenu perdu. Aucun critère d'esthétique responsive parfaite hors nominal. | BROWSER, captures et preuve d'accès effectif |
| Scroll shell / non-régression | Bandeau fixe opaque, pas de contenu au-dessus ou à travers, Git/Portefeuille/Trajectoire et autres surfaces ; pas de rupture de navigation, état projet, routes et fonctionnalités existantes. | CI + BROWSER |


### 6.10 Contrat technique E2-A — Finitions générales

**VALIDATED SPEC en contenu. Arbitrage Morris du 27/12 : pas de nouvelle maquette Figma.** Les deux illustrations originales ci-dessous transposent les références du chat dans le style Studio ; ni capture runtime, ni reproduction d'un logiciel tiers, ni nouveau design system. Dimensions adaptatives et preuves navigateur réelles requises.

![Pictogrammes de navigation, repères et familles de fichiers](illustrations/pictogrammes-studio.svg)

- Shell commun `StudioShell` et styles : rail, bandeau opaque stable, conteneur scroll principal et scrolls locaux justifiés. Contrôler min-width/min-height et flex/grid ; corriger 100dvh/overflow hidden qui tronquent, sans overflow aveugle. À largeur étroite accès compact aux huit routes projet, notamment quatre accès directs manquants à 390 px ; contexte de droite accessible, compositeur utilisable. Vrai zoom navigateur 75/100/125/150 %, au-delà accès de tout contenu/actions (200 % scroll horizontal effectif), viewport représentatif, titres/paths longs, clavier/focus. Pas de refonte responsive parfaite 200 %, pas de détection artificielle du zoom. Couvrir toutes surfaces §6.8.
- Portefeuille : un seul menu ouvert, déclencheur/ligne identifiables, clic extérieur ou Échap ferme, restitution focus pertinente, ancrage et flip/clamp/scroll interne ; navigation, listes et grilles, haut/bas, actions destructives existantes intactes.
- Pictogrammes homogènes de trait (famille type Lucide candidate ou assets existants adéquats, versions/licences vérifiées), libellés accessibles/actif/focus et sémantique distincte. Bil/Doc remplacés par pictos métier ; miniature si disponible réellement, pas de faux aperçu. Hiérarchie contexte projet (statut, cycle actif, suite envisagée, consultations, points ouverts). Onglets E1 et libellé Documents, compteurs familles non confondues.
- Journal : `ProjectJournal` et projection `journal-editorial.ts`, titre affiché partagé par recherche ; casse/accents normalisés, titre, résumé, énoncé, explication, type/état. Filtres cumulables, Tous/réinitialiser/états vides, collection autorisée complète (route journal/search existante si pagination requise). Cas « autorisation » retrouve la carte. Pas de nouvelle classification, mutation ou appel Nora. 
- Préserver fonctionnalités des autres surfaces ; pas de schéma nouveau attendu pour seule finition. Figma explicitement hors périmètre. Preuves DET/CI + BROWSER (vrai zoom et captures) sur protocole §6.9.

### 6.11 Contrat technique E2-B — Compositeur et dictée

![Compositeur Studio en dictée : onde, minuterie, annuler, arrêter et envoyer](illustrations/compositeur-dictee.svg)

- Réutiliser `NoraSharedComposer` et `ComposerDictationControl` et leur conducteur existant. Onde d'amplitude réelle sur largeur disponible (pas de limitation historique 36 barres), minuteur et actions stables, animation raisonnable/silence/reduced motion. Chevron bas si déplié, haut si replié, aria-expanded, labels et clavier.
- États idle/requesting/listening/finalizing/error ou équivalents ; arrêt et envoi simultanément disponibles pendant écoute admissible. Annuler restaure brouillon initial et conserve fichiers E1. Arrêter finalise sans envoi et rend texte éditable. Envoyer acquiert une intention unique, finalise capture, draine derniers segments, attend résultat qualifié et réconcilie texte initial/corrections/segments/fichiers, puis soumet exactement une fois via chemin tour et idempotence canoniques. Double clic/courses stop/send sans duplication, aucune soumission provisoire ou obsolète. Échec/partiel/ACK incertain : conserver brouillon, signaler, réconcilier puis intention explicite si nécessaire. 
- Pas de nouveau fournisseur ni infrastructure audio. DET machine d'état et courses, BROWSER SAS/Travail, essai réel du micro, fichiers et brouillon, régression E1-A. Mock ≠ preuve réelle. Réception E2 après A+B.

## 7. E3 — Identité utilisateur : contrat fonctionnel validé en contenu

### 7.1 Résultat et référentiel

Morris valide les sept arbitrages E3 le 27/12/2026 et autorise la consolidation de ce dossier sur la branche documentaire existante. Résultat utilisateur : reconnaître le compte GitHub réellement connecté sur toutes les surfaces personnelles du shell, sans évolution des droits, des responsabilités ni du modèle métier du Pilote.

Base : main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de, diagnostic E et [Accès et portefeuille](../../../conception-fonctionnelle/acces-et-portefeuille.md) (RG-ACC, notamment 001–006, 027). Code consulté sous `web/src/` : `lib/auth.ts`, `domains/identity/provision-pilot.ts`, `domains/identity/session.ts`, `db/schema.ts`, `app/api/portfolio/route.ts`, `components/shell/StudioShell.tsx`. Le shell contient aujourd'hui « Pilote » et « P » en dur ; le provisionnement utilise l'identifiant GitHub numérique pour l'association au Pilote, et le displayName existant peut contenir un e-mail. L'image de profil et l'identité OAuth existent partiellement dans le socle ; le login de l'installation GitHub App n'est pas l'identité de la session OAuth. E3 à cette base : NON IMPLÉMENTÉ. Code et diagnostic lus, runtime et état local NON OBSERVÉS directement.

### 7.2 Arbitrages validés par Morris

| ID | Contrat |
| --- | --- |
| E3-01 | Le nom d'utilisateur GitHub (`login` vérifié du compte authentifié) constitue l'identité visuelle principale. |
| E3-02 | L'avatar du profil GitHub personnalise l'interface lorsqu'il est disponible ; sinon une initiale issue du login, dans la grammaire visuelle actuelle. |
| E3-03 | « Pilote » reste le rôle métier dans le fil, les décisions, mandats et opérations de gouvernance ; ne pas réécrire les acteurs historiques. |
| E3-04 | Identifiants techniques, `PilotId`, rattachements, droits et patrimoine existants inchangés. Le login est une projection, pas une clé d'autorité. |
| E3-05 | Le profil est actualisé à chaque nouvelle authentification GitHub réussie, sans appel fournisseur à chaque navigation. Les utilisateurs existants complètent leur profil à la prochaine authentification. |
| E3-06 | Authentification OAuth et intégration GitHub App restent deux mécanismes distincts ; aucune permission Git supplémentaire par la simple authentification. |
| E3-07 | Aucun nouveau système de gestion des comptes, écran de profil dédié, rôle administrateur, partage de portefeuille ou collaboration multi-utilisateurs. |

### 7.3 Projection UI, continuité et confidentialité

- Afficher le login dans le rail du portefeuille et du projet, et le bandeau supérieur, ainsi que dans les paramètres personnels lorsqu'ils présentent déjà l'identité du compte. Préserver les mentions « Connecté » / « Espace personnel » pertinentes et l'accès Paramètres. Le nom complet GitHub est facultatif, seulement si utile et sans remplacer le login ni ajouter de surface. Aucun e-mail affiché par défaut au titre du login.
- Projection issue de la session authentifiée et du profil attesté par OAuth pour la même identité GitHub numérique. Ne pas dériver le login d'un e-mail, d'un propriétaire de dépôt, d'un compte d'installation App ou d'un identifiant technique. Si le login n'est pas encore connu, afficher honnêtement une identité neutre (« Compte GitHub » pour une session GitHub réelle), sans fabriquer d'identité ; la prochaine authentification complète la projection. Avatar absent/indisponible : initiale ou repère neutre. Un mode test DEV reste explicitement distinct d'une authentification réelle.
- Un changement de login ou d'avatar ne crée pas un nouveau Pilote, ne déplace pas les projets et ne modifie pas les décisions. Préserver la résolution d'identité actuelle par ID numérique et les contrôles de conflit, de session, d'autorité et d'isolation. Une incohérence d'identité ne doit jamais provoquer de reliaison implicite. Ne pas divulguer token, e-mail, identifiant interne ou données d'un autre compte dans la projection UI/logs ; ne pas maintenir de profil visible après déconnexion ou changement de compte.
- Voir le contrat technique §7.5, profil OAuth canonique sans nouveau système d'identité ; détails d'implémentation et preuves au mandat.
- Dépendances : E2 shell et pictogrammes ; E4 consomme la même identité canonique sans la confondre avec l'installation. L'isolation des sessions/cookies reste une réserve existante à qualifier, non levée par ce cadrage.

### 7.4 Matrice d'acceptation cible

Scénarios **NOT RUN** au stade du cadrage. La preuve réelle sur deux comptes GitHub distincts est attendue ; ne pas substituer une fixture à cette preuve. Si un second compte n'est pas disponible, le déclarer et soumettre la réserve au gate Morris, sans prétendre à une séparation REAL démontrée.

| Cas | Oracle | Preuve cible |
| --- | --- | --- |
| Connexion profil | Login réel et avatar (ou initiale) cohérents dans les surfaces concernées ; pas d'e-mail ni de login d'installation substitué. | DET + BROWSER + REAL OAuth |
| Reconnexion et compte initial | Actualisation des informations, ancien compte sans login complété ; projets, PilotId et historique stables. | DET/INTEGRATION + BROWSER + REAL ciblé |
| Changement de login | Même ID GitHub, login modifié, même Pilote et patrimoine ; conflit d'identité sécurisé. Simuler le changement sans renommer un compte réel pour le test. | DET/INTEGRATION |
| Deux comptes | Identités et portefeuilles distincts, session et accès isolés ; aucune exposition croisée. | DET + BROWSER + REAL deux comptes |
| Dégradé / déconnexion | Pas de profil inventé, fallback cohérent, aucune donnée résiduelle en cas d'expiration/déconnexion/changement de compte ; test DEV distinct. | DET/INTEGRATION + BROWSER |
| Gouvernance et Git | Rôle Pilote et décisions inchangés ; aucune extension de droits, aucun effet Git et aucune migration d'autorité implicite. | CI + INTEGRATION |

### 7.5 Contrat technique E3 — Identité authentifiée et projection serveur

**VALIDATED SPEC en contenu ; un seul macro-lot.** Better Auth (`src/lib/auth.ts`), provision Pilote par identité numérique (`ensurePilotForAuthUser`), `users.image` et `StudioShell`. Persister login GitHub attesté dans profil utilisateur canonique (champ nullable indicatif github_login), capture au callback/hook Better Auth compatible version verrouillée, actualiser login/avatar lors de chaque authentification réussie sur même identité numérique. [Better Auth GitHub](https://better-auth.com/docs/authentication/github). Migration additive, pas de nouveau Pilote ou système de comptes, pas de réinterprétation de displayName, pas de scope dépôt. D1 distinct de D9.

Projection session serveur privée minimale et no-store login/avatar, réutilisation session canonique (endpoint minimal si nécessaire), pas de chargement global du portefeuille ni session concurrente. Afficher login et avatar dans shell/paramètres, fallback compte GitHub neutre/initiale, mode test DEV distinct ; « Pilote » demeure rôle métier et libellé des bulles. Mise à jour à réauth, logout/expiration/changement compte invalident projection ; pas de secret, email ni profil tiers divulgué. DET/PG/BROWSER/REAL selon §7.4, notamment changement de login sans changement ID, fallback et deux comptes (consolider même instance E4), aucune levée implicite de réserve cookies.

## 8. E4 — GitHub App publique et installations indépendantes : contrat fonctionnel validé en contenu

### 8.1 Résultat, référentiel et état de départ

Morris valide les dix arbitrages E4 le 27/12/2026, complète le parcours utilisateur et le modèle d'exploitation, et autorise la consolidation de ce dossier sur la branche documentaire existante. Résultat utilisateur : tout Pilote authentifié par GitHub peut connecter SFIA Studio à ses propres dépôts, personnels ou d'organisation, avec une installation indépendante du compte de Morris, et utiliser les capacités Git déjà livrées. L'utilisateur n'a ni à créer sa propre GitHub App, ni à renseigner des credentials d'application en production.

Base main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de, diagnostic E et décisions [Git natif et permissions GitHub des 16–17/12](../../../governance/decisions/2026-12-16-git-natif-permissions-github.md), [usage réel RECETTE du 06/12](../../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md), [intégration Git gouvernée](../../../conception-fonctionnelle/integration-git-gouvernee.md), [contrat des dépôts Git et conduite Nora](../../../conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md). La décision du 17/12 reste applicable : rattachement au projet contextuel, non gate d'accès Git. Les droits réels et l'autorité métier ne sont pas remplacés par des restrictions de projet ou d'environnement sur des noms de dépôts.

Constats du diagnostic et de la revue Git : identité OAuth D1 distincte de l'autorisation App D9 ; `integration_authorizations` et `authorized_repositories` rattachées au Pilote ; une autorisation CONNECTED par Pilote/fournisseur ; jetons individuels chiffrés, état OAuth à usage borné lié au Pilote et à la session, vérification de concordance de l'ID GitHub, PKCE ; lecture nominale REAL via jeton utilisateur sans fallback sur un jeton d'installation. Le service inventorie déjà plusieurs installations de l'App visibles pour l'utilisateur, mais persiste la première comme `installationId` et les autres dans les métadonnées. Le profil de configuration en revanche fixe App, installation, owner, dépôt historique et callbacks par lane DEV/RECETTE ; reliquats d'allowlists READ/WRITE parsés, sans en faire des gates métier nominaux. Le parcours actuel ne traite pas complètement la première installation autonome. La déconnexion Studio est locale et ne prouve pas une révocation distante.

Code consulté sous `web/src/` : `domains/integrations/github-app-config.ts`, `github-app-user-oauth.ts`, `authorization-service.ts`, `real-github-provider.ts`, `github-provider.ts`, `github-app-auth.ts`, `git-repository-resolve.ts`, `resource-service.ts`, `project-link-service.ts`, `native-git-operations.ts`, routes `app/api/integrations/github/`, `components/integrations/IntegrationsPanel.tsx`. Le modèle multi-Pilotes est partiellement implémenté ; l'ouverture publique complète, la transition et les preuves REAL à deux comptes ne sont pas acquises. Administration des GitHub Apps, visibilité, réglages et installations effectives : NON OBSERVÉS directement ; aucun essai REAL au diagnostic E.

Références fournisseur consultées pour la conception : [installation tierce et sélection de dépôts](https://docs.github.com/en/apps/using-github-apps/installing-a-github-app-from-a-third-party), [visibilité et partage](https://docs.github.com/en/apps/using-github-apps/about-using-github-apps), [jeton utilisateur et permissions](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app), [setup URL et validation d'installation](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/about-the-setup-url), [callback OAuth](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/about-the-user-authorization-callback-url), [transfert de propriété](https://docs.github.com/en/apps/maintaining-github-apps/transferring-ownership-of-a-github-app). Ces sources expliquent les mécanismes GitHub ; elles ne constituent pas une preuve du réglage actuel des Apps SFIA.

### 8.2 Arbitrages validés par Morris

| ID | Contrat |
| --- | --- |
| E4-01 | Une GitHub App publique commune par environnement, avec des installations distinctes par compte personnel ou organisation ; pas une registration d'App par utilisateur. Une installation d'organisation peut être accessible à plusieurs Pilotes sous leurs droits individuels. |
| E4-02 | Propriété des GitHub Apps rattachée à une organisation GitHub dédiée à SFIA, indépendante du seul compte personnel Morris. |
| E4-03 | Une App distincte pour DEV, RECETTE et, ultérieurement, STABLE (production) ; conserver l'isolation des lanes, callbacks, identités d'App, configurations et secrets. |
| E4-04 | Parcours autonome d'installation et d'autorisation depuis Studio ; sélection des dépôts dans GitHub, au choix compte/organisation et dépôts sélectionnés individuellement **ou tous les dépôts** selon l'option offerte par GitHub et les permissions effectives. |
| E4-05 | Découverte dynamique des installations et dépôts réellement accordés pour l'identité authentifiée ; suppression des dépendances aux propriétaires, installations et dépôts personnels codés en dur et du reliquat d'allowlists environnementales en chemin nominal. |
| E4-06 | Conserver les permissions effectives de GitHub, le périmètre fonctionnel existant, les contrôles D6/D7 et les restrictions réellement applicables. Audit du profil de permissions existant, sans élargissement automatique. |
| E4-07 | Gérer installation, modification de sélection, ajout/retrait, actualisation, déconnexion locale, révocation externe et désinstallation GitHub sans confusion de ces effets. |
| E4-08 | Conservation du patrimoine et des intégrations historiques pendant la transition ; pas de suppression des Apps/installations existantes avant qualification et arbitrage de leur retrait. |
| E4-09 | STABLE centralisé sur un environnement serveur de production dédié, administré par l'exploitant. Les secrets d'application restent côté exploitant/serveur ; aucun secret, client secret, clé privée ou saisie manuelle de credential d'application demandé aux utilisateurs tiers. DEV/RECETTE locaux opérateurs de confiance distingués de ce modèle. |
| E4-10 | Rendre l'App installable publiquement n'impose pas de publication sur GitHub Marketplace ; pas d'industrialisation ou de mise en production anticipée. |

### 8.3 Parcours cible et états d'intégration

Conserver l'écran Paramètres / Intégrations et la simplicité du parcours. Le Pilote s'authentifie d'abord dans Studio avec GitHub (E3), puis « Connecter GitHub » ouvre le parcours d'intégration D9. Si une installation accessible existe déjà, permettre son autorisation sans réinstallation inutile. Sinon, proposer l'installation de l'App de la lane sur GitHub. Le compte personnel ou l'organisation, puis le choix « Tous les dépôts » ou « Uniquement les dépôts sélectionnés », sont réalisés sur GitHub ; Studio ne recrée pas de liste d'autorisation concurrente. La sélection « tous » reste soumise au périmètre effectivement accordé par GitHub et aux droits individuels, y compris lors des évolutions ultérieures de l'inventaire. Aucun préchoix de dépôt Morris ni de sandbox obligatoire.

Après installation/autorisation, retour dans Studio, vérification de l'identité GitHub numérique correspondant au Pilote et de l'App de la lane, installations actives réellement visibles, inventaire effectif des dépôts. Les installations sont découvertes et vérifiées côté serveur ; aucun `installation_id` reçu du navigateur ne vaut preuve d'autorité. Ne pas présumer que l'installation est autorisée par une simple redirection. Préserver la protection de la session OAuth, la consommation d'état et PKCE ; distinguer URL de setup et callback d'autorisation dans le workflow effectif choisi.

Si l'approbation de l'organisation est nécessaire, afficher une attente explicite sans accès anticipé ; si installation absente, autorisation refusée, conflit d'identité, session expirée, fournisseur indisponible ou configuration absente, proposer la reprise pertinente sans faux CONNECTED, sans exposer de secrets et sans bloquer les fonctions Studio non Git. Une installation active mais sans dépôt effectivement accessible ne confère aucun accès. Autoriser l'utilisateur à rejoindre la gestion de ses installations GitHub et actualiser l'inventaire. Ne pas ouvrir un nouveau système de gestion des utilisateurs ni des droits Git dans Studio.

### 8.4 Autorité, confidentialité et cycle de vie

- Authentification D1 et intégration D9 demeurent deux mécanismes. Le profil OAuth identifie le Pilote ; l'accès Git est borné par l'App de la lane, les installations et dépôts effectivement accordés ainsi que les permissions individuelles. Les opérations utilisent l'autorisation du Pilote courant ; aucun jeton de Morris, autre utilisateur ou installation générale comme fallback en cas de refus. Toute capacité légitime de service technique indépendante du parcours Pilote doit être qualifiée et bornée au contrat technique, sans élévation de privilège.
- GitHub applique les permissions, Nora conduit, Studio résout et exécute, le Pilote fournit l'autorité métier. Conserver D6/D7 au point d'effet, préconditions, protections GitHub, contrôles de concurrence/idempotence, distinction des effets Studio et Cursor, preuves et lectures immuables. La référence naturelle owner/repo reste utilisable ; le propriétaire d'une ressource est vérifié dynamiquement, pas supposé égal au propriétaire de l'App. Aucun rattachement projet ajouté comme gate d'accès. Aucun ajout automatique de dépôt au projet.
- Un dépôt ajouté ou une sélection modifiée dans GitHub est pris en compte au rafraîchissement et aux contrôles d'autorité applicables. Dépôt retiré, installation suspendue/désinstallée, autorisation révoquée ou expiration non renouvelable : nouvelles lectures/écritures impossibles pour la portée perdue ; ne pas assimiler un incident réseau à un retrait confirmé. Le fait historique reste distinct du droit courant ; aucune consultation d'un contenu devenu inaccessible sur la seule foi de son ancienne présence.
- Déconnecter dans Studio retire l'autorisation locale et les secrets utilisateur détenus par Studio, sans annoncer que l'installation GitHub est désinstallée ou la répartition des droits d'organisation révoquée. Le Pilote peut gérer l'installation et ses dépôts dans GitHub. Désinstaller/révoquer côté GitHub doit être reconnu via les mécanismes d'actualisation et de revérification, sans dépendance exclusive à un webhook inaccessible en local. Pas d'annulation fictive d'effets déjà réalisés, ni destruction de documents Nora, décisions, bilans et travaux historiques.
- Deux Pilotes peuvent avoir un accès au même dépôt selon les droits GitHub, sans partager ni fusionner leurs portefeuilles, projets, mémoires, sources importées, conversations, décisions ou mandats. Aucune exposition de token, secret d'application, code OAuth ou identité d'un autre Pilote dans les réponses, logs, caches ou navigateurs.

### 8.5 Exploitation et transition DEV / RECETTE / STABLE (précision Morris)

Morris déclare avoir déjà installé manuellement un second environnement opérateur local sur le poste de son associé Ludovic : DEV et RECETTE, configurations nécessaires à Nora LIVE, GitHub App, authentification GitHub, Cursor. Ce poste existe selon Morris, mais son état, ses secrets et son parcours avec une identité GitHub indépendante n'ont pas été observés ni qualifiés par ChatGPT ; ce n'est pas une livraison publique ou une preuve de fonctionnement sur deux comptes. L'App de chaque lane doit pouvoir être installée/activée par les deux identités distinctes sans dépendre de l'installation personnelle source.

| Contexte | Cible |
| --- | --- |
| DEV local | Application dédiée DEV, configuration opérateur protégée ; installation dynamique sur les comptes autorisés par GitHub. |
| RECETTE locale | Application dédiée RECETTE, secrets et callbacks séparés de DEV, usage réel et autonomie nominale du Pilote. |
| Second poste opérateur | Réutilisation des mêmes registrations d'App de la lane dans un cadre local de confiance explicitement administré ; indépendance des comptes/installations GitHub. Aucun secret ni valeur reproduite dans Git ou le dossier. |
| STABLE futur | Serveur de production centralisé, dédié et administré par l'exploitant ; App de production propre, callbacks publics contrôlés, secrets serveur, isolation des sessions, données et jetons. L'utilisateur utilise Studio via navigateur, s'authentifie puis installe/autorise ses dépôts, sans accès ni saisie de credentials d'application, de Nora ou de l'exploitant. |

La distribution locale historique déclarée est un contexte de travail entre opérateurs de confiance, pas un modèle de distribution grand public, ni une validation de sécurité des clés partagées. Ne pas répliquer cette pratique pour les tiers en production. Vérifier la gestion et l'isolation des secrets par environnement, prévoir traitement approprié des secrets historiques (inventaire, rotation si nécessaire sous autorité distincte) sans casser le service. Aucun mécanisme industrialisé d'installation multisite ni hébergement de production à réaliser dans ce cadrage ; les détails opérationnels STABLE restent à construire/qualifier au gate de production.

Voir §§8.7–8.8 : inventaire admin puis arbitrage transfert/création, configuration distincte de l'implémentation/résolution dynamique ; pas de mutation administrative autorisée.

### 8.6 Matrice d'acceptation cible

Scénarios **NOT RUN** au stade du cadrage. Qualification déterministe, navigateur et REAL distinguées ; preuve réelle de deux comptes GitHub distincts (Morris et un second utilisateur volontaire, Ludovic si disponible), sans réutiliser l'identité ou le jeton de Morris sous un autre nom et sans confondre deux machines locales isolées avec la preuve d'isolation de deux sessions sur une même instance. Utiliser des dépôts de qualification et des mutations explicitement mandatées, jamais les ressources métier sans autorité.

| Cas | Oracle | Preuve cible |
| --- | --- | --- |
| App par lane / installation publique | App installable par compte autre que son propriétaire ; identité App et lane vérifiées, callback attendu, pas d'installation personnelle imposée ni de secret utilisateur à saisir. | ADMIN vérifiée + BROWSER + REAL |
| Première installation / renouvellement | Installation autonome depuis Studio, compte personnel ou organisation, retour/autorisation sécurisés ; réutilisation d'installation existante, approbation organisation et refus traités honnêtement. | DET/INTEGRATION + BROWSER + REAL |
| Sélection de dépôts | Uniquement les dépôts sélectionnés, puis cas « tous les dépôts » dans GitHub ; inventaire conforme aux ressources et droits réellement accordés sans allowlist nominale. | DET/INTEGRATION + REAL |
| Installations multiples | Deux installations visibles sous même identité : inventaire exhaustif si fournisseur complet, ressource résolue dans l'installation effective, suspension/retrait sans droit résiduel. | DET/INTEGRATION + REAL ciblé |
| Deux comptes | Deux profils et portefeuilles distincts, droits Git indépendants sur une même instance ; accès croisé interdit ; seconde installation indépendante de Morris sur un deuxième poste si disponible. | DET/INTEGRATION + BROWSER + REAL |
| Git et Nora | Lecture REAL et publication autorisée sur dépôts de qualification avec identité/permissions et preuves corrélées ; non-rattachement ne constitue pas un blocage ; aucun effet non mandaté. | CI + REAL + LIVE ciblé |
| Refus / réconciliation | Mauvais compte, faux ID installation, état rejoué, session/lane divergente, permission insuffisante, retrait, suspension ou token révoqué/refusé ; pas de fallback d'autorité, pas d'accès fictif. | DET/INTEGRATION + BROWSER + REAL pertinent |
| Cycle de vie | Ajout/retrait, actualisation, déconnexion Studio, reconnexion, désinstallation/révocation GitHub : états et effets exacts, patrimoine et preuves historiques conservés. | DET/INTEGRATION + BROWSER + REAL |
| Transition / non-régression | Continuité de Morris et Atlas, absence d'écrasement de données, DEV/RECETTE distincts, sauvegarde/rollback qualifiés ; CI canonique. | CI + BROWSER + REAL ciblé |
| STABLE future | Serveur centralisé, App dédiée, callbacks publics contrôlés, secrets confinés au serveur ; nouvel utilisateur intègre ses dépôts sans credentials d'application. | Contrat et gate de production distincts ; NOT RUN |

Les §§8.7–8.8 distinguent qualification répétable et actions administratives soumises à des GO séparés. Aucun verdict d'installation publique, production prête, release ou adoption tant que les preuves et les gates correspondants ne sont pas établis.

### 8.7 E4-CONFIG — Chantier administratif Morris + ChatGPT, hors mandat Cursor

**VALIDATED SPEC de principe ; aucune mutation administrative autorisée ici.** Cible organisation GitHub SFIA, App publique commune par environnement, installations indépendantes par compte/org, pas une registration par utilisateur. DEV et RECETTE distinctes, STABLE futur serveur centralisé. Marketplace hors périmètre.

1. Inventorier en lecture seule registrations/propriétaires, identité App ID/slug non sensible, visibilité, callbacks/setup, permissions, installations existantes, dépendances et transition/repli. Administration NON OBSERVÉE. D1 OAuth distinct de D9. Pas de secrets dans registre/Git/tiers.
2. Arbitrer avec Morris après observation transfert vers organisation SFIA si effets et installations préservables, sinon nouvelles registrations et coexistence/bascule contrôlée ; noms neutres, aucun retrait automatique ; [visibilité](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/making-a-github-app-public-or-private), [transfert](https://docs.github.com/en/apps/maintaining-github-apps/transferring-ownership-of-a-github-app). Cartographier callbacks loopback par lane et future config STABLE sans provisionner.
3. GO administratif DEV distinct : configuration puis manifeste non secret (App ID/slug, lane, URLs, droits, visibilité, repli) ; clés/secrets uniquement côté exploitant/serveur ou opérateur de confiance local. Mandat technique E4 distinct, qualification DEV ; GO RECETTE ensuite avec sauvegarde/repli, préserver anciennes registrations/installations jusqu'à décision explicite. Pas d'extension de permissions par inertie. Aucun secret utilisateur en production et aucune création STABLE.
4. Si changement de registration/lane, pas de réemploi silencieux de token historique ; préserver patrimoine et droits réellement accordés, reconnexion sécurisée si nécessaire. Configuration vérifiée ≠ preuve REAL. Les deux postes locaux seuls ne prouvent pas isolation multi-utilisateur.

### 8.8 E4 — Contrat technique dans Studio

- Séparer `github-app-config.ts` : identité registration par lane (App ID, slug/client et secret/clé serveur, origine/callbacks vérifiés) vs installations réellement accessibles. Retirer owner, dépôt sandbox, installation fixe et reliquats allowlists READ/WRITE du nominal ; fixtures SCRIPTED séparées. Pas de fallback jeton installation général pour refus utilisateur.
- Réutiliser `github-app-user-oauth.ts`, `authorization-service.ts`, `real-github-provider.ts`, `git-repository-resolve.ts`, `resource-service.ts`, `native-git-operations.ts`, `project-link-service.ts` et `IntegrationsPanel`. Préserver state OAuth à usage unique lié à session/Pilote/lane, PKCE, identité numérique D1/D9, callback exact. Setup/install distinct du callback OAuth ; installation_id navigateur n'est pas preuve. Installer depuis Studio ou autoriser installation existante, choisir comptes et dépôts/tous dans GitHub, approbation org et reprises explicites ; aucun faux CONNECTED.
- Modèle par Pilote existant : une intégration CONNECTED provider, token scellé, références autorisées. Première installationId + metadataJson ne suffit pas comme autorité multi-installations. Découvrir inventaire paginé des installations réellement accessibles au jeton utilisateur et repos/droits de chacune, IDs stables et owner/name courant, App/lane/Pilote et état vérifiés. Migration additive si nécessaire, préserver données historiques et relations, ne pas recycler token d'une autre App/lane ; token chiffré, expiration/refresh/révocation réellement supportés. [API installations](https://docs.github.com/en/rest/apps/installations), [user token](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app).
- Revérifier au point de lecture/effet les droits effectifs + D6/D7, restrictions, prémisses et idempotence ; owner/repo naturel, rattachement projet non gate (17/12), pas de faux historique/publication. Un incident réseau n'est pas retrait confirmé. Retrait/suspension/désinstallation/révocation, sélection « tous », refresh et reconnexion qualifiés ; déconnexion locale efface secrets locaux sans prétendre désinstaller à distance. Pas de dépendance exclusive à webhook local indisponible. Invalider caches, historique visible sans droit courant. Dépôt partagé ne partage aucun projet ni source importée.
- Transition contrôlée : manifeste E4-CONFIG, migration non destructive, sauvegarde et repli qualifiés DEV avant RECETTE, préserver patrimoine Atlas/Morris, synchroniser docs et config d'exemple non sensibles. Preuve §8.6 avec deux identités distinctes (Morris/Ludovic si disponible), notamment deux sessions sur **même instance** + second poste si possible, ressources de qualification et mutations explicitement mandatées. Aucun essai REAL/LIVE ni configuration effectué ici. STABLE hors réalisation.

## 9. Découpage d'exécution et suivi (arbitrage Morris)

**Validé le 27/12 : six macro-lots Cursor et un chantier administratif E4-CONFIG distinct.** Les capacités E1–E4 restent la structure de référence. Chaque mandat associe résultat, code, tests, synchronisation documentaire, preuves et réception ; pas de micro-cycle artificiel. Qualification transversale finale commune. Dépendances serialisées pour éviter concurrence sur compositeur/shell/identité. 

| Ordre | Ensemble | Résultat et IN | OUT / dépendances | Gate de preuve cible |
| --- | --- | --- | --- | --- |
| 1 | E1-A — Importation et lecture | §4.1–4.3/4.5 : SAS/Travail, import, extraction, source durable PG, lecture, bibliothèque et suppression | Autonomie cognitive E1-B ; identité/Git hors scope | DET/PG + CI + BROWSER + Nora LIVE ciblé |
| 2 | E1-B — Continuité cognitive | §4.4–4.5 : index commun, réutilisation autonome, capitalisation D4/D6 et purge | E1-A ; pas de moteur parallèle | DET/PG + CI + BROWSER + LIVE à distance ; réception E1 après A+B |
| 3 | E2-A — Finitions UX/UI | §6 hors dictée : shell, navigation, zoom, Journal, portefeuille, repères, bibliothèque | E1 ; aucune refonte/Figma ni changement métier hors scope | DET + CI + BROWSER dont vrai zoom/captures |
| 4 | E2-B — Compositeur/dictée | §6.4/6.11 : onde, chevron, arrêt/annulation/envoi direct finalisé, idempotence | E1/E2-A ; aucun fournisseur nouveau | DET + CI + BROWSER + essai réel micro ; réception E2 après A+B |
| 5 | E3 — Identité GitHub | §7 : profil, login/avatar, projection session | Shell E2 ; pas de nouveaux comptes/scopes | DET/PG + CI + BROWSER + REAL |
| 6 | E4-CONFIG — Administration | §8.7 Morris/ChatGPT : inventaire, transfert/création sous GO, manifeste DEV puis RECETTE après preuves | Pas de Cursor admin ni STABLE ; préalable REAL | ADMIN + REAL couplé E4 |
| 7 | E4 — Intégration ouverte | §8.8 : installation autonome, découverte dynamique, permissions/révocations, deux comptes, transition | E3 et E4-CONFIG ; pas de mutation admin implicite | DET/PG + CI + BROWSER + REAL/LIVE |
| 8 | Qualification intégrée E | Revue de preuves, réserves et non-régression | Aucun GO release/ML5/R6 automatique | Réception/intégration et décision de sortie distinctes |

Le mandat premier E1-A doit vérifier base main distante, branche et candidats exacts, dossier documentaire consommé par SHA immuable (non mergé ≠ baseline). Ne pas coder sur branche documentaire. Choix de branche et gates Git explicites par mandat. Chaque candidat DEV, revue indépendante, livraison RECETTE, réception Morris et GO d'intégration distincts ou chaîne explicitement autorisée. Aucun GO préparation ne vaut merge.

### 9.1 Arbitrages techniques validés

| ID | Arbitrage |
| --- | --- |
| E-TECH-01 | Six mandats Cursor et chantier CONFIG indépendant. |
| E-TECH-02 | Sources importées distinctes des documents Nora et Git. |
| E-TECH-03 | Originaux bytea et dérivés PostgreSQL, suppression dure, sans rétention temporelle des sources durables. |
| E-TECH-04 | Service bureautique/OCR isolé Docker, orchestration PG. |
| E-TECH-05 | Extraction structurée par famille, PDF.js/LibreOffice/Tesseract, SheetJS CE candidat, texte générique. |
| E-TECH-06 | Recherche hybride et index existants étendus SAS/projet, aucun moteur cognitif parallèle. |
| E-TECH-07 | Conducteur, lecture progressive, capitalisation et autorité actuels. |
| E-TECH-08 | Finitions par composants communs sans refonte ni Figma, illustrations de référence intégrées. |
| E-TECH-09 | Extension minimale du compositeur/dictée. |
| E-TECH-10 | Profil authentifié enrichi, identifiants Pilote conservés. |
| E-TECH-11 | Installations GitHub dynamiques, droits utilisateur, App par lane et organisation SFIA. |
| E-TECH-12 | Réel à deux comptes indépendants, notamment même instance. |

### 9.2 Gates et prochaine étape

1. Cadrages fonctionnels/visuels antérieurs et E-TECH-01..12 validés en contenu par Morris le 27/12. Précision : pas de Figma. Autorisation bornée de consolider le dossier, deux illustrations et créer le [registre de suivi](suivi-travaux.md) dans ce seul chantier sur `docs/next-ml5-consolidation-e`, base `a4ab3b645a17425b716af77b1285f175c1d8430e`, commit documentaire distant et relecture ; aucun changement SEF/Roadmap/code/DB/runtime/admin, pas PR/merge.
2. Suivi vivant macro/micro : états, preuves, identités, anomalies et réserves au fil de chaque réalisation/revue. Le dossier est le contrat, le suivi qualifie les faits. Préparer les mandats seulement après GO. 
3. **READY FOR E1-A MANDATE PREPARATION — WAITING MORRIS GO / NO BUILD GO.** Vérifier sources Git, base, Roadmap/SEF/décisions, routing/template Git SFIA v2.6, environnement réel, versions/licences/advisories et contraintes de faisabilité, scope/migrations/IN/OUT/STOP/tests, captures et preuves, Review Pack FULL/handoff required publish-in-cycle. Préparer un seul prompt complet E1-A après GO, jamais généré ici. Si faisabilité non acquise, la qualifier sous mandat borné sans déléguer d'arbitrage.
4. CI canonique isolée :5436 (historique 37/37, build, 2/2 navigateur, à enrichir sans réduire), suites ciblées et preuves BROWSER/LIVE/REAL appropriées. Préserver lanes DEV :3100/RECETTE :3200, sauvegarde/repli, non-régression A–D. Réserves existantes dont ATLAS-011 OPEN, D3 chronologie, ATLAS-018/007, cookies inverse, intégrations, C4/C18, effort UNVERIFIED et coût facturé non prouvé demeurent. Aucun gate consommé par cette consolidation.
5. Qualification intégrée E, réception/intégration sous décisions distinctes, puis décision de sortie ML5/R6. 

**MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES. MACRO-LOT D INTEGRATED WITH CARRIED RESERVES. MACRO-LOT E VALIDATED SPEC — NOT IMPLEMENTED — NOT ACCEPTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**
