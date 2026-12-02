# Review Pack FULL — Finalisation de la recherche WEB publique

Cycle 8 — Delivery / implémentation. Profil Critical. Typologie EVOL / INC.
Capacité B1 / CA-02 / P0-03. Macro-lot ML1–ML5, volet recherche WEB.
Date du rapport : 2026-12-02 13:33 Europe/Paris.
Versioning : NO RELEASE. Version technique 0.0.0-dev.
R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NOT ADOPTED.

## 1. Local Git Truth Check

Dépôt : mcleland147/sfia-workspace.
Main autorisé : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548, arbre 97ff94e5.
Le checkout principal n'a pas été utilisé.
Candidat dictée conservé : fix/next-composer-dictation, 3fe150b7a359cc23383809705e520a35b056f24b, arbre 8672b0e6dfb6293ea38d44bfdb72b13eb994aa57.
Branche de travail : fix/next-public-web-search, créée depuis ce commit exact.
HEAD : e250a6690771023aeb0df33c874ca8764eda9530.
Arbre : 2998e5b0b61d8f5eebc0a8de46c69dfb7e359b97.
Auteur : mcleland147 <m.cleland@live.fr>.
Remote origin/fix/next-public-web-search : même SHA. Ascendance de 3fe150b7 confirmée.
Index propre, hors le dossier local non versionné .tmp-sfia-review.
Aucun travail Figma ou CI d'un autre worktree. Aucun reset, rebase, force push, merge historique, PR ou modification de main.

## 2. Fichiers lus et diagnostic

Sources de méthode, architecture, gouvernance, conception et validation WEB déjà présentes sur le candidat. Modules de conversation : frontière publique, registre, session de page, autorisation, sanitize, autorité de requête, outils, citations, adaptateur Nora, tour cognitif, frontière d'émission, comptabilité d'usage. Dossier A3 et dossier de préparation v0.1 local, comparé au commit documentaire 5585a70a sans import du reste de cette branche. Handoff précédent : 4a1d183073c20e6ad982f95a09a3b57e50a4d347.

Chaîne constatée sur le DEV servi avant correction :

- SFIA_WEB_SEARCH_ENABLED=0 et SFIA_WEB_SEARCH_LIVE=0, dans le processus et dans le fichier de voie.
- La frontière publique reste fermée. Les outils ne sont pas attachés. Aucune recherche n'est exécutée.
- Le catalogue DEV de dix requêtes publiques est le seul chemin qui enregistre une requête sans décision humaine. « version LTS de Node.js » peut y correspondre une fois les outils armés. « gestion d'interventions » n'y figure pas.
- Hors catalogue, Nora peut proposer proposedPublicQuery. Le serveur met la requête de côté, sans sortie réseau. L'évaluation cherchait une HumanDecision déjà écrite et ne l'écrivait jamais. Le message dédié aboutissait à DECISION_NOT_FOUND.
- L'outil demandait la commande anglaise AUTHORIZE_PUBLIC_QUERY. L'extracteur français existait, mais s'arrêtait à l'apostrophe.
- Le worker isolé n'injecte max_tool_calls que si une campagne avec maxHostedSearches est active. SFIA_G_WEB_PUBLIC=1 bornerait aussi les réponses Nora privées, parce que l'adaptateur attache la même campagne. Un plafond de trois tentatives HTTP pour tout le processus est incompatible avec un tour Travail plus le worker.
- webSearchTool n'est pas attaché au run privé. SFIA_WEB_SEARCH_ISOLATION_PROVEN n'a pas été forcé. G-WEB-MIXED reste fermé.

Cause confirmée, pas une hypothèse : le parcours d'autorisation exceptionnelle prévu n'était pas raccordé à l'écriture de la décision humaine, et la consigne rendue au Pilote n'était pas le message français déjà reconnu.

## 3. Changements

Aucun fichier créé. Aucune nouvelle persistance, aucune migration, aucun nouveau fournisseur, aucun routeur lexical.

web-public-query-authority.ts ajoute le rattachement du message dédié :

```ts
export const DEDICATED_PUBLIC_QUERY_PURPOSE =
  "Recherche publique hors catalogue demandée par le Pilote";

export function planDedicatedPublicQueryBinding(input) {
  const inspected = inspectWebPublicQueryAuthorityCandidate({
    pilotText: input.pilotText,
    projectId: input.projectId,
    pilotId: input.pilotId,
    purpose: DEDICATED_PUBLIC_QUERY_PURPOSE,
    policyVersion: input.policyVersion,
    now: input.now,
  });
  if (!inspected.ok) return inspected;
  return {
    ok: true,
    inspection: inspected.inspection,
    inspectedFingerprint: inspected.inspection.inspectedFingerprint,
    confirmed: true,
  };
}

export async function bindDedicatedPublicQueryAct(input) {
  const plan = planDedicatedPublicQueryBinding(input);
  if (!plan.ok) return deny(plan);
  return applyWebPublicQueryAuthorityDecision({
    pilotId: input.pilotId,
    projectId: input.projectId,
    inspection: plan.inspection,
    inspectedFingerprint: plan.inspectedFingerprint,
    confirmed: plan.confirmed,
    sourceRef: input.sourceRef,
  });
}
```

Le code réel type le refus sur les codes déjà connus de l'autorité. Un code inconnu reste POISON_OR_NON_DEDICATED. confirmed vaut true parce que le message dédié, et seulement lui, est la confirmation du Pilote pour la requête entre guillemets. L'empreinte inspectée est transmise, pas contournée. Le purpose est la phrase publique fixe, sans identifiant de projet.

run-nora-cognitive-turn.ts n'appelle ce rattachement que si le message est un acte dédié, qu'un projet est présent, et que l'évaluation existante répond DECISION_NOT_FOUND. Une phrase de recherche ordinaire ne passe pas l'inspection. Une décision déjà applicable est réutilisée.

public-web-registry.ts sépare les deux motifs. Le français conserve tout l'intérieur de « », y compris les apostrophes. L'anglais conserve l'intérieur des guillemets doubles.

public-web-search-frontier.ts remplace la consigne anglaise par : Demander au Pilote un message qui contient seulement : Autoriser la recherche publique exacte : « requête ».

nora-adapter.ts dit à Nora qu'un sujet nouveau passe par proposedPublicQuery, reste sans sortie réseau, et que PENDING_PILOT_AUTHORIZATION demande le message dédié exact, sans recherche et sans source inventée.

Documents synchronisés, sans nouveau registre : construction/delivery-history.md (DELIV-2026-12-02-STUDIO-NEXT-PUBLIC-WEB), complément du dossier A3, checkpoint 02/12/2026 du dossier de préparation. Le checkpoint reprend le fait que 5585a70a posait dictée puis WEB, sans importer le reste de la branche documentaire. La dictée de 3fe150b7 est capitalisée avec réserves non bloquantes.

## 4. Critères WEB-01 à WEB-13

WEB-01 : la consigne de mobilisation est en place. Les outils ne sont pas exposés tant que la recherche est désactivée. Mobilisation observée en conversation : non.
WEB-02 : aucun résultat externe. LIVE reste à 0. Non prouvé.
WEB-03 : le plan déterministe accepte « solutions publiques de gestion d'interventions terrain » dans le message dédié, et refuse la phrase ordinaire de recherche. Le rattachement n'a pas été exécuté sur la base DEV. Provenance non contournée.
WEB-04 : l'ouverture d'URL n'a pas été exercée. Non prouvé.
WEB-05 : aucune réponse sourcée observée. Non prouvé.
WEB-06 : aucune citation observée. Non prouvé.
WEB-07 : les instructions distinguent découvert, ouvert et lu. Aucune restitution observée.
WEB-08 : architecture B1 conservée. Aucun outil hébergé sur le run privé. Aucune donnée privée envoyée. Aucun essai d'exfiltration.
WEB-09 : les instructions refusent toujours un effet métier issu d'une page. Non rejoué en LIVE.
WEB-10 : le ledger existant est inchangé. Aucune consommation WEB ce cycle. UNKNOWN n'a pas été converti.
WEB-11 : le refus hors catalogue est formulé en français, dans l'outil. Non affiché à l'écran, parce qu'aucune recherche n'a été lancée.
WEB-12 : la dictée reçue reste dans le candidat. Sas et Travail affichent le champ vide, Dicter un message, et Envoyer désactivé. Aucun clic micro, aucun envoi, aucune création de projet.
WEB-13 : le candidat e250a669 est poussé et servi sur http://127.0.0.1:3100.

## 5. Frontières et enveloppe

Conservé : Nora privée, admission serveur, worker query-only, WEB public. Sanitize et classification ne sont pas traités comme une barrière d'exfiltration. Une requête proposée par Nora n'est pas sa propre preuve. Le catalogue n'est pas devenu la limite définitive : le hors catalogue attend le message dédié et la décision humaine existante. Aucun assouplissement structurel.

Enveloppe préparée, non armée :

- corpus exclusivement public ;
- max_tool_calls=1 par réponse seulement lorsqu'une campagne porte maxHostedSearches ;
- cette injection n'est pas un plafond du nombre de recherches facturées ;
- la mesure a posteriori reste tool_usage.web_search.num_requests, sinon UNKNOWN ;
- trois tentatives HTTP pour tout le processus ne sont pas compatibles avec un tour Travail plus le worker ;
- beginCampaignEnvelope n'est pas branché au parcours produit, parce qu'il persiste et verrouille le processus ;
- SFIA_G_WEB_PUBLIC n'est pas activé, parce qu'il bornerait aussi les réponses Nora ;
- aucun retry, aucun effet métier, aucune émission.

Le risque résiduel à accepter avant toute émission : les destinations hébergées et le nombre facturé peuvent diverger de max_tool_calls. Ce GO n'est pas donné. Les deux exemples de preuve n'ont pas été envoyés.

## 6. Preuves

Build de production réussi avant le commit. Identifiant servi : 1uYPRNceFF-JiqsjtXFIQ.
Tests relancés après le correctif de type, sur le source commité : 7 fichiers, 65 tests passés. Frontière, autorisation, boundary, sanitize, autorité dont les deux cas du message dédié, finitions de dictée, compositeur.
Aucune émission fournisseur. Aucune fixture présentée comme preuve LIVE.
Navigateur : Sas http://127.0.0.1:3100/preparations/prep_afc9d7d2-1d07-4572-af06-01c00fe227fb et Travail http://127.0.0.1:3100/projects/proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8?surface=travail. Conversation du projet chargée. Champ vide. Dicter présent. Envoyer désactivé.

Runtime :

- node 18885 sur 127.0.0.1:3100
- source e250a6690771023aeb0df33c874ca8764eda9530
- build 1uYPRNceFF-JiqsjtXFIQ
- journal : cursor=SCRIPTED github=SCRIPTED lane=DEV startupHold=historical
- SFIA_WEB_SEARCH_ENABLED=0, SFIA_WEB_SEARCH_LIVE=0
- SFIA_COMPOSER_DICTATION=1
- SFIA_DICTATION_PROOF_ENVELOPE non défini
- PostgreSQL 127.0.0.1:5433, base sfia_next_dev
- schéma de code 031, aucune migration dans le commit
- RECETTE : node 17887 sur 127.0.0.1:3200, inchangé

## 7. Garde-fous

Pas de reconstruction de la capacité. Pas de modification de la dictée. Pas de nouveau moteur, fournisseur, persistance ou catalogue de mots. Pas de CI modifiée. Pas de harness. Pas d'environnement temporaire. RECETTE non touchée. Gate LIVE fermé. Le runtime servi correspond au SHA poussé.

## 8. Champs §9.1

1. Date et heure : 2026-12-02 13:33 Europe/Paris.
2. Local Git Truth Check : section 1.
3. Fichiers lus : section 2.
4. Actions réalisées : diagnostic, rattachement de l'acte dédié, consigne française, tests, build, publication, service DEV.
5. Fichiers créés / modifiés : aucun créé. Neuf fichiers modifiés, section 3.
6. Diff stat : 9 fichiers, +172 / −10, 3fe150b7..e250a669.
7. Validations : section 6.
8. Garde-fous confirmés : section 7.
9. Review pack réinitialisé : oui. Le pack de finition dictée est remplacé par celui-ci.
10. Review pack créé : oui, mono-cycle.
11. Niveau : full.
12. Review pack complété avant rapport final : confirmé. Pas de stub.
13. Review pack limité au cycle courant : confirmé.
14. Ouverture review pack : best effort, fichier local.
15. Réserves : fidélité de dictée non bloquante. Résultats externes non observés. WEB-02, WEB-04, WEB-05 et WEB-06 non prouvés. Le message dédié n'a pas été envoyé sur la base DEV. MP06 OPEN. MP07 OPEN.
16. Décisions Morris requises : oui. Accepter explicitement le risque résiduel de facturation et de destinations hébergées avant toute émission WEB LIVE, sur une enveloppe adaptée au tour Travail plus au worker.
17. Couverture : aucun fichier créé. Fonctions ajoutées et remplacements cités. synthesis only = no.
18. Review Handoff Git : décision required. Mode publish-in-cycle. Push borné autorisé. Source .tmp-sfia-review/chatgpt-review.md. Branche sfia/review-handoff. Fichier sfia-review-handoff/latest-chatgpt-review.md. Parent attendu : 4a1d183073c20e6ad982f95a09a3b57e50a4d347. Le SHA du handoff est vérifié après le publisher et rapporté à Morris. Il ne peut pas figurer dans ce pack avant ce commit.
19. Verdict : ci-dessous. Il n'est READY qu'une fois le handoff distant vérifié.
20. Fake / Real : applicable oui. Entrée : capacité implémentée, preuves déterministes existantes, WEB LIVE non prouvé. Fake utilisé : fixtures déjà présentes des tests de frontière. Frontière REAL : le worker public et les pages consultées. Ce cycle ne franchit pas cette frontière. Preuve LIVE bornée : cycle suivant, après GO. Claims autorisés : écart d'autorité confirmé et corrigé, flags DEV réels, tests déterministes, runtime publié. Claims interdits : recherche exécutée, citations observées, plafond financier garanti, sécurité MIXED prouvée, réception ML5. DETERMINISTIC PROVEN n'est pas présenté comme READY FOR REAL.

## 9. Verdict

WEB DEV DELIVERED — REMOTE SOURCE VERIFIED

READY FOR BOUNDED PUBLIC WEB LIVE PROOF

La recherche n'est pas encore fonctionnelle pour le Pilote : elle reste désactivée, et aucune émission n'a eu lieu. Le hors catalogue peut être instruit par le message dédié français, rattaché à la décision humaine existante. Le GO de risque résiduel est en attente.

PUBLIC WEB FUNCTIONAL n'est pas prononcé.
G-WEB-MIXED n'est pas prouvé.
Réception globale ML5 non prononcée.
R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## 10. Instruction ChatGPT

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
> **Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris comprenant **au minimum** :
> 1. l'objectif et le périmètre du cycle ;
> 2. les actions et changements réellement réalisés ;
> 3. les principaux résultats et validations ;
> 4. les risques, réserves, écarts ou éléments non couverts ;
> 5. la distinction entre observations, recommandations et décisions déjà validées ;
> 6. le verdict ChatGPT ;
> 7. la prochaine décision ou action attendue de Morris.
>
> La synthèse doit être compréhensible sans devoir relire l'intégralité du rapport Cursor ou du review pack, tout en restant fidèle au contenu du handoff Git.
>
> Elle ne doit **pas** transformer une recommandation, une hypothèse ou un résultat technique en décision validée sans GO Morris.
>
> Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :
>
> **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**
>
> Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :
>
> **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**
>
> **Le rapport Cursor seul ne remplace pas le handoff Git.** ChatGPT doit lire depuis Git :
> branche `sfia/review-handoff` · fichier `sfia-review-handoff/latest-chatgpt-review.md`

END OF REVIEW PACK
