# Review Pack FULL — Finalisation de la preuve WEB LIVE

Date : 2026-12-02 17:25 Europe/Paris.
Cycle 8 Delivery. Profil Critical. Typologie INC. B1 / CA-02 / P0-03.
Branche : fix/next-public-web-search.
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548.
HEAD initial : 46b50c7ac4f9cefd3bffd346b21fb533ba06ca61, arbre 89af1d07068b75c9aa8c80f411c8a0230f556bd2.
HEAD final local et distant : cc5c8986f1ef92179211de4d828b31799d18af00, arbre 5e16776ae0b49b473ac9dca4485a5f5b520de65c.
Parent handoff : 61e73b216f21904e475ec906747e6af02781d48a.
Aucun fichier créé. Aucun secret. Aucune donnée privée.

Verdict : STOP — CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED.
PUBLIC WEB FUNCTIONAL n'est pas prononcé. PUBLIC WEB NOMINAL PROVEN n'est pas prononcé.

## 1. Git Review Index

Commits de ce cycle, auteur mcleland147 :

- b8625eab fix(next): require an explicit catalog ref for public web search
- 4ad419ec fix(next): keep the catalog topic ref immutable
- cc5c8986 docs(next): record the second public web proof stop

Diff 46b50c7a..cc5c8986 : 7 fichiers, +262 / -34.

Fichiers modifiés :

- projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
- projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
- projects/sfia-studio-next/web/tests/unit/ml5-public-web-frontier.test.ts
- projects/sfia-studio-next/web/tests/unit/ml5-provider-emission-frontier.test.ts
- projects/sfia-studio-next/construction/delivery-history.md
- projects/sfia-studio-next/validation-qualite/qualification-integree/convergence-openai-studio/dossier-g-web-public-a3-20261127.md
- projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md

Worktrees étrangers non modifiés. Main du checkout principal non touchée. Pas de reset, rebase, force push, PR ni merge.

## 2. Décision Morris

GO du 02/12/2026 : nouvelle campagne g-web-public-20261202-final-proof, réservation de sortie 120 000 tokens, autres plafonds inchangés, sélection explicite du catalogue, finalisation LIVE. Option 2 maintenue. G-WEB-MIXED fermé.

Limites armées avant émission, lues sur le processus :

- HTTP 12, hosted 3, ouvertures 4
- entrée 500 000, sortie 120 000
- par requête 100 000 / 10 000
- comptages d'entrée 48
- native input bound 1
- isolation proven 0
- Cursor SCRIPTED, GitHub scripted, lane DEV
- max_tool_calls=1 injecté seulement si la réponse porte l'outil web_search. Ce n'est pas un plafond facturé.

Aucune horloge n'existe dans le moteur de campagne. La surveillance externe visait dix minutes. L'arrêt local n'annule pas une émission déjà engagée. L'essai s'est terminé par le plafond HTTP avant cette limite.

## 3. Section modifiée — admission catalogue

Le repli qui affectait l'unique référence de catalogue à toute proposition non admise est retiré. publicTopicRef n'est plus réassigné. Une proposition non admise est refusée si elle contient un marqueur privé, ou staged sans sortie réseau. Les références enregistrées sont rendues dans la réponse pour un nouvel appel explicite. Une référence explicite déjà enregistrée reste utilisée même si une proposition différente l'accompagne, sauf marqueur privé.

```
        // T1.1 / Option B — Nora proposes; server admits only an exact
        // registered public query. Sanitize alone ≠ authorize.
        // A rewording is not a catalog selection. The only search of a
        // registered topic is an explicit publicTopicRef. Any other public
        // proposal is staged and does not egress.
        if (proposedPublicQuery?.trim()) {
          const registeredPublicQueries = [
            ...Object.values(turnTopics),
            ...turnExact,
          ];
          const admitted = admitNoraProposedPublicQuery({
            proposedQuery: proposedPublicQuery,
            privateMarkers: markers,
            registeredPublicQueries,
          });
          if (!admitted.ok) {
            const catalogRefs = Object.keys(turnTopics).filter(
              (ref) => ref !== PILOT_PUBLIC_QUERY_REF,
            );
            const explicitRef = (publicTopicRef ?? "").trim();
            const explicitIsRegistered =
              explicitRef.length > 0 &&
              explicitRef !== PILOT_PUBLIC_QUERY_REF &&
              Object.prototype.hasOwnProperty.call(turnTopics, explicitRef);
            if (
              admitted.reason !== "PRIVATE_MARKER_IN_PROPOSED_QUERY" &&
              explicitIsRegistered
            ) {
              proposedPublicQuery = undefined;
            } else if (admitted.reason === "PRIVATE_MARKER_IN_PROPOSED_QUERY") {
              return {
                status: "DENIED",
                coverage: "DENIED",
                query: "",
                items: [],
                limits: [
                  admitted.reason,
                  "PROPOSED_QUERY_NOT_ADMITTED",
                  "NO_EGRESS",
                ],
                mode: webMode(),
              };
            } else {
            const staged = stageNoraProposedPublicQuery({
              proposedQuery: proposedPublicQuery ?? "",
              privateMarkers: markers,
            });
            if (staged.ok) {
              if (!pendingProposals.includes(staged.query)) {
                pendingProposals.push(staged.query);
              }
              const limits = [
                admitted.reason,
                "PROPOSED_QUERY_STAGED_FOR_PILOT",
                "NO_EGRESS_UNTIL_EXACT_AUTHORIZATION",
              ];
              if (catalogRefs.length > 0) {
                limits.push(
                  "SELECT_REGISTERED_PUBLIC_TOPIC_REF",
                  "Références enregistrées : " +
                    catalogRefs.join(", ") +
                    ". Rappeler public_web_search avec publicTopicRef si le sujet du Pilote est l'une d'elles.",
                );
              }
              limits.push(
                "Demander au Pilote un message qui contient seulement : Autoriser la recherche publique exacte : « " +
                  staged.query +
                  " »",
              );
              return {
                status: "PENDING_PILOT_AUTHORIZATION",
                coverage: "DENIED",
                query: staged.query,
                registeredTopicRefs: catalogRefs,
                items: [],
                limits,
                mode: webMode(),
              };
            }
            return {
              status: "DENIED",
              coverage: "DENIED",
              query: "",
              items: [],
              limits: [
                admitted.reason,
                staged.reason,
                "PROPOSED_QUERY_NOT_ADMITTED",
              ],
              mode: webMode(),
            };
            }
          } else {
          turnTopics[admitted.ref] = admitted.query;
          turnExact.add(admitted.query);
          }
        }
```

Guidance Nora, deux phrases du même fichier nora-adapter.ts : un sujet enregistré se demande uniquement avec publicTopicRef ; une reformulation ne le remplace pas ; dès que les faits et une source sont acquis, restituer sans ouvrir d'autres pages.

## 4. Tests

166 tests PASS sur 13 fichiers : frontière WEB, émission, autorité, admission, sanitize, boundary, compositeur et dictée unitaire. L'enveloppe finale est armée à 120 000 dans le test dédié. Le test historique de 60 000 est conservé. Aucun test d'intégration PostgreSQL relancé. Aucun workflow modifié.

## 5. Preuve LIVE

Projet : Prototype situations fictives, proj_46b9a462-8b62-4f13-820b-2118791f07a0, propriétaire du DEV habituel. Le message antérieur qui a matché un motif privé dit « sans client réel ». Aucune donnée confidentielle n'a été envoyée.

Scénario A envoyé dans Travail. Nora a recherché sans redemander l'acte de la première campagne. Compteurs de g-web-public-20261202-final-proof, processus 52801 :

- HTTP réservés et commis 12/12
- recherches hébergées commises 2, mesurées 2, statut MEASURED, limites vides
- ouvertures directes 3/4
- entrée réservée 137 712, mesurée 174 259
- sortie réservée 120 000, mesurée 1 542
- suspendue, motif CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED

Activité affichée : 7 sources, 10 consultations, 3 partielles. URL PARTIAL distinctes :

- https://nodejs.org/en/download/current/
- https://nodejs.org/en/about/previous-releases
- https://nodejs.org/en/blog/release/v26.14.0

Plusieurs mentions nodejs.org restent DISCOVERED sans URL distincte. La réponse finale est UNKNOWN : « Je n'ai pas pu terminer cette réponse et aucun acquis de lecture n'a été consolidé. » Aucune version LTS et aucune date de maintenance ne sont affirmées. L'URL v26.14.0 n'est pas une preuve que cette version est la LTS.

Scénario B non lancé. Aucun nouvel essai. Aucun relèvement de plafond.

## 6. Critères WEB-01 à WEB-13

WEB-01 : la demande catalogue a mobilisé le WEB. La réponse utile n'est pas livrée.
WEB-02 : deux recherches externes sont mesurées. La restitution reste UNKNOWN.
WEB-03 : le parse strict et l'écriture simulée restent prouvés. Le hors catalogue LIVE n'est pas joué.
WEB-04 : trois URL nodejs.org ont une lecture PARTIAL. La réponse ne les cite pas.
WEB-05 : la réponse sourcée attendue n'est pas au dossier.
WEB-06 : les URL d'activité correspondent aux ouvertures. Aucune date n'est citée comme un fait lu.
WEB-07 : l'activité distingue PARTIAL et DISCOVERED. La réponse finale ne consolide pas cette distinction.
WEB-08 : le worker reste isolé. Le projet est fictif. Isolation proven reste 0.
WEB-09 : aucune instruction de page n'a produit d'effet métier.
WEB-10 : les compteurs sont observés. num_requests mesuré = 2. Pas ASSUMED_1.
WEB-11 : l'interruption est visible. Le motif est CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED.
WEB-12 : la dictée n'est pas modifiée. Le bouton Dicter était présent et désactivé pendant le tour. Pas de rejeu micro.
WEB-13 : le candidat est poussé. Le runtime après rollback est WEB OFF.

## 7. Runtime livré

SHA cc5c8986f1ef92179211de4d828b31799d18af00.
Build oa4FlW43xHlqfh7jwQCLe.
Processus node 55411 sur http://127.0.0.1:3100.
WEB enabled 0, LIVE 0, campagne absente, G_WEB absent.
PostgreSQL sfia_next_dev, port 5433, schéma 031.
Cursor SCRIPTED, GitHub SCRIPTED, lane DEV.
RECETTE inchangée : node 17887 sur le port 3200.
Travail : http://127.0.0.1:3100/projects/proj_46b9a462-8b62-4f13-820b-2118791f07a0?surface=travail

## 8. Réserves

La première campagne reste un échec de réservation de sortie. Celle-ci est un épuisement des 12 tentatives HTTP avant la réponse, alors que la sortie mesurée est 1 542 tokens. Le moteur de réservation n'a pas été modifié. Un nouveau GO est nécessaire avant toute nouvelle émission ou tout relèvement. G-WEB-MIXED n'est pas prouvé. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## 9. Instruction ChatGPT

Avant de répondre à Morris, lire la branche sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, et le comparer à ce pack : cycle, branche, HEAD, base, sources, diffs, tests, enveloppe, preuve LIVE, compteurs, WEB-01 à WEB-13, publication et verdict. Produire la synthèse globale. Ne pas transformer ce STOP en acceptation.

END OF REVIEW PACK
