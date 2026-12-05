# Review pack FULL — diagnostic de mobilisation injustifiée des capacités

Date : 2026-12-05, 01:40 Europe/Paris.
Cycle : 09 QA / validation. Profil : Standard. Typologie : RUN — diagnostic.
Aucune correction. Aucune mutation. Aucun appel fournisseur.

## Git et runtime

Worktree d'analyse : /Users/morris/Projects/sfia-wt-next-cognitive-attachment-20261204
Branche : fix/next-cognitive-work-attachment
HEAD local : f2615420d3cbd45d7adcdc1cd2965e3433cf5243
origin/main : 44130ac2236d207ab3f27d2b3f2ebbb3cc0aa372
Parents de main : 28b4c93c et f2615420
Arbre web de main et du code servi : 505155783d326d2d95e7ae0727c63e4232187245
Arbre web/src : d665947e5e6961cb17150689c8185b62d2e8b384
Le checkout /Users/morris/Projects/sfia-workspace reste sur 4b1a0580, divergent. Il n'a pas été modifié.

RECETTE vérifiée maintenant : PID 95894, port 3200, lane RECETTE, SHA servi a981d4bf6e309ba46ddde9bfd8d9847baa31c736, build IDaNdVguUqQuRuQIiLmOF, base sfia_next_recette_ml4:5434, login de test 0. Son arbre web est celui de main. DEV PID 6349, port 3100, non touché.

Lectures SQL : BEGIN READ ONLY, projet Procura uniquement.

## Tour

Projet : Procura, proj_5b3c6334-f42a-44cd-b157-17e50ca04256, créé 2026-12-05 00:04:10Z.
Conversation : conv_2ab58e41-17cd-41fe-9b87-4e7506239cb4
Message Pilote : msg_4b32fa8b-e7aa-4396-80c8-ceb29cbfc8eb, ordinal 10, 2026-12-05 00:17:15Z (01:17 Europe/Paris). Le texte commence par « Ton analyse me paraît pertinente » et demande un dossier dans l'espace projet.
Commande : tcmd_c5e340dd-d051-4466-843f-dda4555e68b0, COMPLETE, 00:17:15Z à 00:18:29Z.
Réponse : msg_5996aa0b, COMPLETE, 12 557 caractères. Elle annonce le dossier, révision 1.
Génération conducteur : gen_2208029b-e529-42ef-b113-5da8a0bfe5f6, noraMode openai-agents-sdk-live, modèle demandé gpt-6-luna, effort medium, modèle appliqué UNVERIFIED.
Probe du même tour à 00:17:20Z, sans outil WEB.
Travail créé pour ce tour : cgw_78ceefa2-eb98-47aa-b7aa-a48d9f24e8d9, 00:17:20Z, objectif repris du goal de la qualification, statut OPEN, révision finale 5. resumed=false. Ce n'est pas le travail de l'investigation WEB précédente.
Relation émise par la qualification : MATERIAL_CHANGE.
toolCallsObserved : 1. Compteurs du conducteur : WEB 0, Git 0, lectures internes 0. Aucune trace persistée d'un appel submit_cursor_contract_production.

## Qualification persistée

status QUALIFIED. Une seule intention :

- id create_procura_functional_framing
- capabilityId d4.create_document
- mode REQUEST_EFFECT
- summary : créer dans l'espace projet la première version du dossier

documentProposal.title : « Dossier de cadrage fonctionnel initial — Procura »
productionInstruction : « Créer le dossier de cadrage fonctionnel initial de Procura à partir des éléments consolidés dans cette proposition. »
acceptanceCriteria : quatre critères sur la distinction faits/hypothèses, les seuils non adoptés, le périmètre V1 et les risques.
Aucune intention d7.prepare_cursor_contract.
workDisposition COMPLETE. investigationSufficiency SUFFICIENT.

## Effets persistés, même seconde 00:18:06Z

Document doc_8918b034, révision drev_679d0fae numéro 1, AVAILABLE, 11 019 caractères.
Intervention riv_c191552d, OPEN, même titre que le desiredOutcome.
Contrat tctr_916d77f8, DRAFT version 1, source_turn tcmd_c5e340dd, work cgw_78ceefa2 révision 5.
Readiness : ready=false, SOURCES_INSUFFICIENT, GIT_DESTINATION_ABSENT, « Aucune source CONSULTED/VERIFIED ».
Activité du tour : orientation, puis « base positive insuffisante pour READY », puis « Nora prépare un contrat technique DRAFT », puis contrat préparé. Aucun dispatch.

## Cause

Cause initiale, démontrée. Dans service.ts, lignes 2009-2031, wantsPrepare est vrai si l'intention D7 existe, OU si un brouillon correctif D7 existe, OU si hasStructuredProductionThisTurn. Ce dernier critère est vrai dès que productionInstruction et acceptanceCriteria du tour sont tous deux non vides. Il ne vérifie pas l'intention D7. La qualification de Procura remplit ces deux champs optionnels et n'a qu'une intention d4.create_document. Le serveur a donc appelé bridgeNoraTurnToContractPreparation. Le pont a persisté le DRAFT. Le contrôle de readiness a refusé READY. Il n'empêche pas la création.

Le commentaire du code, ligne 2049, dit qu'il ne doit pas y avoir de DRAFT parasite. La condition réelle fait l'inverse pour toute qualification qui porte ces deux champs.

Facteur contributif, observé, motif privé non reconstruit. Le modèle a émis ces deux champs en plus du document et de l'intention D4. Le schéma les décrit comme l'instruction technique du contrat Cursor, et dit que les omettre signifie l'absence d'instruction. Rien n'interdit de les remplir sur un tour documentaire. Le prompt exige l'outil et l'intention D7 seulement lorsqu'un contrat est demandé. Il ne dit pas que ces champs, seuls, ne doivent pas accompagner un document.

Hypothèses réfutées sur ce tour :

- D4 indisponible ou en échec : le document v1 est AVAILABLE.
- Fallback après échec documentaire : le document et le contrat sont créés ensemble, après une génération réussie.
- Intention D7 émise par Nora : absente de la qualification persistée.
- Appel attesté de submit_cursor_contract_production : non retrouvé. Les compteurs WEB, Git et lecture interne sont à zéro. L'activité de contrat est postérieure à la génération.
- Héritage d'un contrat du tour WEB précédent : le travail et le contrat naissent sur ce tour.
- Dispatch Cursor : aucune tentative. Le contrat reste DRAFT non prêt.

La visionneuse. page.tsx, vers 3281-3292, ouvre le contrat dès que preparedContract.contractId est présent, sans demander si le tour était documentaire. Le document reste dans Documents Nora. L'écran Travail montre le contrat.

## Transverse

Le chemin n'est pas propre à Procura. Tout tour qualifié qui remplit ces deux champs optionnels prépare un DRAFT, que l'intention soit D4, D7, ou les deux. Les autres capacités D2, D5, D6 et la publication Git passent par des capabilityId explicites. Elles ne sont pas déclenchées par ces deux champs. L'exécution externe reste derrière READY, une destination Git et une autorisation. Le rayon démontré est la création d'un DRAFT et d'une intervention, plus le vol de focus de la visionneuse. Le rayon potentiel est tout tour de production structurée, pas un dispatch généralisé.

Les tests existants qui veulent un contrat fournissent productionInstruction. Aucun oracle retrouvé n'interdit un contrat lorsque la seule intention est d4.create_document et que ces champs sont remplis. C'est pourquoi l'incident n'a pas été vu.

## Recommandation, non exécutée

Ne plus traiter la paire productionInstruction + acceptanceCriteria comme une autorité D7. Exiger l'intention d7.prepare_cursor_contract ou la soumission typée de l'outil. Laisser D4 créer le document. Ne pas ouvrir la visionneuse de contrat lorsqu'aucune intention D7 n'existe et qu'un document vient d'être enregistré. Ne pas ajouter de routeur lexical ni un second orchestrateur.

Oracle futur : une qualification avec une seule intention d4.create_document, un documentProposal, une productionInstruction et des acceptanceCriteria produit le document et zéro contrat. Une intention D7 explicite produit encore un DRAFT. Un tour qui demande légitimement les deux effets les produit tous les deux.

## Verdict

READY FOR REVIEW — CAUSAL DIAGNOSIS COMPLETE
N02 reste suspendu. Aucune correction n'est autorisée par ce diagnostic.
