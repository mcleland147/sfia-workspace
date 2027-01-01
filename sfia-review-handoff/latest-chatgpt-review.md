# Review Pack FULL — Correctif transverse de restitution des bilans

Date : 2027-01-01 17:55 CET
Cycle : 8 — Delivery / implémentation
Typologie : RUN — correction transverse
Profil : Critical
Mandat : correction transverse post-construction ML5/R5
Méthode : SFIA v2.6
Review Pack : FULL
Review Handoff engineering : required / publish-in-cycle
ENV-01 : REQUIRED, blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
Product Versioning : REQUIRED, blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, NO RELEASE
Modèle demandé : non spécifié autrement que le cycle Critical
Modèle réellement utilisé : Grok 4.7
Effort demandé : non spécifié
Effort attesté : non attesté

## Verdict

CORRECTIVE CANDIDATE DELIVERED — READY FOR MORRIS TARGETED RECETTE ACCEPTANCE

Les anomalies ne sont pas clôturées. Réception Morris non prononcée.
R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Aucun push de branche projet. Aucune PR. Aucun merge.

## 1. Git Truth Check

Initial et final de construction :

| Élément | Valeur |
| --- | --- |
| Worktree | `/Users/morris/Projects/sfia-wt-next-bilan-restitution` |
| Branche | `fix/next-realization-bilan-restitution` |
| HEAD initial | `eb0b11be2d1212c5a048c36f83048ca316bcdae4` |
| `origin/main` / merge-base | `c3f8895804ab0df784f16fe27775430e6e675355` |
| Premier correctif | `bc8f46d637032ee7a7b24ec9d21fc895dffa5683` |
| Commit technique | `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8` |
| Commit documentaire | `a16cf944c94f42571912d562eb54486ef14b7cee` |
| Arbre web technique | `858ff031bcce26708f58e61353b30d5ac14b71f0` |
| Working tree final | propre hors `.tmp-sfia-review/` |
| Push projet | non effectué |

Le candidat n'est pas assimilé à `main`.

## 2. Sources lues

Handoffs engineering lus intégralement :
- diagnostic `1e7f8c3832b49c70a7aae40935f650f17a7f2e7b`, blob `d90b923216aca1b4e283fed7474842d0ad974d11`
- premier correctif `451bcccb953939fdc0806a0c1295c53d998a4621`, blob `6542af8b33453d10e28f3158c3094c8ff372c0e0`
- diagnostic transverse validé `5360213e6691468b0b743f799c3605c153dec736`, blob `d7ef049b6b458134bfc87fc53ab471af9cfef6cb`

Méthode, SEF, roadmap, ENV-01, versioning, naming, décisions 06/12, 12/12, 16/12, 17/12, 30/12, doctrines 30/33/34/35/37, dossier bilan §§9.3, 9.4 et 10, contrat de simplification, registre d'anomalies, delivery-history, manifeste précédent.

## 3. Architecture retenue

Un seul lot. Aucun nouveau moteur, store, cache persistant ou couche de compensation.

`sourceRefRestricted` résout désormais les références `CONSULTED` / `PARTIAL` déjà produites par les lecteurs existants :
- `subject:` via appartenance Pilote, préparation du projet, projet éventuel, puis dépendances dérivées du sujet
- `acquis:` et `open_point:` via le même périmètre et la provenance dérivée
- `imported_source:` via Pilote, préparation, statut et empreinte

Le lecteur `read_subject_knowledge` réutilise `filterAcquisForConsultation`, `withheldDerivedStatements` et `scrubRestrictedValue`. Consulter un sujet n'autorise pas tous ses contenus dérivés.

L'analyse de réalisation n'est plus exposée lorsque le bilan canonique est restreint. Conversation, bilan, continuité et Résultats & preuves restent alignés sur `readRealizationBilan` / `isCanonicalBilanRestricted`.

Invariants conservés : premier correctif `bc8f46d63` ; pas de remplacement global de `contentAuthorized` ; `ACCESS_NOT_CURRENT` restrictif ; SDK sans droit Git ; pas d'exigence `project_git_links` ; aucune réécriture historique ; aucun changement de prompt Nora.

## 4. Inventaire de provenance

| Référence | Producteur | Couverture consommée | Résolution |
| --- | --- | --- | --- |
| `technical-contract:` / `contract:` | D8 | CONSULTED / PARTIAL | déjà résolu |
| `sdk-report:` | D8 | CONSULTED / PARTIAL | déjà résolu |
| `handoff-report:` | D8 | CONSULTED / PARTIAL | déjà résolu |
| `realization:` / `bilan:` | lecteurs réalisation | CONSULTED / PARTIAL | déjà résolu, même tentative non restrictive |
| `git-file/pdf/pr/commit/repo:` | Git | CONSULTED / PARTIAL | droit Git courant |
| `document:` | D4 | CONSULTED / PARTIAL | déjà résolu |
| `decision:` / `trajectory:` | lecteurs projet | CONSULTED / PARTIAL | déjà résolu |
| `workspace-file:` | D8 | CONSULTED / PARTIAL | droit workspace |
| `subject:` | `read_subject_knowledge` | CONSULTED / PARTIAL | **ajouté** |
| `acquis:` | recherche D4, surtout DISCOVERED | CONSULTED si lu | **ajouté** |
| `open_point:` | recherche D4, surtout DISCOVERED | CONSULTED si lu | **ajouté** |
| `imported_source:` | `read_imported_source` | CONSULTED / PARTIAL | **ajouté** |
| `https:` / URL web | recherche publique | CONSULTED | public, déjà non restrictif |
| `search:` / `decision-index:` / `git-project:` | inventaires | DISCOVERED / DENIED | non consommés |
| messages de conversation | `read_conversation_messages` | non journalisés | hors inventaire émis |

Les références DISCOVERED, DENIED ou non consultées ne sont pas des dépendances.

## 5. Fichiers créés

`projects/sfia-studio-next/exploitation/manifestes/bilan-restitution-transverse-delivery-manifest-20270101.md`

```
# Manifeste ENV-01 — correctif transverse de restitution — 2027-01-01

`delivery_id`: NEXT-BILAN-RESTITUTION-TRANSVERSE-20270101

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA runtime | `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8` | `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8` |
| `web_tree` runtime | `858ff031bcce26708f58e61353b30d5ac14b71f0` | `858ff031bcce26708f58e61353b30d5ac14b71f0` |
| `build_id` | `ix0h8BlizIbcRJyYo16hG` | `EscYVOIOKyq4YW5TKxVOg` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-bilan-restitution` | `/Users/morris/Projects/sfia-wt-recette-ec1f2775a` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 037 | 037 |
| Version package | `0.0.0-dev` | `0.0.0-dev` |
| product_version | NOT AVAILABLE | NOT AVAILABLE |
| release | NO RELEASE | NO RELEASE |

Sauvegarde RECETTE : `/Users/morris/Projects/sfia-recette-backups/recette-pre-bilan-restitution-transverse-20270101T165300Z.dump`
SHA-256 : `1031546d1f1735f9b89825f81774e25ef798013688707198b53d565f7b83f65d`
Restore isolé : compteurs 42 / 36 / 1493 / 16 / 15 / 737 / 186.

Rollback runtime RECETTE : worktree `sfia-wt-recette-bc8f46d63`, SHA `bc8f46d637032ee7a7b24ec9d21fc895dffa5683`, build `PcmWR9pdsbPeWlG9kkorO`. Start script et plist sauvegardés avant cutover (`20270101T165537Z`).

Après bascule : login RECETTE 200, compteurs et empreintes historiques inchangés, Review Handoff Intune toujours `INCOMPLETE`. Consultation UI authentifiée réservée à Morris.

Aucun push de branche projet. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Réception Morris non prononcée.
```

Le contenu Git du manifeste est celui du commit documentaire `a16cf944c`.

Les tests de non-régression ont été ajoutés dans le fichier PG existant, sans nouveau sous-système.

## 6. Fichiers modifiés et diff utile

Commit technique `ec1f2775a` :

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
+export async function derivedProvenanceRestricted(...)
+  const attemptId = realizationAttemptId(provenanceJson);
+  if (!attemptId) return false;
+  return !(await attemptStillConsultable(pilotId, attemptId));

diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+ subject: / acquis: / open_point: / imported_source: résolus avant le fail-closed final
+ d4SubjectRestricted vérifie Pilote, préparation, projet, puis acquis, points ouverts et synthèse

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+ readSubjectKnowledge filtre acquis, points ouverts et relations dérivés
+ la synthèse est masquée par scrubRestrictedValue

diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
+ analysisVisible exige aussi que le bilan canonique ne soit pas restreint
```

Documentation : dossier bilan §11, contrat §24, registre, delivery-history.

Correspondance Git : le contenu présenté correspond aux commits locaux `ec1f2775a` et `a16cf944c`. Publication distante du code projet non autorisée.

## 7. Preuves avant / après

Avant correction, CA-03 isolé : `expected false to be true` sur `bilan.found && !bilan.restricted`. Un bilan ayant consulté un sujet D4 autorisé était restreint.

Après correction, la même suite PG : 17/17, dont S1–S9 et CA-03, CA-04, CA-07, CA-08, CA-09, CA-10, CA-11, CA-12.

CA-01, CA-02, CA-05 et CA-06 restent couverts par S1–S6 du premier correctif, rejoués verts.

## 8. Matrice CA-01 à CA-12

| ID | Résultat | Preuve |
| --- | --- | --- |
| CA-01 | PASS déterministe | S1/S2 |
| CA-02 | PASS déterministe | S3 |
| CA-03 | PASS après correction | CA-03 PG |
| CA-04 | PASS | CA-04 PG acquis + imported_source + contrat |
| CA-05 | PASS | S4 |
| CA-06 | PASS | S5/S6, révocation uniquement en base e2e |
| CA-07 | PASS | sujet d'un autre dossier et `subject:subj_forged` |
| CA-08 | PASS | sujet dérivé restreint après révocation ; lecteur D4 ne restitue pas l'énoncé |
| CA-09 | PASS | handoff `INCOMPLETE` consulté, bilan lisible |
| CA-10 | PASS | conversation, bilan, continuité `bilanAvailable` |
| CA-11 | PASS | droit restauré, markdown historique inchangé |
| CA-12 | PASS | 12 lectures bornées sous 8 s |

## 9. Contrôles canoniques

- `npm run ci:qualify` : SUCCESS, 77/77 Vitest CI, 17/17 navigateur CI, build CI, `operator_build_preserved=8z-CukCzJBZ7HV9e9U4aM` pendant la CI
- TypeScript `src/` : aucune erreur nouvelle. 164 diagnostics historiques dans les tests
- lint : warnings historiques, aucun échec
- tests ciblés restitution : 17 PG + 4 unitaires PASS
- `realization-bilan.pg.test.ts` et `realization-continuity-corrective.pg.test.ts` : 7 échecs identiques sur le code d'avant correction ; non imputés à ce lot
- build production DEV et RECETTE : PASS
- navigateur DEV smoke : 2/2
- navigateur DEV : `/login` redirige vers `/portfolio` en session de test DEV
- navigateur RECETTE : `/login` affiche l'accès GitHub ; consultation authentifiée réservée à Morris

## 10. Sécurité

- fail-closed conservé pour référence forgée, inconnue ou hors dossier
- isolation Pilote / préparation / projet
- sujet D4 ne contourne pas une révocation de source dérivée
- aucune révocation réelle sur le compte Morris
- aucune usurpation de session RECETTE
- SDK toujours distinct du droit Git

## 11. Performance

CA-12 : 12 lectures successives du même bilan avec sujet D4, sous 8 s. Résolution sujet mise en cache dans la frontière de requête existante. Pas de cache persistant.

## 12. Identités DEV et RECETTE

| Lane | Port | SHA servi | Build | Base |
| --- | --- | --- | --- | --- |
| DEV | 3100 | `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8` | `ix0h8BlizIbcRJyYo16hG` | `sfia_next_dev` :5433 |
| RECETTE | 3200 | `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8` | `EscYVOIOKyq4YW5TKxVOg` | `sfia_next_recette_ml4` :5434, schéma 037 |

Sauvegarde `/Users/morris/Projects/sfia-recette-backups/recette-pre-bilan-restitution-transverse-20270101T165300Z.dump`, SHA-256 `1031546d1f1735f9b89825f81774e25ef798013688707198b53d565f7b83f65d`. Restore isolé : 42 / 36 / 1493 / 16 / 15 / 737 / 186.

Après bascule : mêmes compteurs ; empreinte bilan Intune `b6601756…` ; empreinte bilan Portail `0aad120e…` ; handoff Intune toujours `INCOMPLETE`.

Rollback : worktree `sfia-wt-recette-bc8f46d63`, SHA `bc8f46d63`, build `PcmWR9pdsbPeWlG9kkorO`.

## 13. Recette Morris

1. Portail `proj_5a4a16c7-acf2-48ea-8d66-681e4ddd584c` : bilan et réponses toujours consultables.
2. Intune `proj_8cac2d24-fe04-402e-90c7-67f5dd7f9087` : conversation, bilan complémenté et Résultats & preuves consultables.
3. Review Handoff Intune toujours `INCOMPLETE`.
4. Aucune nouvelle réalisation.

## 14. Réserves

- Consultation authentifiée RECETTE non exercée par Cursor.
- Lecture produit runtime des deux réalisations historiques non rejouée via le jeton Studio, pour éviter une synchronisation GitHub mutante.
- 7 échecs PG historiques hors diff, reproduits avant correction.
- Hors périmètre inchangé : format du handoff produit, libellé « retour partiel », Excel, contrats DRAFT.
- Publication distante du code projet soumise à GO Morris distinct.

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
> La prochaine action appartient à Morris après revue du candidat par ChatGPT.
