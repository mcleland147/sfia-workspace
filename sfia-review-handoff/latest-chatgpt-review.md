# Revue — DEV-02, contradiction absente du Journal

Date : 2026-12-05
Mandat : contrôle causal ciblé, lecture seule. Aucune modification produit.
Profil : Standard. Cycle 09.

## 1. Git et runtime

| Repère | Valeur |
| --- | --- |
| Branche | fix/next-knowledge-semantic-consistency |
| HEAD | ae6709af7ec867ca3501706fc540d346f31f6687 |
| Parent | a9e335c37e8e6dc4a31bfdb10a89f11bcb43ae52 |
| Arbre / web / web/src | 6d0117ec / a186fe8b / e50b7626 |
| main | 8f800142 |
| Handoff précédent | db895b97 |
| DEV | PID 77669, cwd du worktree candidat, port 3100, build AwX5Vyi2Ll3v8ICF01Wuz |
| RECETTE | PID 33403, build XMT3gYy4lti5CIgYu3bWO, non consultée en écriture |

Transactions DEV : BEGIN READ ONLY / COMMIT. Aucune écriture, aucun replay, aucun appel fournisseur.

## 2. Tour DEV-02

Projet Equipéo `proj_f25869b4-bb22-4e67-aa82-73e3c3de5446`.
Préparation `prep_d58911ab-bd5c-4ee1-87db-07c0d9485d75`.
Conversation `conv_fa0a135d-1bc5-4870-8c70-32c4bf4eb957`.
Tour `tcmd_54b51c3e-827a-498b-8a82-28e24eb6292b`, COMPLETE, 2026-12-05 07:31:04Z.
Message Pilote `msg_6b76b7c6-4a2e-4614-92c3-dd37bf69db3b`.
Réponse `msg_04baed39-791c-4449-9877-19644d2c38c8`, 07:31:30Z. Son ouverture dit que les deux informations sont en contradiction sur le même périmètre.
Génération `gen_62d72f23-2794-4c75-bfeb-1b3def146c92`.
Travail `cgw_47fbd67b-4e67-46e0-b3ef-4b7559c11444`, révision 20, un segment.
Qualification QUALIFIED, workDisposition AWAIT_PILOT.
`toolCallsObserved` = 1. Le détail de cet appel n'est pas une liste : NON OBSERVE pour le nom de l'outil.
`humanDecisionCreated` false. `preparedContract` null.
Aucune décision humaine ni contrat créé sur le projet entre 07:27 et 07:32 UTC.

## 3. Qualification réellement consommée

`contradictions` : null.
La chaîne `materialContradiction` n'apparaît nulle part dans le résultat du tour.

Trois intentions `d4.record_knowledge`, REQUEST_EFFECT, `dependsOn` vide, `subjectId` `subj_dc464a6d-8acf-4c35-9610-06cefd7036a1`, `supersedesAcquisId` null, `relevantAcquisIds` null, `materialContradiction` null :

- `sujet-transferts`, SUBJECT, epistemic limited, 449 caractères.
- `information-referents`, ACQUIS, epistemic limited, 261 caractères.
- `arbitrage-validation-transfert`, OPEN_POINT, epistemic limited, 276 caractères.

Effets appliqués, et seulement ceux-là :

- point ouvert `opn_f7ab9003-6be4-477b-a078-f1e65c30ef6b`
- acquis `acq_539aafad-ea28-4739-ae71-e7593fa869bc`
- sujet et synthèse `ksr_17027bb8-4ef4-44f1-ad0a-8d74196254c2`, révision 3

L'activité affiche trois enregistrements COMPLETED. Aucune ligne de contradiction. Cela correspond à l'absence d'effet `knowledge_relation`, pas à un filtre d'affichage.

Le contexte sélectionné pour le tour contient déjà l'acquis antérieur `acq_1032a85f-f192-45cc-84f0-9300a8845148` dans `knowledgeSelection.selectedAcquisIds`, avec quatre autres acquis. Méthode `bounded-resource-listing`, 17 acquis courants.

## 4. Les deux connaissances

Même propriétaire, même projet, même préparation, même sujet, toutes deux CURRENT, kind HYPOTHESIS.

- `acq_1032a85f`, 07:27:41Z : tout transfert entre établissements doit être validé par le responsable du parc.
- `acq_539aafad`, 07:31:30Z : les référents indiquent que le référent du site d'origine peut valider sans le responsable du parc ; la règle applicable reste non tranchée.

Un acquis plus ancien du même sujet, `acq_7db71890` du 03/12 08:01Z, décrit le circuit d'origine, de validation centrale et de confirmation destinataire. Il est aussi CURRENT. Il n'a pas été référencé par une relation.

Sujet `subj_dc464a6d` « Transferts entre sites », ACTIVE, créé le 2026-12-03 08:01:52Z, parent `subj_7107ee1e`, `project_id` et `preparation_id` renseignés. Synthèses 1 (03/12), 2 (07:27), 3 (07:31).

## 5. Persistance et projection

Aucun événement `KNOWLEDGE_RELATION_ASSERTED` ou `KNOWLEDGE_RELATION_RESOLVED` pour ce sujet, cette préparation, ni dans toute la base DEV (compte 0).

`admitMaterialContradiction` n'a donc rien reçu. La projection ne peut afficher que des relations admises et encore courantes. La section vide est la conséquence, pas la cause.

Le code servi, `knowledge-relations.ts`, exige pour une ouverture : deux acquis, même propriétaire, même préparation, même projet, même sujet, statut CURRENT. Il n'y a pas de condition sur la date de création du sujet. Les deux acquis DEV-02 satisfont ces champs. Aucune relation postérieure au correctif n'existe en DEV pour servir de comparaison positive : NON OBSERVE sur ce point seulement.

## 6. Matrice

| Hypothèse | Preuve | Conclusion |
| --- | --- | --- |
| H1 qualification structurée absente | `materialContradiction` null sur les trois intentions ; `contradictions` null ; la chaîne est absente du résultat ; la réponse en parle | CONFIRMED |
| H2 références indisponibles | `acq_1032a85f` est dans `selectedAcquisIds` avant l'écriture du nouvel acquis | REFUTED |
| H3 conduction ou admission | trois effets APPLIED, aucun effet `knowledge_relation`, aucune erreur d'admission | REFUTED |
| H4 projection | zéro événement à projeter | REFUTED |
| H5 sujets historiques incompatibles | identité, rattachement et statut CURRENT complets ; pas de filtre de date | REFUTED FOR OBSERVED DATA |
| H6 autre cause | la rupture est H1 | NOT ESTABLISHED |

Première rupture : la qualification finale consommée. La compréhension est dans la réponse. Elle n'est pas devenue une proposition D4. L'extraction, la conduction, l'admission et la projection n'ont rien eu à traiter.

Le contrat était pourtant disponible dans le build : `nora-adapter.ts` ligne 1463 demande `materialContradiction` avec des identifiants `acq_*` ou d'intention. Le champ du schéma est optionnel. Son omission est une qualification valide, et elle produit zéro relation.

## 7. DEV-01, 07:27Z

Tour `tcmd_6f4bb94e-8a71-4485-b609-50c76fd17563`, message `msg_29de6fe4`. Quatre acquis CURRENT créés à 07:27:41Z, aucun remplacé :

- Lyon, 200 ordinateurs portables, `acq_02174456`, sujet parent.
- Paris, 150 ordinateurs portables, `acq_7f2320d9`, sujet parent.
- Interdiction d'auto-validation d'une restitution, `acq_2d456f1f`.
- Validation des transferts par le responsable du parc, `acq_1032a85f`.

Aucune décision humaine ni contrat dans la fenêtre. La synthèse des transferts passe en révision 2. Aucune relation.

## 8. Suite minimale

Pas de migration. Pas de réintroduction du détecteur lexical. Pas de réécriture des acquis du 03/12.

Si Morris le décide, un ajustement ciblé du contrat de sortie : lorsqu'une réponse qualifie deux acquis courants du même sujet comme incompatibles, et que leurs identifiants sont dans le contexte, la qualification doit porter `materialContradiction` en OPEN. Le schéma le permet déjà. Ce tour ne sera pas rejoué ici. DEV-03 reste en attente. N03 reste bloqué.

## 9. Verdict

DIAGNOSTIC COMPLETE — CAUSE CONFIRMED

DEV-02 reste PARTIAL. Aucune modification produit.
