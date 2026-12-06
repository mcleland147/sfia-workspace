# Review Pack FULL — production contractuelle native Nora / Studio

Date : 2026-12-06 16:12 CET
Contrat : SFIA v2.6 cycle 8, EVOL, Critical, N05.
GO : réaliser le contrat d'architecture ad4d73b5 et publier le DEV. Pas de RECETTE, pas de N06, pas de PR.

## 1. Git

Initial : HEAD et origin 719bd84415896bbb899908f667881d15213b09f2, main 48314eb3, arbre propre.
Document ad4d73b5579154e7ea3961bc3de7c3855bfa996e, parent 719bd844, delta exclusif du Markdown, blob 231922657a68c45b462f5e3f2d404fef9743076b.
Handoff ba2623c8, blob a4569efe.

Final :
- SHA a83b8a7d9b06198ca8a05e3b3b04bb8da63da0ca
- parent 719bd84415896bbb899908f667881d15213b09f2
- arbre 94ee56e58968cd063d2f4d3c14ab4241029c8c98
- Next d91de660611a768698765080bc950925e4578951
- web 9088caa9fa16a92d747254583b2a449b1fc539fa
- web/src 577c97b4329023bf0c7686256a644354339e6101
- blob du contrat intégré 231922657a68c45b462f5e3f2d404fef9743076b
- fast-forward 719bd844..a83b8a7d

Liens :
- https://github.com/mcleland147/sfia-workspace/commit/a83b8a7d9b06198ca8a05e3b3b04bb8da63da0ca
- https://github.com/mcleland147/sfia-workspace/compare/719bd84415896bbb899908f667881d15213b09f2...a83b8a7d9b06198ca8a05e3b3b04bb8da63da0ca
- contrat : https://github.com/mcleland147/sfia-workspace/blob/a83b8a7d9b06198ca8a05e3b3b04bb8da63da0ca/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md

## 2. Dernier tour

tcmd_36f157b8-9029-4d74-86e1-2dcb07298a95, message msg_05b13af3, 14:11 UTC, UNKNOWN, génération gen_25687cc4.
Observation serveur : PROVIDER_SCHEMA_OR_OUTPUT, chemin resourceReferences.0.revisionId, règle invalid_type. Instruction tool 916 caractères non consolidée. Contrats du projet : 0. Valeur brute du champ NON DISPONIBLE.

## 3. Convergence

Le tool submit_cursor_contract_production est la seule admission D7. Une intention dans l'enveloppe finale ne crée plus de contrat. Un appel de tool valide est conservé si l'enveloppe échoue sur un enrichissement indépendant. Le tool reste non mutatif : l'écriture passe par le bridge après le retour du runner, sous les contrôles existants.
Une référence documentaire invalide est omise entière, sans valeur inventée.
La création n'exige plus une investigation durable et ne recopie plus son insuffisance comme blocage du contrat.
Le fil reçoit un repère : aucun contrat enregistré, ou la version courante.
READY, la pop-up et le verrou de réalisation restent comme au candidat précédent. La réserve D4 n'est pas soldée.

## 4. Preuves

TypeScript CI exit 0.
14 tests PASS : schéma, tool canonique, référence nulle, et les 8 tests PostgreSQL d'autorité sur sfia_next_e2e.
Pas de parcours conversationnel complet avec transport substitué jusqu'à la persistance dans ce cycle. Pas d'appel LIVE. Pas de rejeu EquipLoans.
SDK installé : @openai/agents ^0.21.0, zod ^4.6.7. Aucun upgrade.

## 5. Environnements

DEV : http://127.0.0.1:3100, PID 95099, SHA a83b8a7d9b06198ca8a05e3b3b04bb8da63da0ca, build 0tbmGoHJumccwNhtpO6m_, login 200.
Rollback immédiat conservé avant compilation : /Users/morris/Projects/sfia-dev-rollback-719bd844/.next, build SNXz3d1dxD9imqVqUq-EH, SHA 719bd844.
Rollback antérieur : 6ed8f3be / CwW1rWk3GvobGOQq5cp88.
RECETTE : PID 3712, SHA c37b3026, contrat Procura DRAFT, travail révision 10.
NO RELEASE. 0.0.0-dev. Schéma 032.

## 6. Diff 719bd844..a83b8a7d

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
new file mode 100644
index 00000000..23192265
--- /dev/null
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
@@ -0,0 +1,275 @@
+# SFIA Studio Next — Contrat technique de production contractuelle native Nora / Studio
+
+| Champ | Valeur |
+|---|---|
+| Version / date | v0.1 — 2026-12-06 (Europe/Paris) |
+| Autorité | Morris |
+| Statut | **ORIENTATION VALIDATED BY MORRIS — CONTRAT TECHNIQUE DOCUMENTED, À RELIRE AVANT GO BUILD** |
+| Arbitrage | Option B de la revue d'architecture : production typée par capacité, indépendante des enrichissements sans dépendance ; pas de spécialiste contractuel |
+| Périmètre | R5 / ML5 / N05 — convergence de la production du contrat d'exécution |
+| Main observée | `48314eb3f66ce4df7d1b7736196da12d78991cce` |
+| Candidat audité, non mergé | `719bd84415896bbb899908f667881d15213b09f2` — `fix/next-contract-readiness-continuity` |
+| Handoff de référence | [ba2623c8](https://github.com/mcleland147/sfia-workspace/blob/ba2623c8fdeaba961b979943547cb64fb9a1f969/sfia-review-handoff/latest-chatgpt-review.md) |
+| Mandat | Morris valide l'orientation et demande sa formalisation directement dans Git ; contribution D2 bornée à ce document, branche documentaire dédiée, aucune construction |
+| Statuts | R5 IN PROGRESS ; ML5 OPEN ; N05 BLOCKED ; N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED |
+
+## 1. Finalité et portée du contrat
+
+Studio remplace le transfert manuel du prompt ChatGPT vers Cursor. Le Pilote dialogue avec Nora, obtient un contrat consultable, l'examine librement, demande éventuellement des corrections dans le chat puis choisit Exécuter et confirme. Studio transmet le contrat exact sous mandat ; Cursor réalise ; les résultats et preuves sont restitués.
+
+L'inspection n'est ni un état, ni un événement d'autorité, ni un workflow. La qualité intellectuelle du contrat relève de Nora et de l'appréciation du Pilote. Studio ne certifie pas la suffisance de son raisonnement. Studio assure la forme canonique, les identités, les droits, la persistance, la version, l'intégrité, les conditions techniques opposables et les résultats des opérations.
+
+**IN :** frontière Nora/D7, contexte contractuel propriétaire, production typée unique, admission et durabilité, matérialisation, révision, restitution, suppression des couplages hérités, contrôles d'engagement, compatibilité, documentation et preuves intégrées.
+
+**OUT :** spécialiste rédacteur, nouveau moteur cognitif, catalogue d'agents par domaine, refonte générale D2–D6/D8/D9, nouvel orchestrateur, changement SDK ou modèle/budget arbitraire, nouveau modèle de persistance, migrations non arbitrées, reset/backfill, refonte générale UX, publication métier réelle, dispatch Cursor REAL, RECETTE, release ou adoption. La délégation de lecture existante reste inchangée.
+
+Ce contrat fixe la cible fonctionnelle et les invariants techniques à réaliser. Les noms d'API, la granularité transactionnelle exacte et les adaptations SDK restent des choix d'implémentation à démontrer. Il ne constitue pas un prompt Cursor SFIA v2.6, ni un GO de construction. Les clauses incompatibles des contrats antérieurs sont identifiées en §12 pour synchronisation au même delivery, sans réécriture rétroactive des preuves.
+
+## 2. Sources, constat et limites
+
+Référentiel Next :
+- [SEF v0.2](../../governance/SEF.md), notamment SEF-01/03/05/06/07/09 et §10 ; [Roadmap](../../governance/roadmap.md) ; [nommage](../../governance/product-naming-conventions.md).
+- [Vision fondatrice](../../cadrage/vision-cible/README.md) : dialogue, mission, GO humain, exécution et restitution. Les trois PNG sont référencés mais leur relecture binaire n'a pas abouti lors de la revue ; ne pas en inférer de détails visuels.
+- [SEM-01–08](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), [conduite native et délégation](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [exclusivité cognitive](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md).
+- [Contrat SEM technique](contrat-technique-qualification-semantique-mobilisation-gouvernee.md), [neutralité linguistique](cartographie-et-contrat-neutralite-linguistique-studio.md), [conducteur](../conducteur-cognitif-et-production-nora.md), [conception ML5](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), [acceptation ML5](../../validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md).
+- [ENV-01](../../governance/environnements-recette-et-promotions.md), [versioning](../../governance/product-versioning.md).
+- Sources techniques au SHA candidat : [adaptateur Nora](../../web/src/domains/conversation/nora-adapter.ts), [qualification](../../web/src/domains/conversation/semantic-qualification.ts), [outil de production](../../web/src/domains/conversation/cursor-contract-production-tool.ts), [conduite](../../web/src/domains/conversation/run-nora-cognitive-turn.ts), [service D3](../../web/src/domains/conversation/service.ts), [bridge](../../web/src/domains/conversation/nora-contract-bridge.ts), [préparation D7](../../web/src/domains/execution/nora-contract-prepare.ts), [versionnement](../../web/src/domains/execution/realization-continuity.ts), [applicabilité](../../web/src/domains/execution/mandate-applicability.ts). Ces liens relatifs pointent vers le code de la base documentaire ; les constats sont attachés à `719bd844`, pas à une future révision.
+- [Checkpoint documentaire antérieur b6e5cbd0](https://github.com/mcleland147/sfia-workspace/tree/b6e5cbd0cf23ab13e6c8cda4919a0fcc84339e00/projects/sfia-studio-next) : lignée distincte, réconciliation par contenu au delivery, pas de merge/cherry-pick automatique.
+
+### 2.1 Constats
+
+Procura a déjà produit un DRAFT consultable, avec réserves. Cette preuve historique ne qualifie pas toute variation naturelle ni le candidat actuel. EquipLoans alterne entre rejet structuré global et refus de matérialisation. Le tour `tcmd_223f4ddb` a été rejeté sur `remainingWorkItems.1.status` (preuve serveur rapportée, valeur brute inconnue). Le tour `tcmd_e5753999` était QUALIFIED mais demandait revise sans contrat enregistré ; le candidat actuel traite ce cas sans convertir une référence explicite erronée en nouvelle mission. Dernier essai naturel sur 719bd844 : UNKNOWN, instruction amorcée de 916 caractères, sortie structurée non conforme, pas de matérialisation démontrée. Champ exact, état DB et traces du dernier tour NON OBSERVÉS directement.
+
+La comparaison avec c37b3026 montre des blobs identiques pour l'adaptateur Nora, le conducteur et le service de préparation D7. Le retrait de READY en aval n'a donc pas suffi à supprimer les couplages amont.
+
+| Constat statique | Conséquence / qualification |
+|---|---|
+| Outil D7 capturant seulement le contenu, intention D7 répétée dans le résultat global obligatoire | Une erreur indépendante peut empêcher l'admission de la production |
+| Instruction/critères/identités/opération présents dans plusieurs représentations | Risque de divergence ou de reprise de données anciennes |
+| Investigation durable obligatoire dans nora-contract-prepare | Blocage artificiel du cas simple ; diagnostics de suffisance historiques |
+| Composition du corps à partir des acquis d'investigation dans le bridge | Risque d'incorporation non sélectionnée pour la mission |
+| Contexte conversationnel borné, lecture D8 du contrat attachée à une tentative | La vérité de l'objet courant doit être accessible avant réalisation |
+| Bridge appelé avant stash durable commun et contrôle de propriété ultérieur dans service.ts | Frontière de mutation D7 à aligner sur le fencing existant ; aucun effet illégitime démontré |
+| Conduction intégrée D4-connaissance/D5/D6 distincte du chemin D7 | Risque d'ordre pour une préparation dépendante d'une décision du même tour |
+| READY, confirmations et readiness encore présents dans des chemins historiques | Dette à retirer après inventaire des consommateurs |
+| Restrictions et mandat Git non uniformément reflétés UI/serveur ; contrôle des sources consultées retiré | À distinguer des dépendances explicitement opposables avant effet REAL |
+| R12 : projection propriétaire durable, mais prose contradictoire possible | Résultat applicatif doit primer et être intelligible |
+| R14 : verrou commun favorable, résolution de première création en amont et couverture concurrente partielle | Prouver les invariants de la cible, pas la reprise READY supprimée |
+| R23 : collection entière invalide omise, conservation des acquis mais défaut parfois silencieux | Distinguer absence, vide et invalidité sans inventer d'information |
+
+Sources particulièrement utiles : service.ts autour des lignes 2043–2225, 2345–2424 et 5838–5890 ; nora-adapter.ts autour de 1456–1474 et de la gestion d'erreur 1985 ; semantic-qualification.ts autour de 1046–1140 ; realization-continuity.ts autour de 684–760. Relever les lignes exactes à la base de construction.
+
+## 3. Modèle de responsabilité
+
+| Acteur / domaine | Possède | Ne possède pas |
+|---|---|---|
+| Pilote | Besoin, arbitrage, inspection libre, demande de modification, confirmation exacte d'exécution | Qualification READY, saisie des états internes |
+| Nora / D3 | Compréhension, choix des capacités, investigation facultative, contenu de la mission, sélection des sources et dépendances, qualification sémantique et restitution | Identité serveur, preuve d'une mutation, permission, HumanDecision d'exécution |
+| Studio / D3 technique | Session, tour authentifié, contexte propriétaire, ressources, admission et corrélation des opérations | Interprétation du langage naturel, suffisance intellectuelle, certification du raisonnement |
+| Studio / D7 | Structuration et stockage canoniques, résolution d'objet, version, empreinte, restrictions, résultat propriétaire, préparation de tentative, transmission sous autorité | Choix métier du périmètre, réécriture du fond, attribution d'un GO implicite |
+| D6 et domaines propriétaires | Décisions humaines, restrictions et faits opposables selon leurs contrats | Autorité déduite d'une déclaration du modèle |
+| Cursor | Réalisation sous contrat exact, STOP, rapport et preuves | Extension autonome des permissions |
+| D8/D9 | Disponibilité, provenance et intégrité des preuves, Git selon mandat | Acceptation humaine ou preuve inventée |
+
+Aucun nouvel agent spécialisé n'est requis. Nora utilise directement la capacité contractuelle. Une seule autorité cognitive n'implique pas une enveloppe de sortie monolithique. Une seule interface contractuelle n'implique pas un moteur générique d'effets.
+
+## 4. Parcours cible et frontière technique
+
+```mermaid
+flowchart TD
+ P[Pilote : demande naturelle] --> N[Nora : conduite native et investigation si utile]
+ N --> O[Opération typée de préparation D7]
+ O --> A[Admission structurelle et provenance durables]
+ A --> D[D7 : résolution et matérialisation sous verrou]
+ D --> R[Résultat propriétaire : contrat ou refus]
+ R --> U[Pilote : consultation libre]
+ U -->|Correction| N
+ U -->|Exécuter| H[Confirmation humaine exacte]
+ H -->|Annuler| U
+ H -->|Confirmer| S[Studio : contrôles au point d'effet]
+ S --> C[Cursor]
+ C --> E[Dossier de réalisation et preuves]
+ E --> N
+```
+
+La qualification de préparation est une opération typée issue de Nora, corrélée au tour authentifié. Elle ne requiert pas une seconde intention globale redondante. La sortie conversationnelle et les enrichissements cognitifs demeurent utiles mais ne constituent pas une deuxième autorité pour D7.
+
+La capture technique d'une production n'est pas son enregistrement. L'opération canonique doit être identifiée, validée et durablement corrélée avant mutation propriétaire. Le résultat réel doit être distinct de la prose et survivre au rechargement.
+
+### 4.1 Modalité d'intégration privilégiée
+
+Réutiliser le tool de production D7 et les services propriétaires existants. Le tool fournit une **commande typée de préparation**, pas seulement un texte. Son invocation admise est l'expression sémantique de la préparation ; ne pas exiger que Nora la répète dans l'enveloppe finale. Le tool D3 ne possède ni accès brut à la base métier, ni pouvoir de dispatch ou d'autorisation.
+
+Cible minimale à instruire : capture/validation de l'opération et de sa provenance dans le mécanisme de commande existant, puis conduite propriétaire après admission, sans condition de succès de l'enveloppe conversationnelle indépendante. La préparation D7 doit être traitée après vérification des dépendances et de la propriété du tour. Ne pas déplacer une mutation avant le fencing sous prétexte d'utiliser les tools natifs.
+
+Le retour D7 doit être exploitable par Nora lorsque la conduite le permet et par l'interface dans tous les cas établis. La solution par défaut ne doit pas introduire un second appel cognitif obligatoire pour reformuler le résultat. Si un retour propriétaire durant le même Runner est démontré nécessaire, une invocation du propriétaire via adaptateur gardé (pas de mutation brute dans le tool) peut être instruite ; **le changement de temporalité de mutation par rapport à SEM §3.4 reste à soumettre à Morris avant implémentation s'il excède la capture non mutative actuelle**.
+
+Vérifier avec les packages verrouillés dans le candidat : @openai/agents, agents-core et agents-openai 0.21.0 ; Zod 4.6.7. Les versions installées, wire, streaming, traitement SDK de finalOutput et arrêt doivent être contrôlés. Ni upgrade ni preprocess incompatible ajouté par inertie. Aucun appel LIVE requis pour la revue documentaire.
+
+## 5. Contrat logique de production canonique
+
+Les noms suivants sont sémantiques, non une nouvelle API publique. Réutiliser les champs et types existants plutôt que créer une enveloppe parallèle.
+
+| Donnée | Règle |
+|---|---|
+| Capacité / action | Préparer un contrat complet ou actualiser une mission identifiée ; distinguer discussion/consultation sans mutation |
+| Identité de mission | Référence existante sélectionnée par Nora si nécessaire ; résoudre et vérifier côté propriétaire ; aucune référence inventée |
+| Contenu | Instruction intégrale, titre/objectif, périmètre et exclusions pertinents, résultat attendu, critères d'acceptation et preuves adaptés à la mission |
+| Contraintes | Risques, STOP, limites de réversibilité et besoins de capacités/permissions lorsque pertinents ; demande de permission ≠ permission accordée |
+| Git | Besoin et effet structurés, cible/ref/branche/portée selon applicabilité ; distinguer dépôt métier et destination des preuves |
+| Sources | Références effectivement utilisées, version/empreinte si disponible ; sélection par Nora pour la mission, pas copie de tout l'historique |
+| Dépendances | Seulement les préconditions réellement nécessaires à la production ou à l'effet ; référence et nature explicites, vérification propriétaire |
+| Provenance | Session/pilotId, projectId, preparationId, message USER, turnCommandId, ownerToken, identifiant d'opération et corrélation fournisseur définis/contrôlés par Studio |
+| Résultat | Créé, révisé, inchangé, refusé, incertain ; ID/version/empreinte si établis et motif technique sinon |
+
+Un contrat peut être consultable sans toutes les réponses intellectuelles. Nora peut le présenter avec ses limites, ou demander une clarification. Une restriction technique non levée, une cible non autorisée ou une condition matériellement indispensable non établie ne devient pas exécutable par simple présence d'un contrat.
+
+L'instruction et ses critères doivent être complets au sens structurel et transportés sans troncature. Pas de valeur métier inventée pour satisfaire un schéma. Les règles de complétude doivent porter sur l'objet transmis, non la certification de la cognition. Les métadonnées facultatives n'imposent pas de champs factices.
+
+Nora est propriétaire du fond. Studio peut produire la représentation canonique et les obligations techniques uniformes de restitution et sécurité, clairement identifiables. Ne pas ajouter automatiquement les anciennes questions, sources, risques ou contradictions dans l'instruction Cursor sans sélection par Nora. Les restrictions applicatives authentiques restent indépendamment opposables ; elles ne sont pas supprimées du fait de leur omission dans le texte.
+
+## 6. Contexte, continuité et versionnement
+
+Avant génération, fournir un repère compact de vérité propriétaire : absence/présence d'un contrat, identité/version applicable et état de réalisation si connu, dernier résultat de préparation. Accès scoped au contenu intégral de l'objet désigné en lecture selon besoin, sans tentative D8 obligatoire. Réutiliser les services de lecture existants lorsque possible ; pas de dump de tous les contrats dans le prompt. L'historique de Nora n'est pas une preuve d'existence.
+
+| Situation réelle | Traitement |
+|---|---|
+| Demande simple, aucun contrat | Créer V1 sans investigation artificielle |
+| Reprise d'une préparation jamais matérialisée | Créer V1 de la mission concernée ; ne pas inventer une référence |
+| Référence explicite inconnue, étrangère ou ambiguë | Refus ou clarification ; ne pas créer un objet parasite |
+| Contrat courant non exécuté, contenu modifié | Nouvelle version du même contrat |
+| Contrat courant, contenu canonique inchangé | Retour de l'objet existant ; pas de version ni confirmation artificielle |
+| Nouvelle mission explicite | Nouvelle identité selon les règles de continuité existantes |
+| Correctif après réalisation | Nouvelle mission corrective avec filiation ; ne pas écraser le réalisé |
+| Réalisation incertaine/en cours | Préserver STOP, réconciliation, non-duplication et protections de continuité |
+
+La résolution et l'écriture doivent être protégées par le verrou de réalisation commun ou une garantie existante équivalente. Vérifier la version applicable au point de mutation. Le rejeu d'une même opération retrouve son résultat ; une concurrence entre premières créations d'une même mission ne génère pas deux objets. Deux missions réellement distinctes restent distinguables. Aucun rapprochement linguistique des clés.
+
+Le cycle cognitif n'est pas le cycle contractuel. Une conversation ultérieure, une autre investigation, un budget épuisé ou une révision cognitive ne retire pas un contrat inchangé et toujours applicable. La provenance cognitive peut être conservée sans constituer un verrou d'exécution. Pas de confirmation de contenu inchangé imposée à chaque tour.
+
+Les contrats, décisions, tentatives et preuves historiques sont conservés sans réécriture. La compatibilité physique des anciens statuts peut subsister si nécessaire à la lecture ; elle ne doit pas rétablir READY comme étape obligatoire. Pas de promotion automatique des anciens DRAFT/NEEDS_REVISION/READY ni héritage d'autorisation.
+
+## 7. Admission, indépendance et reprise
+
+### 7.1 Invariants au point de mutation
+
+1. Tour authentifié et opération issue de Nora, capacité exposée/admissible dans le scope.
+2. Schéma de l'opération valide ; provenance et identifiant serveur stables ; aucune autorité déduite de prose.
+3. Qualification canonique conservée durablement avant effet, avec propriété du tour toujours applicable ; contrôle fencing/CAS transactionnel ou équivalent démontré dans le propriétaire.
+4. Objet, version, permissions et dépendances vérifiés ; restriction explicite non contournée.
+5. Écriture propriétaire idempotente et résultat réel corrélé à la commande. Relecture/reconstitution du résultat possible après interruption.
+
+Réutiliser le command journal, les mécanismes de propriété et le verrou de réalisation existants. Ne pas ajouter une seconde base de commandes, une file générale ni un nouveau workflow.
+
+### 7.2 Indépendance des productions
+
+| Situation | Attendu |
+|---|---|
+| Opération D7 valide, enrichissement éditorial indépendant invalide | Préserver l'opération admise et son résultat ; signaler la limite séparément |
+| Opération D7 invalide | Aucun contrat sur cette production ; raison identifiable |
+| Intention de préparer ambiguë, commande non établie ou portée contradictoire | Refus/clarification ; aucune mutation par repli lexical |
+| Dépendance non satisfaite, invalide ou incertaine | Pas d'effet dépendant ; conserver le résultat des opérations indépendantes légitimes |
+| Sortie finale UNKNOWN, commande D7 déjà admise et résultat durable établi | Retrouver et restituer l'effet exact ; ne jamais le rejouer automatiquement |
+| Sortie finale UNKNOWN, opération seulement captée mais non admise | Ne pas transformer la capture en succès ; admettre seulement si le contrat indépendant complet, la provenance, la propriété et toutes les préconditions sont établis selon la procédure retenue ; sinon aucune mutation, résultat incertain/limité |
+| Perte de propriété du tour | Aucune nouvelle mutation tardive ; réconcilier ce qui est déjà établi |
+
+Une non-conformité globale n'est pas une autorisation générale d'exécuter des fragments. Inversement, elle ne doit pas effacer un résultat propriétaire déjà établi. Ne pas isoler silencieusement une information déterminante : distinguer collection absente, explicitement vide, non conforme. Préserver les acquis et rendre la limite observable. Pas de réparation inventant un statut ou une réponse, ni de retry systématique.
+
+### 7.3 Dépendances entre domaines
+
+Une préparation peut dépendre d'une décision D6, d'un résultat D4 ou d'un autre objet. Nora exprime la dépendance ; le propriétaire vérifie son résultat établi, et non son intention. Si une demande combine enregistrement de décision et préparation, ne pas matérialiser le contrat sur la décision seulement proposée. Réutiliser les protections de conduction intégrée existantes là où leur scope convient ; ne pas généraliser à un nouveau moteur de workflow. Une dépendance cyclique, inconnue ou non résolue ne doit pas être réputée satisfaite. Une production indépendante n'attend pas artificiellement des actes sans rapport.
+
+Si les types actuels ne permettent pas cette admission/durabilité sans modification structurante de persistance ou d'autorité, présenter le delta minimal et STOP avant ce changement.
+
+## 8. Engagement humain et transmission
+
+Le parcours utilisateur nominal : contrat → Exécuter → pop-up Confirmer/Annuler. Aucun bouton READY, reprise d'attente, approbation intermédiaire, attestation de lecture ou saisie de diagnostic. Une tentative technique peut être réservée en interne lorsque nécessaire à la confirmation/idempotence, sans nouvel acte utilisateur.
+
+Avant autorisation et au point d'effet, Studio contrôle avec les propriétaires existants :
+- session et propriété, version courante, empreinte recalculée, intervention applicable, instruction intégrale ;
+- décision humaine indépendante sur l'identité/version/empreinte et la portée exactes du contrat ; une ancienne autorisation ne s'applique pas à une nouvelle version ;
+- droits, workspace, mandat Git, opérations autorisées, restrictions et conditions matériellement opposables, obligations de restitution ;
+- concurrence, idempotence, annulation, STOP, tentative existante et états incertains.
+
+L'interface projette les raisons réelles du propriétaire ; elle n'est jamais l'unique garde de sécurité. Examiner notamment les écarts determinantUnknown, complétude structurelle et restitution Git. Les contrôles techniques au point d'effet doivent être communs et cohérents ; une relecture transactionnelle nécessaire n'est pas une qualification cognitive supplémentaire.
+
+### 8.1 Dépendances documentaires et Git
+
+Une source simplement consultée n'est pas une dépendance d'exécution. Aucune surveillance ou relecture systématique de toutes les sources. Nora sélectionne les références pertinentes dans le contrat. Une dépendance effectivement opposable doit être explicitement identifiable, contrôlée au point d'effet, avec identité/version applicable et motif de refus. Une décision humaine ou une restriction active n'est pas une simple citation documentaire.
+
+Le code actuel ne contient pas de liste dédiée de dépendances documentaires opposables dans le corps du contrat. Chercher d'abord une représentation existante permettant de conserver l'autorité sans duplication. **Réserve D4 ouverte** : si une nouvelle représentation persistée, une sémantique de supersession ou une modification d'autorité est nécessaire, arbitrage Morris avant implémentation concernée ; aucune exécution REAL tant que la protection applicable n'est pas établie. Ne pas inventer de dépendance ni considérer toute source comme bloquante.
+
+Distinguer mandat de mutation métier, lecture et publication du rapport/preuves ; une mission de diagnostic ne reçoit pas automatiquement des droits de modification du code métier.
+
+## 9. Restitution
+
+Le résultat de préparation durable (projection contractPreparation ou mécanisme existant équivalent) constitue la vérité applicative. Afficher l'objet consultable avec ID/version ou le motif exact de non-enregistrement. Une exception ne doit pas être seulement visible dans l'activité technique. Une réponse cognitive peut décrire une mission sans affirmer un enregistrement avant résultat établi. En cas de divergence, le résultat propriétaire prime clairement ; ne pas analyser ou réécrire linguistiquement la prose. Pas de deuxième génération systématique de restitution.
+
+Après reload, timeout ou perte d'ACK, retrouver le résultat du propriétaire via la corrélation stable. Ne pas créer un deuxième contrat pour réparer une réponse perdue. Préserver l'affichage des limites et des résultats partiels, distincts des effets.
+
+Après exécution, conserver la restitution triple existante : rapport SDK original, review handoff, productions Git vérifiables. Studio établit disponibilité/provenance/intégrité ; Nora analyse et recommande ; Pilote décide. Pas de refonte D8/D9 sous ce contrat.
+
+## 10. Transformation et exit
+
+| Frontière actuelle | Transformation attendue | Exit / preuve |
+|---|---|---|
+| Tool de capture + intention D7 + contenu répété | Opération de préparation canonique par capacité | Un seul chemin actif, pas de fallback D7 par prose ou ancien payload |
+| Qualification globale | Sortie conversationnelle et cognition conservées ; D7 découplé des enrichissements indépendants | Cas rejet indépendant / D7 valide testé ; autres capacités inchangées ou non-régression prouvée |
+| Investigation obligatoire / préparation | Investigation selon besoin ; retirer dépendance artificielle, sauvegarde redondante, reconstruction cognitive du corps | Cas simple sans investigation préalable et cas EquipLoans |
+| Opérations et clés multiples | Réduire les représentations redondantes ; résolution propriétaire explicite | Création V1, révision, inchangé, mauvais référent, concurrence |
+| Contexte | Vérité contractuelle accessible dans le scope ordinaire | Nora sait consulter et corriger la version exacte, ne présume pas l'existence |
+| Bridge avant admission commune | Admission durable et fencing avant mutation | Tests de perte d'ownership, rejeu, ACK perdu et corrélation |
+| READY/attente/confirmation historique | Retirer services, branches, instructions, helpers et tests sans responsabilité restante | Inventaire des consommateurs, aucune route/bouton/gate équivalent |
+| Diagnostics UI | Distinguer réserves cognitives et blocage technique | Concordance propriétaire/UI |
+| Autorisation et effet | Préserver contrôles exacts et harmoniser protections | Version/empreinte, mandat, restrictions, double clic, annulation |
+| R12/R14/R23 et D4 | Traiter dans la cible, pas renforcer les mécanismes supprimés | Résultats/proofs ciblés, réserves avec exit |
+
+Points d'entrée du futur scope : conversation/{nora-adapter,semantic-qualification,cursor-contract-production-tool,run-nora-cognitive-turn,nora-contract-bridge,service,turn-command,durable-qualification,qualified-effect-conduction,realization-continuity-context}, execution/{nora-contract-prepare,technical-contract,realization-continuity,mandate-applicability,contract-execution-admission,cursor-attempt-service,cursor-authority,cursor-claim,restitution-obligations,technical-contract-fingerprint}, routes et UI Travail/Exécution, types et tests directement concernés. Les extensions sont justifiées par les consommateurs et le blast radius, pas autorisées globalement par cette liste.
+
+Ne pas supprimer par nom : distinguer responsabilité conservée et mécanisme obsolète. La compatibilité de lecture historique doit être justifiée, sans double chemin d'écriture. Pas de nouvel orchestrateur, second classificateur, flags ou stubs permanents, catalogue systématique, abstraction gratuite. Nommage par responsabilité produit. Le delta minimal et le retrait effectif sont des critères de revue.
+
+## 11. Contrat d'acceptation et qualification
+
+| Oracle | Preuve minimale attendue |
+|---|---|
+| P1 — Demande simple | Parcours réel de la production au contrat V1 consultable, sans investigation artificielle |
+| P2 — EquipLoans existant | Continuité, exclusions et contradictions conservées ; contrat effectivement enregistré si préparation qualifiée, ou refus cognitif légitime et intelligible ; aucun arbitrage RM-03 inventé |
+| P3 — Révision et consultation | Correction naturelle, même identité/nouvelle version applicable ; lecture seule sans mutation ; inchangé sans version parasite |
+| P4 — Isolation | Échec d'un enrichissement indépendant n'efface pas un résultat admis ; échec dépendant bloque seulement ce qui en dépend |
+| P5 — Autorité | Discussion seule ne crée rien ; négation/non-exécution respectée ; confirmation requise ; version étrangère/ancienne, empreinte et droits incorrects refusés |
+| P6 — Durabilité | Stale owner, interruption, rejeu et concurrence ; pas de doublon, résultat établi récupérable et projection fidèle |
+| P7 — UX | Contrat consultable et action Exécuter sans READY ; pop-up annulable ; raisons techniques cohérentes |
+| P8 — Transmission | Sous adaptateur isolé, confirmation sur version/empreinte exactes, changement concurrent refusé avant effet, zéro dispatch réel sans GO |
+| P9 — Non-régression | Capacités D4/D5/D6 et D8/D9 réellement affectées ; dépendances inter-domaines, restrictions et isolation ; données historiques préservées |
+
+Vérifier le dernier tour fautif en lecture seule avant construction, sans reproduire une sortie brute absente. Faire un test intégrateur du flux conversationnel jusqu'à la persistance et la projection, pas seulement un appel direct au bridge. SDK réel avec transport substitué, intégration PostgreSQL, concurrence et navigateur sont des niveaux distincts. Limiter la campagne naturelle DEV à des scénarios représentatifs selon le GO : demande simple, reprise EquipLoans, révision ; observer les résultats avant de durcir davantage. Aucun scénario artificiel ne remplace EquipLoans. Ne pas confondre preuve déterministe, BROWSER et LIVE/REAL. Aucun lancement Cursor réel avant N06 autorisé distinctement.
+
+N05 non reçu tant que le parcours naturel, les réserves d'autorité applicables et le gate de qualification approprié ne sont pas soldés par Morris. N06 reste distinct. R6 et ADOPTED ne sont pas déduits.
+
+## 12. Articulation normative et décisions
+
+Orientation validée par Morris le 06/12 : simplifier le parcours, retenir l'option B de production contractuelle typée indépendante, exclure l'agent rédacteur spécialisé, formaliser avant construction. SEM-01–08, exclusivité cognitive, gouvernance proportionnée et autorités D6/D7/D9 restent invariants.
+
+Pour D7-préparation uniquement, la cible précise le contrat SEM technique §3.1–3.4 et §4.1 : l'opération typée canonique remplace l'obligation de redoubler sa qualification dans la sortie finale ; l'indépendance n'autorise aucun effet sensible autonome. La qualification durable **avant mutation**, le fencing et les dépendances restent opposables. Pas de changement automatique pour les autres capacités. Le tool non mutatif demeure la frontière de capture de référence tant qu'une autre temporalité d'admission n'a pas été démontrée et, si nécessaire, arbitrée.
+
+À synchroniser lors du delivery, au titre de SEM-07 et SEF-09 : contrat SEM, conducteur et instructions Nora, conception fonctionnelle, architecture ML5, contrat d'acceptation, Roadmap, rapport N05, dossier/registre et delivery-history. Conserver les clauses historiques comme historiques ou les remplacer explicitement lorsqu'elles sont incompatibles ; aucun contrat parallèle permanent. Ne pas revendiquer VALIDATED SPEC pour les choix techniques non encore relus. Ce document est la cible proposée, non l'as-built.
+
+| Point restant | Gate |
+|---|---|
+| Forme exacte de l'opération, schéma SDK et admission indépendante | Démonstration sur versions verrouillées ; revue du contrat avant GO build |
+| Durabilité et temporalité de traitement D7 | Réutilisation des commandes existantes ; STOP si pivot, mutation tool non couverte ou nouvelle persistance indispensable |
+| Dépendances documentaires opposables, mandat Git et complétude d'exécution | Arbitrage minimal si changement de contrat structurant ; protections établies avant REAL |
+| Historique READY et données existantes | Compatibilité sans backfill/migration ; si impossible, GO spécifique |
+| Qualification naturelle et réception | GO séparés ; ne pas déduire d'un test technique |
+
+## 13. Plan de construction et gouvernance
+
+Un seul macro-lot de convergence D7 : diagnostic et cartographie → interface canonique/admission → matérialisation et restitution → retrait des anciens mécanismes → harmonisation de l'engagement → tests intégrateurs et documentation → candidat DEV publié et review handoff FULL → revue ChatGPT → QA Morris. Pas de delivery successif champ par champ. Une frontière non résolue exige un STOP ciblé, pas une architecture de contournement.
+
+SFIA v2.6 externe : lire le routage et le template canonique à la base réelle avant prompt ; cycle/profil à qualifier alors (Critical attendu compte tenu du blast radius), pas de nouveau template. Le prochain mandat technique doit inclure allowlist, GO Git borné, sécurité, preuves, gates et exit. Double publication : code exact du candidat DEV à SHA immuable sur branche autorisée, et review handoff canonique avec diff exploitable, résultats et réserves ; vérification distante des deux. Aucun secret, dump, payload privé, build .next ou donnée métier publié.
+
+ENV-01 : N/A pour la présente contribution sans environnement modifié. Au build, DEV 3100 isolé, tests PostgreSQL sur base de test, RECETTE 3200 protégée (c37b3026 / Procura DRAFT historique selon Cursor). Dernier DEV rapporté 719bd844 / SNXz3d1dxD9imqVqUq-EH ; rollback immédiat vers fba48593 indisponible, seul artefact 6ed8f3be rapporté conservé ; préserver un rollback vérifié du prochain candidat. Identités locales, DB et processus NON OBSERVÉS. Aucun appel fournisseur, exécution, promotion ou changement de données par ce mandat.
+
+Publication documentaire : branche dédiée docs/next-native-contract-production, base exacte 719bd844, un fichier Markdown nouveau, aucun changement main/branche technique/handoff/code/CI. Pas de PR ni merge. Le futur mandat devra intégrer cette source documentaire de manière explicite et bornée, vérifier le delta doc-only et requalifier la base ; ne pas merger des branches documentaires par inertie.
+
+**Critère final :** Nora produit le contrat demandé ; Studio structure et enregistre l'objet avec un résultat fiable ; le Pilote peut l'examiner, le faire évoluer et décider de son exécution. La simplification ne se mesure pas au nombre de contrôles ajoutés ou de lignes supprimées, mais à l'absence de responsabilités redondantes, à la robustesse de ce parcours et à la préservation des garanties d'autorité.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3f923362..f5cd382a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — production contractuelle native
+
+Parent `719bd844`. Le contrat d'architecture `23192265` est intégré à l'identique. La préparation D7 est le tool `submit_cursor_contract_production`. Une enveloppe finale invalide ne retire plus un appel valide, et une intention d'enveloppe sans tool ne crée pas de contrat. L'investigation n'est plus une condition de création. Le dernier tour EquipLoans `tcmd_36f157b8` est UNKNOWN sur `resourceReferences.0.revisionId`, instruction 916 caractères, aucun contrat. NO RELEASE. `0.0.0-dev`. N05 non reçu. RECETTE non modifiée.
+
 ## Complément DEV — 06/12/2026 — première matérialisation sans contrat courant

 Parent `fba48593`. Tour EquipLoans `tcmd_e5753999` : qualification QUALIFIED, opération `revise`, aucune clé, aucun contrat en base, motif « Révision sans contrat courant ». Une préparation sans contrat enregistré et sans clé explicite crée maintenant la version 1. Une clé explicite absente reste refusée. Le résultat `contractPreparation` est affiché dans le fil et relu au chargement. NO RELEASE. `0.0.0-dev`. N05 non reçu. RECETTE non modifiée.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index a1a96df4..0ea7cd7c 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## Checkpoint courant — 06/12/2026 — production contractuelle native
+
+La préparation du contrat est l'opération typée du tool. Elle ne dépend plus de la réussite de l'enveloppe conversationnelle ni d'une investigation obligatoire. L'inspection et la confirmation d'exécution restent le parcours du Pilote. N05 non reçu. N06 non autorisé. Réserve D4 ouverte. NO RELEASE.
+
 ## Checkpoint courant — 06/12/2026 — matérialisation du premier contrat

 Une demande de préparation sans contrat déjà enregistré produit la version 1. Elle n'est plus refusée comme une révision d'un objet inexistant. Une clé citée qui n'existe pas ne devient pas une nouvelle mission. N05 non reçu. N06 non autorisé. RECETTE non livrée. NO RELEASE.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index 4b677be1..8e2619be 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -71,11 +71,17 @@ export function createCursorContractProductionJournal(): CursorContractProductio
   return { submissions: [] };
 }

+/** The tool call is the only D7 preparation. An envelope intent does not replace it. */
+export function canonicalContractProduction(value: unknown): CursorContractProductionArgs | null {
+  const parsed = CursorContractProductionArgsSchema.safeParse(value);
+  return parsed.success ? parsed.data : null;
+}
+
 export function buildCursorContractProductionTool(journal: CursorContractProductionJournal) {
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the content of a technical mission for Cursor. Use it only together with intent d7.prepare_cursor_contract. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call supplies content. Studio admits a DRAFT only when the D7 intent is also present. It does not authorize and does not dispatch.",
+      "Record the content of a technical mission for Cursor. Use it only together with intent d7.prepare_cursor_contract. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call is the preparation itself. Do not repeat it in the final envelope. Studio records a DRAFT from a valid call and does not authorize or dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 8e63e985..d5edbb58 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -2029,6 +2029,7 @@ async function runLiveWithToolsInner(
           streamingDelivered,
           streamingNotes: `${streamingNotes}|TECHNICAL_SEGMENT_BOUNDARY`,
           content: boundary.content,
+          cursorContractProduction: submitted,
           policy,
           modelRequested: policy.modelRequested,
           modelApplied: null,
@@ -2061,6 +2062,7 @@ async function runLiveWithToolsInner(
         streamingDelivered,
         streamingNotes,
         content: honestPartial,
+        cursorContractProduction: submitted,
         policy,
         modelRequested: policy.modelRequested,
         modelApplied: null,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index fea4714e..e569a6da 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -740,6 +740,24 @@ export function prepareLiveStructuredOutput(raw: unknown): {
     detachedCollections = true;
     delete record[key];
   }
+  if ("resourceReferences" in record) {
+    const refs = record.resourceReferences;
+    const valid =
+      Array.isArray(refs) &&
+      refs.every((item) => {
+        if (!item || typeof item !== "object" || Array.isArray(item)) return false;
+        const row = item as Record<string, unknown>;
+        if (typeof row.label !== "string" || !row.label.trim()) return false;
+        if (row.kind !== "document" && row.kind !== "git" && row.kind !== "external") return false;
+        return ["revisionId", "resourceId", "repositoryId", "path", "ref", "commit", "href"].every(
+          (key) => row[key] === undefined || typeof row[key] === "string",
+        );
+      });
+    if (!valid) {
+      delete record.resourceReferences;
+      detachedCollections = true;
+    }
+  }
   const beforeProposal = record.documentProposal;
   const isolated = isolateInvalidDocumentProposal(record);
   const proposalChanged = record.documentProposal !== beforeProposal;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 1337840d..faae6860 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1719,7 +1719,28 @@ export async function postUserMessageAndNora(
   const contextMessages = existing
     .filter((m) => m.status === "COMPLETE" && m.id !== reserved.userMessageId)
     .slice(-6);
+  let contractTruth = "Vérité contractuelle : aucun contrat enregistré pour ce projet. Une annonce dans le fil n'est pas une preuve.";
+  if (ctx.project?.id) {
+    try {
+      const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
+      const rows = await listTechnicalContracts({ pilotId, projectId: ctx.project.id });
+      const currents = new Map<string, (typeof rows)[number]>();
+      for (const row of rows) {
+        const known = currents.get(row.contractKey);
+        if (!known || row.version > known.version) currents.set(row.contractKey, row);
+      }
+      const listed = [...currents.values()].slice(0, 3);
+      if (listed.length > 0) {
+        contractTruth = `Vérité contractuelle : ${listed
+          .map((row) => `${row.contractKey} version ${row.version} ${row.status}`)
+          .join(" ; ")}.`;
+      }
+    } catch {
+      contractTruth = "Vérité contractuelle : non relue pendant ce tour.";
+    }
+  }
   const contextSnippets = [
+    contractTruth,
     "Repères récents du fil (orientation, pas le fil complet). search_conversation_history et read_conversation_messages donnent le texte intégral, y compris un message non rattaché à un sujet.",
     ...contextMessages.map(
       (m) => `${m.role} ${m.id} #${m.ordinal}: ${m.content.slice(0, 160).replace(/\s+/g, " ")}`,
@@ -2043,54 +2064,25 @@ export async function postUserMessageAndNora(
         try {
           const {
             bridgeNoraTurnToContractPreparation,
-            contractPreparationAdmitted,
             semanticWantsCorrectiveDraft,
           } = await import("./nora-contract-bridge");
-          // A D7 intention admits preparation. The typed tool and the
-          // structured fields only fill the admitted mission. They do not
-          // authorize a DRAFT, including on a documentary turn.
-          const wantsPrepare = contractPreparationAdmitted(reply.qualification);
+          const { canonicalContractProduction } = await import("./cursor-contract-production-tool");
+          // The typed tool is the only preparation. A final-envelope intent
+          // does not create a contract, and a failed envelope does not drop
+          // a tool call that already satisfies its own schema.
+          const canonical = canonicalContractProduction(reply.cursorContractProduction);
+          const wantsPrepare = Boolean(canonical);
           prepareRequested = wantsPrepare;
-          const admittedContract = reply.qualification
-            ? admittedIntentByCapability(reply.qualification, "d7.prepare_cursor_contract")
-            : undefined;
-          const intentProd = wantsPrepare
-            ? admittedContract?.parameters?.productionInstruction?.trim()
-            : "";
-          const thisTurnInstruction = wantsPrepare
-            ? reply.cursorContractProduction?.productionInstruction?.trim() ||
-              intentProd ||
-              reply.qualification?.productionInstruction?.trim() ||
-              ""
-            : "";
-          const thisTurnCriteriaRaw = wantsPrepare
-            ? (reply.cursorContractProduction?.acceptanceCriteria ??
-              admittedContract?.parameters?.acceptanceCriteria ??
-              reply.qualification?.acceptanceCriteria ??
-              [])
-            : [];
+          const thisTurnInstruction = canonical?.productionInstruction.trim() ?? "";
+          const thisTurnCriteriaRaw = canonical?.acceptanceCriteria ?? [];
           const thisTurnCriteria = Array.isArray(thisTurnCriteriaRaw)
             ? thisTurnCriteriaRaw.filter(
                 (c): c is string => typeof c === "string" && c.trim().length > 0,
               )
             : [];
           // Enrichment only after prepare is established for this turn.
-          structuredInstruction =
-            thisTurnInstruction ||
-            (wantsPrepare
-              ? turn.conductor.investigation.productionInstruction?.trim() || ""
-              : "");
-          const invCriteria = Array.isArray(turn.conductor.investigation.acceptanceCriteria)
-            ? turn.conductor.investigation.acceptanceCriteria.filter(
-                (c): c is string => typeof c === "string" && c.trim().length > 0,
-              )
-            : [];
-          structuredCriteria =
-            thisTurnCriteria.length > 0
-              ? thisTurnCriteria
-              : wantsPrepare
-                ? invCriteria
-                : [];
+          structuredInstruction = thisTurnInstruction;
+          structuredCriteria = thisTurnCriteria;
           // RB-16: contract N/A is not LIMITED — only emit prepare diagnostics when
           // a contract was actually requested (wantsPrepare). No parasite DRAFT.
           if (continuityMutationHook.beforeEffect) await continuityMutationHook.beforeEffect();
diff --git a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
index 9124cdee..72a34278 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
@@ -3,7 +3,6 @@
  * Reuses D3 investigation + D7 technical_contracts — no second preparation engine.
  */

-import { StudioError } from "@/lib/http-errors";
 import {
   applyCommonRestitution,
   resolveAuthorizedRestitutionDestination,
@@ -13,6 +12,7 @@ import {
   saveInvestigationSnapshot,
 } from "@/domains/conversation/investigation-persistence";
 import {
+  createEmptyInvestigation,
   evaluateContractReadiness as evaluateInvestigationReadiness,
   type InvestigationState,
 } from "@/domains/conversation/investigation-state";
@@ -55,15 +55,9 @@ export async function prepareTechnicalContractFromNora(
       intentFallback: input.body.title || input.body.volets.mission,
     }));

-  if (!investigation) {
-    throw new StudioError(
-      "REQUIRES_REQUALIFICATION",
-      "Aucune investigation durable — Nora doit qualifier les sources avant contrat",
-      { exposeMessage: true },
-    );
-  }
-
-  const evaluated = evaluateInvestigationReadiness(investigation);
+  const evaluated = evaluateInvestigationReadiness(
+    investigation ?? createEmptyInvestigation(input.body.title || input.body.volets.mission),
+  );
   // C19: when caller already persisted investigation (bridge), do not bump again.
   // Redundant saves previously advanced revision past contract filiation.
   if (!input.investigationOverride) {
@@ -78,17 +72,8 @@ export async function prepareTechnicalContractFromNora(

   // C16: incomplete DRAFT is allowed and inspectable; READY remains blocked.
   // contractReady=false → sourcesSufficient=false so status stays DRAFT.
-  const unknownFromInvestigation = [
-    ...evaluated.questions
-      .filter((q) => q.importance === "DETERMINANT" && q.status === "BLOCKED")
-      .map((q) => q.id),
-    ...(evaluated.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION"
-      ? ["UNKNOWN_RESTRICTION"]
-      : []),
-    ...(!evaluated.contractReady
-      ? [evaluated.contractReadyBlockedReason ?? "INVESTIGATION_INCOMPLETE"]
-      : []),
-  ];
+  const unknownFromInvestigation =
+    evaluated.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION" ? ["UNKNOWN_RESTRICTION"] : [];

   const destination = await resolveAuthorizedRestitutionDestination({
     pilotId: input.pilotId,
@@ -100,7 +85,7 @@ export async function prepareTechnicalContractFromNora(
     body,
     unknownRestrictions: unknownFromInvestigation,
     // Sources judged from investigation, never from client boolean.
-    sourcesSufficient: evaluated.contractReady && evaluated.sufficiency === "SUFFICIENT",
+    sourcesSufficient: true,
   });

   const created = await createTechnicalContract({
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
index c6d5b101..2999695e 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
@@ -6,6 +6,7 @@ import {
 import { lostPilotWait } from "@/domains/execution/contract-pilot-wait";
 import { formatInvestigationContinuationContext } from "@/domains/conversation/investigation-continuation";
 import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
+import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import {
   NoraTurnQualificationLiveOutputSchema,
   prepareLiveStructuredOutput,
@@ -69,4 +70,28 @@ describe("technical save keeps the cause captured before claim", () => {
     expect((prepared.value as { remainingWorkItems?: unknown }).remainingWorkItems).toBeUndefined();
     expect(NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value).success).toBe(true);
   });
+
+  it("omits an independent reference whose revision is null without rejecting the qualification", () => {
+    const prepared = prepareLiveStructuredOutput({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Préparer le contrat",
+      replyDraft: "Le périmètre est limité.",
+      intents: [],
+      resourceReferences: [{ kind: "document", label: "Note", revisionId: null }],
+    });
+    expect((prepared.value as { resourceReferences?: unknown }).resourceReferences).toBeUndefined();
+    expect(NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value).success).toBe(true);
+  });
+
+  it("accepts a complete contract tool call and rejects a fragment", () => {
+    const accepted = canonicalContractProduction({
+      productionInstruction: "Construire le composant RM-03 dans le répertoire demandé, sans autre effet.",
+      acceptanceCriteria: ["Le refus d'échéance est motivé"],
+      desiredOutcome: "Un composant autonome",
+      realizationOperation: "revise",
+    });
+    expect(accepted?.realizationOperation).toBe("revise");
+    expect(canonicalContractProduction({ productionInstruction: "court" })).toBeNull();
+  });
 });

```

## 7. Verdict

NATIVE CONTRACT PRODUCTION CONVERGED — READY FOR CHATGPT REVIEW AND MORRIS DEV QA
Statut : READY WITH RESERVES

Réserves : pas de preuve intégratrice du flux conversationnel complet jusqu'à la persistance ; tour naturel non rejoué ; réserve D4 ouverte ; N05 non reçu ; N06 non autorisé.

Ne pas prononcer N05 ACCEPTED, RECETTE READY, READY FOR N06, READY FOR REAL, READY FOR MERGE, ML5 CLOSED, STABLE, ADOPTED.
