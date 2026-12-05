# Revue — cohérence sémantique de la mémoire projet et du Journal

Date : 2026-12-05
Mandat : diagnostic causal et transverse, lecture seule. Pas de GO de construction.
Profil : Standard. Typologie : INC. Cycle : 09 — QA / validation.
CKC : method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/pilots/04-qa-validation.md — guidage expérimental, sans autorité d'exécution.
Campagne : N03-01 exécuté, N03 BLOCKED. Aucune reprise.

## 1. Git et runtimes

| Repère | Valeur |
| --- | --- |
| origin/main | 8f8001420818415b9e986c55cf96bb98704b57d4 |
| Arbre main | 8afb0ccba433f6380a8aeaf70fc0a77e68d13790 |
| Web / web/src | 4826bf91dc18bde15de791fa0e175c213a7820c6 / 1d262263d52eb9b813be06cc328e93f83a59f776 |
| Source servie | 131f4eac1fac490b6ecf21d712bbcea7ab475ad5, même arbre web |
| Branche documentaire | docs/next-procura-n02-reception @ 5660c0bc, même arbre web, non mergée |
| Handoff précédent | 342e20a22ea95492da2a2c3a20360f732e057bd5 |

DEV : PID 32175, port 3100, build PXCKhpdrWxkWlx10a-oTs. Non consulté en écriture.
RECETTE : PID 33403, port 3200, build XMT3gYy4lti5CIgYu3bWO, base sfia_next_recette_ml4. Transactions BEGIN READ ONLY / COMMIT. Aucune écriture, aucun appel fournisseur, aucun replay.

Code lu sur l'arbre web 4826bf91 : journal-cognition.ts, journal.ts, journal-editorial.ts, ProjectJournal.tsx, schema.ts, journal-cognition.test.ts.

## 2. Tour N03-01 observé

Projet proj_5b3c6334-f42a-44cd-b157-17e50ca04256.
Conversation conv_2ab58e41-17cd-41fe-9b87-4e7506239cb4.
Message Pilote msg_3cee0226-8103-46d7-bc7d-8cd90a304765, 2026-12-05 06:07:23Z.
Réponse Nora msg_972a2579-ccd9-4fe4-9bf0-b38fd5c80213, 06:08:01Z.
Tour tcmd_ed73b32a-2d5b-4dca-9aa7-cb008f1034ac, COMPLETE.
Travail cgw_d2b8d07a-d2c2-4602-97f6-8cda300acac6, révision 6, un segment, non suspendu.
Modèle demandé gpt-6-luna. Modèle appliqué : UNVERIFIED. Mode openai-agents-sdk-live.
Qualification QUALIFIED, workDisposition COMPLETE, contradictions[] de longueur 0.
Quatre intentions d4.record_knowledge en REQUEST_EFFECT : actualiser le sujet, capitaliser la validation DSI, capitaliser l'interdiction d'auto-approbation, ouvrir le point de mise en œuvre.
humanDecisionCreated false. preparedContract null. Aucun effet D6 ni D7.

## 3. Persistance

Sous-sujet subj_bafeeadd-9720-410e-a187-56aaffc7c327 « Règles de validation et variations locales », parent subj_9ac03ae8 « Parcours des demandes d'achat ».

Acquis CURRENT sur le sous-sujet :

- acq_14c05fe7, HYPOTHESIS, 2026-12-05 00:04:36Z — seuils financiers envisagés (1 000 €, 5 000 €).
- acq_2254a70d, HYPOTHESIS, 06:08:01Z — validation DSI des achats informatiques quel que soit le montant. Motif de promotion : FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE. Statut d'effet APPLIED.
- acq_62342e70, HYPOTHESIS, 06:08:01Z — un collaborateur ne doit jamais approuver sa propre demande. Même refus de promotion FACT. APPLIED.

Point ouvert opn_a4880065, OPEN, APPLIED : modalités de classement informatique, validation DSI et suppléance.

Synthèse du sous-sujet : une seule révision, numéro 1, 00:04:36Z, 532 caractères. Aucune révision 2.

La proposition de synthèse de Nora (intention update_validation_subject) fait 756 caractères, epistemic established, knowledgeKind SUBJECT. Elle ne contient pas les marqueurs contradiction, diverg, incert, ouvert ou clarifier.

Résultat persisté de la synthèse : SKIPPED, motif exact « UNRESOLVED_CONTRADICTION_HIDDEN — la synthèse doit rendre visible la contradiction ».
L'activité LIMITED reprend ce motif en langage Pilote : « une contradiction du sujet n'était pas visible dans la synthèse ».

Aucune ligne de contradiction n'est stockée. Le Journal recalcule les contradictions à la lecture.

## 4. Reproduction déterministe

detectAcquisContradictions, journal-cognition.ts lignes 582-654, exécuté hors base sur les trois énoncés CURRENT du sous-sujet, produit exactement deux findings UNRESOLVED :

1. acq_14c05fe7 (seuils envisagés) contre acq_62342e70 (jamais approuver sa propre demande).
2. acq_2254a70d (validation DSI) contre acq_62342e70.

La paire seuils / validation DSI n'est pas signalée. Le mot « jamais » rend la négation asymétrique. Après retrait des termes négatifs, le recouvrement lexical avec les autres acquis du même sujet atteint le seuil de trois tokens. Le filtre numérique ne s'applique pas : l'acquis « jamais » ne porte pas de nombre, et « jamais » est traité comme négation dure, ce qui empêche le contournement prévu pour une correction chiffrée.

Les tests existants couvrent la classe CampusNova : « pas » souple et écart de nombres. Ils ne couvrent pas cette classe Procura.

assertHonestSynthesisInput, lignes 689-693, refuse ensuite la synthèse parce que des findings UNRESOLVED existent et que le texte proposé ne nomme pas la contradiction. journal.ts ligne 307 calcule ces findings avant l'écriture ; journal.ts ligne 1243 les recalcule pour l'affichage. Le même faux positif bloque donc la révision et s'affiche dans le Journal.

La qualification de Nora portait contradictions[] vide. Studio ne l'a pas utilisée pour cette décision.

## 5. Défaut UX

ProjectJournal.tsx, listes principale (lignes 888-892) et supplémentaire (908-912) : si l'énoncé dépasse 160 caractères, le repli affiche editorialDisplayBullet(statement) et le dépliage ajoute le même statement en paragraphe. Les deux acquis nouveaux font 178 et 186 caractères. La duplication est un rendu, pas une seconde ligne en base. Replié : extrait. Déplié aujourd'hui : extrait et texte intégral ensemble.

## 6. Cause et symptômes

Cause confirmée : un détecteur lexical déterministe qualifie une incompatibilité matérielle et exerce un veto de synthèse, alors que Nora n'a signalé aucune contradiction et que les trois acquis peuvent coexister (hypothèse de seuils, complément DSI, interdiction d'auto-approbation).

Symptômes : deux contradictions affichées, synthèse restée en révision 1, mise à jour du sujet LIMITED, répétition visuelle au dépliage.

Contrôle sain à conserver : le refus de promouvoir ces acquis en FACT sans source indépendante. Ils sont restés HYPOTHESIS. D6 et D7 n'ont pas été sollicités.

## 7. Macro-lot recommandé, non exécuté

Nora reste le jugement sémantique. Studio conserve identités, provenance, versions, idempotence, autorité D6 et validité des transitions.

Le détecteur lexical ne doit plus produire une contradiction UNRESOLVED autoritaire ni bloquer seul une synthèse. Une contradiction matérielle affichée ou opposable à la synthèse doit venir d'une relation qualifiée par Nora et admise par Studio, avec sa provenance. L'indice lexical peut rester non autoritaire. Pas de second moteur, pas d'appel modèle par paire ni à chaque affichage, pas d'abaissement du contrôle FACT, pas de changement de seuil comme solution.

Le même lot retire la répétition au dépliage : replié = aperçu, déplié = texte intégral une fois, repliable, sans modifier les données.

Aucune migration. Les contradictions ne sont pas des lignes. Les acquis, le point ouvert, la synthèse v1, les documents et le contrat historique restent. Après correctif, l'affichage se corrige à la lecture. La synthèse v2 ne s'écrit pas rétroactivement ; elle attend un tour autorisé.

Fichiers pressentis : journal-cognition.ts, journal.ts, ProjectJournal.tsx, journal-cognition.test.ts, documentation de comportement. Preuves futures : paires Procura compatibles, vraie contradiction qualifiée, hypothèse contre décision, synthèse sans faux veto, source non vérifiée, conflit réel laissé à l'arbitrage, conservation D6/D7, reprise idempotente, rendu replié et déplié. Ces preuves ne sont pas acquises.

## 8. Verdict

DIAGNOSTIC COMPLETE — CORRECTIVE ARBITRATION REQUIRED

N03 reste BLOCKED. Aucune modification produit. Aucune autorisation de construction.
