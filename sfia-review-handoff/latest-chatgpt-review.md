# Review Pack Full — échec N04-01, production de trajectoire

Date : 05/12/2026, 16:30 CET.
Cycle 9 — QA. Profil standard. Diagnostic read-only. Aucun fichier produit modifié.
CKC QA : `04-qa-validation.md` v0.1.0 candidate, sans autorité. Carte `02-fifteen-cycles-synthetic-map.md`, blob `aa574926`.

Verdict : N04-01 ROOT CAUSE ESTABLISHED — READ ONLY DIAGNOSTIC COMPLETE — READY FOR CHATGPT REVIEW AND MORRIS DECISION.

N04 n'est pas corrigé et n'est pas reçu.

## Runtime

RECETTE PID 19349, HEAD `2fcf4c71`, build `0okhoVe3MrL9ZDTdYWAYr`, port 3200, base `sfia_next_recette_ml4`. Main distant `c767ec60`. Aucun redémarrage.

## Tour

Message `msg_b7fc7812-4638-4419-9968-de24da24a310`, 15:11:34Z.
Réponse `msg_e710a409`, statut message INTERRUPTED, 15:12:08Z.
Tour `tcmd_1a606cd8-0dab-410f-b187-cb04056a5c41`, statut UNKNOWN, catégorie INTERRUPTED.
Génération `gen_ebc40e74`. Tentative `att_8dea85620f89d501`.
Travail neuf `cgw_493e9dde`, révision 3, suspendu, motif `TECHNICAL_SEGMENT_BOUNDARY`.
Durée observée : 29 461 ms sur l'appel, fin de tour à 34 s.

## Cause

Le fournisseur a répondu. La sortie structurée a été rejetée avant toute qualification utilisable.

Trace d'observation, 15:12:08Z :

- `error_name_stable` : ModelBehaviorError
- `error_kind` : structured_output_invalid_type
- `zod_issue_path` : documentProposal.title
- `validation_rule_hint` : sdk_redacted:invalid_type
- `msg_fingerprint` : d57214a42390491f
- `streaming_delivered` : false
- `provider_contacted` : YES
- outils : 0

Le message SDK est la phrase redigée connue depuis le 19/11. Studio a inspecté le JSON avant cette rédaction : le premier écart Zod est le type de `documentProposal.title`. Le garde-fou ne détache que `suggestedPreparationTitle` et `preparationAssessment`. Un titre de document du mauvais type fait échouer toute la sortie. Aucune reprise fournisseur.

`PROVIDER_SCHEMA_OR_OUTPUT` est ensuite classé comme limite technique de segment. Le texte affiché vient de cette étiquette, pas d'un plafond de tours ni d'un budget épuisé. `maxTurns` admis : 8. Les tours n'ont pas été épuisés. Les compteurs d'outils sont à zéro.

Consommation de l'appel rejeté : modèle demandé `gpt-6-luna`, effort `medium`, entrée 18 779, sortie 4 610, raisonnement 2 152, total 23 389, une requête. Modèle appliqué UNVERIFIED. Coût USD non calculé. Une sonde antérieure a consommé 1 223 / 272 / 247.

## Effets

Qualification stockée : UNAVAILABLE, zéro intention. Aucune commande, décision, trajectoire, révision documentaire, contrat ou intervention après 15:11Z. Le cycle `cyc_1bd6d05a` reste ACTIVE. Il n'a pas été modifié par ce tour.

Le projet a déjà son dossier, ses acquis et ses trois décisions. Le message dit qu'aucun acquis n'est consolidé pour ce travail. C'est exact pour ce travail. Ce n'est pas l'état du Journal Procura. Les « éléments conservés » de la phrase générique ne contiennent pas de résultat métier : le checkpoint reprend la demande, pas une trajectoire.

## Comparaison

N03-03 et l'ouverture de cycle ont abouti avec des sorties valides. N03-04 a produit un document dont le titre était recevable. N04-01 échoue sur le type du titre d'une proposition documentaire que la demande de trajectoire n'exigeait pas. Ce n'est pas une régression du propriétaire D6. C'est le même mécanisme de rejet de schéma déjà connu, déclenché ici par `documentProposal.title`.

## Recommandation, non exécutée

Une reprise du même message est sûre pour les données : aucun effet n'est ouvert. Elle peut échouer de la même façon si le modèle réémet un titre de document du mauvais type.

Le correctif proportionné, s'il est retenu, étend le détachement déjà prévu aux champs de `documentProposal` dont le type est invalide, puis valide le reste. Il ne consiste pas à augmenter les budgets ni à créer un moteur de trajectoire. La restitution peut nommer un rejet de sortie structurée plutôt qu'une limite de génération, sans exposer le JSON.

N04 reste bloqué tant que Morris n'a pas choisi entre une reprise et ce correctif.
