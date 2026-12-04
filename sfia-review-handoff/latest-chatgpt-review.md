# SFIA Studio Next — Diagnostic de l'échec LIVE du rattachement

Cycle 09 — QA / Standard — RUN
Date : 2026-12-04 16:45 CET
Delivery concerné : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-WORK-ATTACHMENT

Verdict : ROOT CAUSE PARTIALLY ESTABLISHED — EVIDENCE GAP

La chaîne produit est établie. Le texte exact renvoyé par le modèle n'a pas été conservé. N02 n'est pas reçu. Aucune correction n'est faite dans ce cycle.

## Git et runtime

Worktree : /Users/morris/Projects/sfia-wt-next-cognitive-attachment-20261204
Branche : fix/next-cognitive-work-attachment
HEAD : 4ba2ce87fb6faa954a9144bc1f2bf1f963037efc
Parent : 3a4ecb6704773d52ee881ec3c5fa159b35437741
Premier correctif : 2e1985354f098cbf624b58d644fe5fd1b5b8ce47
origin/main : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
Source : a21c0c50b6a9326804ad60ea9597c647cdd2b271
Arbre web : dcd1806c6cda998688e00649a3b232e95fa50f6a
Snapshot inchangé : 0a8287631a5453d5e28070870e538c257b2568c8, même source.
Handoff d'entrée : 71e863f5a776143a9ffbd4ae152ea548cd405407
Suivi local : uniquement .tmp-sfia-review/

RECETTE : PID 42507, parent 1, cwd du worktree détaché 4ba2ce87, port 3200.
Build servi : QUpBkuhIyHA8kcjAaPrky
Journal du tour : source_sha 4ba2ce87, build_id QUpBkuhIyHA8kcjAaPrky, lane RECETTE.
DEV : PID 6952, port 3100, build WbRA397NzCIeK0Hi_0fLt. Non modifié.
Base lue en READ ONLY : sfia_next_recette_ml4, port 5434.
Aucun appel fournisseur lancé par ce diagnostic.

## Tentative

Conversation Intervenio conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155
Préparation prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b
Projet proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0

Message utilisateur msg_f78995a0-3bc0-4722-990c-07d2ebb52027
Ordinal 26, 1066 caractères, 2026-12-04 16:26:00.304 Paris.
Le début est la demande de recherche approfondie sur la maintenance multisite.

Tour tcmd_1510d7b1-1d0f-4b04-8309-064515bb1a9a
Statut UNKNOWN, error_category UNKNOWN
Génération gen_0315c732-8510-4a16-99a3-023f2c15569b
Réponse msg_266f7e2a-0deb-4bf1-a67c-110fde5798f9, statut UNKNOWN, 214 caractères.
Texte : la phrase fixe ATTACHMENT_TECHNICAL_LIMIT.
Mis à jour 16:26:06.752 Paris. Durée observable : 6,4 s.

Une seconde demande identique, 1066 caractères, a échoué de la même façon une minute plus tard dans Equipéo, conversation conv_8a053e36, tour tcmd_cda5628d, génération gen_a4ed53c6. Même note, même mode, même statut. Ce n'est pas un défaut propre au travail ouvert d'Intervenio.

Le tour de 14:49, msg_9ec6899c, est l'échec antérieur sur le runtime 2611d937. Il n'est pas cet incident.

## Chronologie du tour Intervenio

15:26:00.271Z durable_lookup, tour absent.
15:26:00.323Z turn.accepted, operation op_15eaca9f.
15:26:00.474Z policy_selected, modèle gpt-6-luna, effort medium, profil analyse, tools vide, politique OPERATIONAL_PROVISIONAL.
15:26:01.085Z le tour est RUNNING.
15:26:06.737Z qualification documentaire NONE.
15:26:06.755Z turn.completed, attempts 1, tool_calls 0, turn_status UNKNOWN.

Aucun événement d3.nora.provider_attempt. Cet événement n'est pas émis par le probe. Son absence ne prouve pas l'absence d'appel.

## Ce qui est persisté

noraMode : openai-agents-sdk-live
semanticQualification.status : UNAVAILABLE
workDisposition : AWAIT_PILOT
relation absente
modelRequested : gpt-6-luna, effort medium, profile analyse
toolCallsObserved : 0
streaming non tenté
attempt unique : notes PROVIDER_SCHEMA_OR_OUTPUT, outcome UNKNOWN, providerContacted UNCERTAIN
usage : aucune ligne dans provider_usage_observations depuis 15:20 UTC
turnProjection.status : UNKNOWN
turnProjection.finalized : false
activité : kind uncertain, libellé « État de la réponse encore incertain »

Choix persistés :

1. attach_independent, « Traiter cette demande indépendamment », transmitText 1066, forceNewCognitiveWork true
2. attach_a7b17337f428, libellé tronqué à l'affichage sur l'objectif du travail, transmitText 1066, cognitiveWorkId cgw_036ffc8a-182b-4e38-9421-a7b17337f428

La demande transmise n'est pas coupée à 2000 caractères. Les deux actions sont distinctes.

Activité du tour : deux événements seulement.
1. nora.objective ANNOUNCED, « Orientation du travail à partir de la demande du Pilote »
2. nora.objective UNCERTAIN, « Résultat du tour inconnu »

## Cause de l'échec du probe

CONFIRMED. Le texte affiché est produit uniquement par attachmentLimitQualification kind technical, après isTechnicalQualificationFailure sur le probe.

run-nora-cognitive-turn.ts, lignes 1387-1420 : si le probe est exclusif et que la qualification est un échec technique, le conducteur n'est pas appelé. Le statut reprend celui du probe. Ici UNKNOWN. Le contenu devient la phrase fixe. remainingWork vaut ATTACHMENT_TECHNICAL.

isTechnicalQualificationFailure, lignes 592-608 : un statut autre que COMPLETE, avec une qualification ni QUALIFIED ni NEEDS_CLARIFICATION, est un échec technique. UNAVAILABLE + UNKNOWN entre dans cette branche.

La note PROVIDER_SCHEMA_OR_OUTPUT n'est écrite que dans le catch de runAttachmentQualification, nora-adapter.ts lignes 2226-2252. Le chemin où le SDK rend une sortie mais où le schéma local la refuse écrit attachment_relation_unusable et providerContacted YES. Ce n'est pas ce qui est stocké.

Donc run() a levé. categorizeProviderError, lignes 353-359, classe en PROVIDER_SCHEMA_OR_OUTPUT un message qui contient « Invalid output type », « schema validation » ou « invalid schema ». Le SDK, agents-core runner/turnResolution.js lignes 585-607, préfixe toute erreur de sortie finale par « Invalid output type ». processFinalOutput, agent.js lignes 555-563, fait JSON.parse puis outputType.parse, sans retirer les null ajoutés par le mode strict.

Le schéma du probe est AttachmentDecisionSchema, cognitive-work-attachment.ts lignes 23-26 : relation obligatoire, proposedCognitiveWorkId optionnel. La sérialisation locale du SDK 0.21.0, sans réseau, donne strict false, required limité à relation, et l'identifiant en type string.

Le prompt du probe concatène pourtant, run-nora-cognitive-turn.ts lignes 1317-1327 et 1355-1357, l'instruction « Émettre cognitiveWorkRelation=... ». Le champ attendu par le schéma est relation, pas cognitiveWorkRelation. Un objet qui ne contient que cognitiveWorkRelation échoue le parse Zod sur relation. Le SDK lève alors exactement la catégorie observée.

PROBABLE, non observé dans une charge utile conservée : c'est cette contradiction qui a fait rejeter la sortie. Le texte du modèle et le chemin Zod précis ont été jetés. Une sortie nulle sur l'identifiant optionnel échoue aussi le Zod, puisque optional() refuse null. Les deux défauts sont dans le contrat actuel. Le journal ne permet pas de les départager.

La durée de 6,4 s, répétée en 3,3 s sur Equipéo, est compatible avec un aller-retour modèle, pas avec un refus local instantané. Le contact reste marqué UNCERTAIN parce que le catch le force, lignes 2245. Aucune consommation n'est enregistrée parce que recordNoraProviderUsage n'est appelé qu'après un run() réussi, lignes 2255-2279. Ce n'est pas la preuve d'une consommation nulle.

Le conducteur n'a pas démarré. Aucun outil, aucun segment, aucun checkpoint depuis la livraison.

## Travaux candidats

CONFIRMED comme sélection conforme au code actuel, et REJECTED comme cause du rejet de schéma.

Travaux de la préparation, inchangés aujourd'hui :

- cgw_036ffc8a, OPEN, project_id null, révision 21, mis à jour le 2026-12-03 11:30:59 Paris, objectif « Évaluer une priorité fondée uniquement sur l'urgence... ». C'est le libellé du second bouton.
- cgw_6f53d87d, COMPLETE, rattaché au projet, révision 3
- cgw_8180af4c, COMPLETE, rattaché au projet, révision 9

listCognitiveWorksForPreparation fournit tous les travaux de la préparation. Le probe est exclusif dès qu'un travail est OPEN, RUNNING ou SUSPENDED. Le project_id nul n'est pas un filtre. Ce travail a été ouvert le 2026-12-03 00:32, avant l'existence du projet dans la même préparation. Aucun checkpoint créé depuis 15:20 UTC. Les comptes métier hors messages restent : 1 document, 1 révision, 1 décision, 5 acquis, 1 sujet, 2 points ouverts. Les messages passent de 25 à 27 par la demande et la réponse technique. Pas de mutation métier inattendue.

La présence du travail ouvert explique pourquoi le probe a été appelé. Elle n'explique pas pourquoi sa sortie a été rejetée. Equipéo, autre projet, a produit la même note.

## Propositions expirées

CONFIRMED, seconde anomalie, conséquence du statut UNKNOWN et non un second échec fournisseur.

Les choix sont persistés, distincts, et portent le texte complet. Ils ne sont pas actionnables.

service.ts lignes 5476-5480 : finalized n'est vrai que si le tour est COMPLETE. Le statut du tour UNKNOWN est recopié dans la projection.

turn-projection.ts lignes 317-328 : actionable exige finalized, même pour les choix de rattachement. L'exception UNKNOWN ne s'applique que si finalized est déjà vrai.

NoraConversation.tsx lignes 310-319 : un choix non actionnable est désactivé et accompagné de « Propositions expirées — consultation seule. »

Le test cognitive-final-reception.test.ts lignes 253-264 construit la projection avec finalized true. Le service, lui, écrit finalized false. Le test ne voit donc pas l'état réellement persisté.

La bannière, NoraConversation.tsx lignes 396-401, s'affiche quand l'activité vaut error. Son texte complet est : la dernière réponse n'a pas pu être consolidée entièrement, le texte saisi est conservé, aucune mutation n'est relancée automatiquement. « Limité » est le libellé d'activité limited, pas une nouvelle qualification. L'historique partiel est le reflet des deux événements réellement écrits.

## Écart déterministe

Les tests d'intégration scriptent une sortie `{relation:"INDEPENDENT"}` ou `{relation:"CLARIFY"}`, conforme au schéma, via un transport substitué. Ils ne soumettent pas au modèle l'instruction cognitiveWorkRelation. Les tests unitaires remplacent generateReply et n'exécutent pas le parse SDK. Le garde de sortie structurée du conducteur, bindLiveStructuredOutputGuard, n'est pas installé sur le probe.

Le succès déterministe prouve le chemin quand la sortie est déjà au bon schéma. Il ne prouve pas qu'un modèle réel, avec le prompt actuel, produit ce schéma.

## Hypothèses

REJECTED : indisponibilité du Web. Le probe n'a aucun outil par contrat. Le message technique ne dit pas que le Web est absent. Le conducteur n'a pas été atteint.

REJECTED : collision de cookie comme cause du rejet. Un state mismatch Better Auth est journalisé à 15:25:43Z, puis le tour est accepté dans la conversation Intervenio. Equipéo échoue indépendamment avec la même note.

REJECTED : travail hors scope ou mutation d'un travail non choisi. Le travail proposé appartient à la préparation, et il n'a pas été modifié.

UNKNOWN : charge utile exacte du modèle, nombre de tokens, identifiant de réponse fournisseur. Non conservés.

OBSERVÉ, non causal : TimeoutNegativeWarning d'environ -42,8 s après la fin du premier tour. La catégorie stockée n'est pas PROVIDER_INTERRUPTED. Une annulation aurait pris cette catégorie, nora-adapter.ts lignes 336-346.

## Orientation de correction

Garder le probe exclusif. Ne pas ajouter de conducteur. Ne pas changer les seuils ni l'admission.

Aligner le contrat du probe sur un seul nom de champ. Le prompt, y compris la liste des travaux candidats, doit demander relation, pas cognitiveWorkRelation. Accepter l'absence d'identifiant sans faire échouer Zod quand le fournisseur envoie null. Conserver la sortie invalide comme échec technique, mais enregistrer le chemin de validation et la consommation si le contact a eu lieu, sans inventer une relation.

Rendre les choix de reprise du dernier tour technique utilisables sans déclarer le tour COMPLETE. finalized ne doit plus être la condition qui expire ces choix. Une annulation reste sans bouton. Le rejeu de la même commande reste idempotent. Le clic doit envoyer forceNewCognitiveWork ou cognitiveWorkId, puis sauter le probe.

Preuve nécessaire ensuite : un appel réel, ou un SDK réel dont la sortie scriptée reproduit cognitiveWorkRelation et null, plus un contrôle que le choix persisté avec finalized false est actionnable sur le dernier tour. Puis une seule recherche dans Intervenio.

Blast radius : le prompt du probe, le schéma minimal, la projection des choix techniques, l'enregistrement d'usage du catch. Pas de migration. Pas de nouveau moteur.

## Non-mutation de ce diagnostic

Aucun fichier sous web/src, web/tests, gouvernance ou configuration. Aucun redémarrage. Aucune écriture SQL. Aucun appel OpenAI, Web ou GitHub métier. Le snapshot de code n'est pas republié.

## Gate Morris

Valider ce diagnostic. Une correction exige un GO distinct. N02 reste non reçu. N03 reste ON HOLD. NO RELEASE. NOT ADOPTED.

## Instruction ChatGPT

Lire ce handoff. Le code servi est le snapshot 0a828763, source a21c0c50. Le tour à examiner est tcmd_1510d7b1, génération gen_0315c732. Ne pas traiter l'hypothèse sur cognitiveWorkRelation comme une charge utile observée. Ne pas conclure à une preuve de correction.
