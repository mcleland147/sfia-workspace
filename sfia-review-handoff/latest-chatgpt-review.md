# SFIA STUDIO NEXT — REVIEW PACK FULL

Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : EVOL
Méthode : SFIA v2.6
Date locale : 2026-12-04 04:50 CET
Jalon : R5 IN PROGRESS
Macro-lot : ML5 OPEN
Capacité : finalisation du socle cognitif natif mono-agent
Capacité suivante : délégation via Agents as Tools — non commencée
Classe : NO RELEASE
Version : 0.0.0-dev
N01 / N02 : ACCEPTED WITH RESERVES
N03 : ON HOLD
N04–N08 : NOT RUN
R6 : NOT STARTED
NO RELEASE. NOT ADOPTED.

Verdict : READY FOR REVIEW — TECHNICAL CANDIDATE

Ce verdict n'est pas une réception du socle, pas un GO LIVE, pas un GO délégation, pas une bascule DEV et pas une livraison produit.

---

## 1. Contexte et objectif

Morris a levé uniquement le STOP de calibration pour une qualification expérimentale à 32 tours SDK, sous transport substitué, commune aux profils Simple, Analyse et Investigation.

Conservé : seuils 1 000 000 et 2 000 000, Luna Medium au départ, absence de multi-agent, absence de LIVE, runtime DEV actuellement servi.

Résultat de ce cycle : le plafond 32 est appliqué par la fonction produit uniquement lorsque `SFIA_EXPERIMENTAL_SDK_MAX_TURNS` vaut exactement `32`. Le garde d'émission refuse une nouvelle génération lorsque la réserve historique de 12 000 tokens serait consommée, et le refus emprunte la restitution technique déjà présente. Les usages partiels et inconnus ne sont plus assimilés à une mesure complète. Un item structuré nécessaire reste ouvert malgré COMPLETE/SUFFICIENT. Studio ne relance pas une investigation pour cette contradiction.

---

## 2. Git Truth Check

### Entrée

Dépôt : mcleland147/sfia-workspace
Worktree produit : `/Users/morris/Projects/sfia-wt-next-cognitive-efficiency-20261203`
Branche : `fix/next-cognitive-investigation-efficiency`
HEAD produit : `72509f5a51315a04254708654a8a5f799d8459c3`
origin/main : `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
merge-base HEAD / origin/main : `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
Snapshot d'entrée : `f504a8a10a736f5ff93910cc53019aeda61a5023`
Arbre snapshot d'entrée : `c582885eb9cfa6f760edaf3a9113b5fea75eb97f`
Arbre web snapshot d'entrée : `02a1dea5fb7ada00d5ac244e015b94a2ccd22d33`
Arbre web de la base produit : `35d997da9a083c39a8d2fe50eff27a2abb09a1d8`
Handoff d'entrée : `4d329136f4122d8c439618a2ad5a10287f9d1484`
Blob d'entrée : `ccd6d9a736c9c738d1e744427f3c13d775e1cf5f`

Le candidat local correspondait à `f504a8a1` sur les chemins du snapshot avant les modifications de ce cycle. Aucun checkout, cherry-pick, merge, reset, stash ou rebase. Index produit vide au départ et à la fin.

### Sortie

HEAD produit inchangé : `72509f5a51315a04254708654a8a5f799d8459c3`
Branche produit inchangée.
Index produit vide.
Aucun commit produit. Aucun push produit.

Travail local conservé : 15 fichiers suivis modifiés (`+404 / -196` contre HEAD) et 4 tests non suivis inclus dans le snapshot. `.tmp-sfia-review/` reste non suivi.

Worktrees observés, non modifiés hors de leur rôle : main `4b1a0580`, handoff `4d329136` avant publication, revue `d5b38561` après publication, DEV servi dans le worktree de construction, RECETTE `50c4bce3`.

---

## 3. Sources lues

Processus : le mandat de ce cycle, le contrat d'efficience v2.0 et la conception de conduite v0.6 déjà applicables. Pas de nouvelle décision normative.

Code lu puis modifié dans le worktree produit, ensuite relu via les blobs du snapshot `d5b38561` :

- `web/src/domains/conversation/cognitive-policy.ts`
- `web/src/domains/conversation/provider-emission-frontier.ts`
- `web/src/domains/conversation/nora-adapter.ts`
- `web/src/domains/conversation/run-nora-cognitive-turn.ts`
- `web/src/domains/conversation/cognitive-conductor.ts`
- `web/src/domains/conversation/cognitive-conductor-terminal.ts`
- tests unitaires nommés dans la section Preuves

Documentation factuelle mise à jour : as-built du conducteur, `construction/delivery-history.md`. Le suivi de chantier du cycle précédent est conservé. `governance/decisions/` n'a pas été modifié.

---

## 4. Décisions applicables

Morris, ce cycle :

1. Plafond expérimental commun de 32 tours SDK, transport substitué seulement.
2. Seuils 1M et 2M conservés. Pas de hausse d'enveloppe.
3. Protection cumulative et réserve de restitution avant toute activation.
4. Réexamen des limites locales sans modification arbitraire.
5. Luna Medium. Pas de multi-agent. Pas de LIVE.

32 n'est pas une politique opérationnelle adoptée. Toute autre valeur de tours reste interdite sans un nouveau STOP. La réserve quantitative 12 000 n'a pas été changée. Son comportement a été changé : elle n'autorise plus une dernière émission quelconque.

---

## 5. Constats d'entrée et traitement

A. Le garde ne garantissait pas la finalité de la réserve et se réinitialisait au binding.
Traité : un garde déjà présent conserve les inconnues et prend le maximum des compteurs. Une émission qui entrerait dans les 12 000 tokens restants est refusée `RESTITUTION_RESERVE_HELD`.

B. Une mesure présente sur une seule composante était traitée comme connue, l'autre ramenée à zéro.
Traité : une seule composante connue marque `partialUnreconciled` et additionne seulement la composante mesurée. Les deux absentes marquent `unknownUnreconciled` sans ajouter de tokens.

C et D. Le probe pouvait partir sans garde.
Traité : `bindCognitiveResourceGuard` est appelé sur le chemin vivant avec les ressources du travail, ou avec un garde provisoire à zéro. Le probe transmet explicitement `{0, 0, 0}`. La génération principale transmet les compteurs du travail. Un rebind ne remet pas les inconnues à zéro.

E. COMPLETE/SUFFICIENT neutralisait tout `necessaryRemaining`.
Traité : le texte libre restant ne bloque plus un résultat suffisant. Un `remainingWorkItem` structuré OPEN ou BLOCKED, non facultatif et non synthétique, maintient le travail ouvert. Aucune relance n'est déclenchée.

F. Plafonds 2/8/8 hérités de l'ancien découpage.
Traité pour l'expérimentation seulement : `maxTurnsForPolicy` retourne 32 si, et seulement si, la variable vaut `32`. `16` ou toute autre valeur est ignorée. `maxProviderCalls` des budgets opérationnels n'est pas modifié.

G. La preuve SDK s'arrêtait à 2 tours et ne traversait pas encore 32.
Traité au niveau Runner réel et frontière d'émission. La limite de ce niveau est décrite dans les réserves : ce n'est pas un appel de `generate` Nora de bout en bout.

---

## 6. Modifications de ce cycle

Delta contre le snapshot d'entrée `f504a8a1` : 14 fichiers, `+462 / -72`.

Cumul contre la base produit `72509f5a` : 19 fichiers, `+902 / -196`.

### 6.1 Calibration

`maxTurnsForPolicy` :

```
if ((process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS ?? "").trim() === "32") {
  return 32;
}
return Math.max(2, policy.budgets.maxProviderCalls);
```

`nora-adapter.ts` calcule `const maxTurns = maxTurnsForPolicy(policy)` et le passe à `run()` (ligne 1529). Cette variable n'est pas posée sur le processus DEV servi.

`maxTurns` n'est pas `maxProviderCalls`, ni un nombre d'émissions HTTP, ni un nombre d'outils, ni un nombre de segments.

### 6.2 Protection cumulative

`admitCognitiveResourceEmission` couvre le chemin sans campagne et le chemin avec campagne, avant l'ouverture réseau. `http.input_tokens_count` est admis sans occuper `inFlight` et sans décrémenter une réservation de génération.

Refus :

- usage inconnu non réconcilié : `COGNITIVE_USAGE_UNKNOWN`
- usage partiel : `COGNITIVE_USAGE_PARTIAL`
- émission déjà en vol : `COGNITIVE_EMISSION_IN_FLIGHT`
- 120 segments : `GLOBAL_SEGMENT_BUDGET_EXHAUSTED`
- cumul atteint ou prochaine borne démontrable au-dessus de 2M : `GLOBAL_TOKEN_BUDGET_EXHAUSTED`
- reste inférieur ou égal à 12 000 alors que le travail a déjà consommé : `RESTITUTION_RESERVE_HELD`

Le franchissement de 1M pose `reevalNoted` et laisse l'émission courante passer. Le conducteur enregistre `REEVAL_THRESHOLD_1M` après le segment. Nora n'est pas forcée à une seconde analyse.

Le code de réservation HTTP reste `CAMPAIGN_ENVELOPE_EXHAUSTED`. La raison porte le code cognitif. Ce n'est pas un second livre FinOps.

### 6.3 Restitution

`categorizeProviderError` classe un message contenant `RESTITUTION_RESERVE_HELD` en `restitution_reserve`. `isTechnicalSegmentBoundaryCategory` traite cette catégorie comme `max_turns` : le chemin déjà existant de `runLiveWithTools` produit une limite technique, conserve les acquis observés sur la réponse, et ne fabrique pas une qualification. Le conducteur peut ensuite composer la restitution partielle depuis l'état durable. Aucune génération supplémentaire n'est ouverte dans la réserve. Aucune réponse n'est inventée en l'absence d'acquis : le texte de limite technique le dit.

La phrase d'as-built qui autorisait encore une émission de réserve a été corrigée.

### 6.4 Terminaison

`blockingRemaining` est vrai si un item structuré nécessaire est ouvert, ou si un reste nécessaire existe sans disposition COMPLETE et suffisance établie. Une contradiction explicite laisse le travail ouvert. Elle ne relance pas le Runner.

`continueWork` du segment nominal reste `false`. Le conducteur n'ouvre un segment supplémentaire que pour une restitution après soft-stop d'enveloppe, mécanisme déjà présent avant ce cycle.

### 6.5 Limites locales non modifiées

Profils opérationnels laissés en l'état :

- maxD4ToolCalls : 2 / 10 / 12
- maxGitToolCalls : 6 / 12 / 14
- wallClockMs : 600000 / 600000 / 1800000
- maxD4CharsReturned : 100000 / 64000 / 48000

Aucune de ces valeurs n'a été démontrée, sous transport substitué, comme le blocage d'un résultat utilisateur que les 32 tours et la protection cumulative ne couvrent pas déjà. Elles restent des protections de payload, de durée et d'outils propriétaires. Recommandation : les conserver. Pas de nouvelle grille. Pas d'arbitrage chiffré supplémentaire dans ce cycle.

### 6.6 Fichier créé

`web/tests/unit/native-runner-32.integration.test.ts`

Le Runner réel `@openai/agents` 0.21.0 reçoit `maxTurns` retourné par `maxTurnsForPolicy` alors que `maxProviderCalls` vaut 8. Le transport substitué, enveloppé par `createFrontierAwareFetch`, renvoie 8 appels d'outil puis un message. Le test observe `responsesN === 9`, un `finalOutput` contenant « Synthèse », et un arrêt avant 32.

`web/tests/unit/native-runner-32-limit.integration.test.ts`

Même fonction produit, même SDK, transport qui ne renvoie que des appels d'outil. Le Runner lève une erreur de maximum de tours. Le test observe `responsesN === 32`.

Ces deux fichiers sont isolés l'un de l'autre parce qu'un second `run()` dans le même module réutilisait le client du premier test. Ce n'est pas un second plafond.

`web/tests/unit/native-runner-maxturns.integration.test.ts` conserve l'arrêt historique à `maxTurns` 2.

Les clés de ces tests sont des clés de fixture. Elles ne sont pas la clé DEV.

---

## 7. Preuves exécutées

SDK réel, transport substitué, le 2026-12-04 :

- arrêt naturel : 9 réponses de génération, texte final présent, plafond 32 non atteint. PASS.
- boucle anormale : arrêt SDK à exactement 32 réponses. PASS.
- arrêt historique à 2 tours. PASS.
- les trois fichiers passent dans le même lancement Vitest.

Garde et terminaison, même cycle :

- `cognitive-resource-guard.test.ts` : 6 tests PASS, dont refus à 2M, refus à 120 segments, réserve tenue, usage partiel après rebind, plafond 8 / valeur 16 ignorée / valeur 32 acceptée.
- `cognitive-conduct-boundaries.test.ts` : suite PASS, y compris F01b qui classe `RESTITUTION_RESERVE_HELD` comme frontière technique sans qualification métier.
- `ml5-c16-cognitive-integration.test.ts` : PASS dans le même lancement que les frontières, avant l'ajout de F01b. Un item structuré nécessaire laisse le travail OPEN, un seul segment.
- `ml5-provider-emission-frontier.test.ts`, cas « reattaches the same counters » : PASS avec l'environnement de fixture du fichier. La protection d'identité n'a pas été désactivée.
- `ml5-c2` restitution, enveloppe et allocation Luna : PASS dans le lancement précédent de ce cycle.

TypeScript `tsc --noEmit` rejoué après le garde et après les tests SDK. Aucune erreur dans les fichiers touchés par ce cycle. Les 18 erreurs historiques restent, ainsi que l'erreur de typage `execute` déjà présente dans `ml5-provider-sdk-agents-tool-loop.integration.test.ts`. Elles n'ont pas été corrigées.

ESLint sur les deux tests SDK : 0 erreur. Les avertissements historiques de variables préfixées dans la politique, l'adaptateur et la frontière n'ont pas été traités.

`git diff --check` : propre sur le produit et sur les index de revue.

---

## 8. Validations non exécutées

- Build Next isolé : non produit. Le construire dans `web/.next` écraserait l'artefact servi par le PID 6952. Aucun second emplacement de build n'a été ouvert.
- PostgreSQL d'intégration : non rejoué dans ce cycle.
- Navigateur : non rejoué dans ce cycle.
- Suite ESLint du projet entier : non rejouée.
- Appel OpenAI facturable : non effectué.
- Campagne LIVE : hors mandat.
- Les parcours de persistance D7 listés au mandat (perte d'ACK, lease, double effet) ne sont pas rejoués ici. Le code de ce cycle ne modifie pas le schéma, le fencing ni le contrat de readiness.

Ne pas lire les tests unitaires comme une preuve de persistance ou de navigateur.

---

## 9. ENV et version

DEV servi, vérifié après publication :

- `127.0.0.1:3100`, PID 6952
- BUILD_ID fichier : `WbRA397NzCIeK0Hi_0fLt`
- ce processus n'a pas été redémarré
- `SFIA_EXPERIMENTAL_SDK_MAX_TURNS` n'y est pas activé
- base historique non mutée
- schéma produit inchangé : 031

RECETTE : `127.0.0.1:3200`, PID 96312, non redémarrée.

Version produit : `0.0.0-dev`, source `web/src/lib/product-version.ts`, non modifiée. Pas de tag, pas de RC, pas de promotion.

Build expérimental : absent.
Runtime servi : build antérieur `WbRA397NzCIeK0Hi_0fLt`, code antérieur au candidat.

---

## 10. DEV REVIEW SNAPSHOT

Verdict : DEV REVIEW SNAPSHOT PUBLISHED — REMOTE VERIFIED

Branche : `sfia/next-dev-review`
SHA final : `d5b38561df1361f97c1eac04523d6d0b4e254b35`
Parent : `b81ab3948ffda18ca710452c938c5d30543205ed`
Lignée fast-forward depuis l'entrée : `f504a8a1` → `b1121aeb` → `b81ab394` → `d5b38561`
Remote `origin/sfia/next-dev-review` : `d5b38561df1361f97c1eac04523d6d0b4e254b35`
Arbre source : `35a9e3a39a5216ecc9de856f9b63aad8f7a22692`
Arbre web : `3fdb40ea3cfe8f6ba227f8b703e78171f57048b1`
Base produit : `72509f5a51315a04254708654a8a5f799d8459c3`
Arbre web de cette base : `35d997da9a083c39a8d2fe50eff27a2abb09a1d8`

Contrôle : les 19 blobs du diff cumulé sont identiques aux fichiers du worktree produit. Index produit vide après le push. HEAD produit inchangé.

Fichiers du cumul :

- as-built du conducteur
- suivi de chantier ML5
- delivery-history
- terminal, conducteur, politique, adaptateur, frontière, tour Nora
- tests de frontières, garde, c16, Luna, frontière d'émission, boucle d'outils, continuité web
- trois tests Runner : 2 tours, arrêt naturel à 9, arrêt de boucle à 32

Confidentialité : pas de `.env`, pas de secret DEV, pas de dump, pas de `node_modules`, pas de `.next`, pas de `.tmp-sfia-review`. Les clés des tests sont des fixtures déjà destinées au dépôt de revue.

Le snapshot n'est pas une livraison produit. Le build servi n'est pas ce SHA.

---

## 11. Limites et réserves

R1. Les preuves à 9 et à 32 tours exécutent le Runner réel, la fonction produit `maxTurnsForPolicy` et la frontière d'émission. Elles n'exécutent pas `generate` de Nora ni le service de conversation. Le branchement produit existe : `run()` reçoit `maxTurnsForPolicy(policy)`. Il n'a pas été le sujet du test de 9 tours.

R2. Le garde refuse la réserve. La restitution utile dépend du chemin de limite technique déjà présent dans l'adaptateur, puis de la composition partielle du conducteur lorsqu'il y a des acquis. Il n'existe pas une génération réservée dont on aurait mesuré que l'entrée plus la sortie tiennent dans le reste. Si le contexte utile dépasse le reste, la réponse est la restitution des acquis ou le constat qu'aucun acquis n'est consolidé. Pas une nouvelle consultation.

R3. Le seuil 1M est observable. Il ne déclenche pas à lui seul une nouvelle stratégie. L'équivalence avec une réévaluation décidée par Nora pendant le Runner n'est pas démontrée.

R4. Le refus d'une seconde émission pendant qu'une émission est en vol est un comportement séquentiel explicite. La concurrence multi-agent n'est pas prouvée et n'est pas activée.

R5. Les plafonds D4, Git, durée et caractères restent ceux d'avant. Ils ne sont pas revalidés par le GO 32.

R6. Build isolé, PostgreSQL et navigateur non rejoués. Le runtime servi reste l'ancien build.

R7. Dix-huit erreurs TypeScript historiques et l'erreur de typage du test de boucle d'outils restent. Elles sont hors correctif.

R8. Qualité cognitive, latence réelle et consommation réelle ne sont pas mesurées. Les durées sous transport substitué ne sont pas une performance LIVE.

R9. La réception du socle mono-agent n'est pas demandée. La délégation n'est pas commencée.

---

## 12. Dette et suite

Décisions Morris encore ouvertes, à traiter ensemble et non en micro-cycles :

1. Garder 32 comme hypothèse de qualification, ou l'adopter plus tard comme plafond opérationnel. Ce cycle ne l'adopte pas.
2. Autoriser, plus tard, une bascule DEV distincte. Elle n'est pas faite.
3. Autoriser, plus tard, une campagne LIVE bornée. Elle n'est pas faite.
4. Recevoir ou non le socle mono-agent après revue. La délégation attend cette réception.
5. Les limites D4, Git, durée et caractères peuvent rester. Aucun chiffre nouveau n'est proposé.

Condition de bascule DEV, si Morris l'ouvre plus tard : processus distinct ou remplacement assumé du build, variable expérimentale explicitement posée, base DEV identifiée, RECETTE non touchée. Ce n'est pas le contenu de ce cycle.

---

## 13. Garde-fous

Pas de LIVE. Pas d'appel facturable. Pas de migration. Pas de mutation RECETTE. Pas de commit produit. Pas de PR. Pas de merge. Pas de changement de SDK. Pas de changement de modèle initial. Pas d'Agents as Tools. Pas de second conducteur. Pas de second livre FinOps. Pas de hausse de 1M ou de 2M. Pas d'activation de 32 sur le PID 6952. Pas d'écrasement de `.next`.

---

## 14. Review pack

Réinitialisation : le fichier `.tmp-sfia-review/chatgpt-review.md` a été réécrit, pas complété par append.
Niveau : FULL.
Mono-cycle : oui.
Stub : non.
Couverture : contexte, git, sources, décisions, delta de cycle, cumul, fichier créé décrit par ses assertions exécutées, preuves, non-exécutés, environnement, snapshot, réserves, suite, verdict.
Le lien vers le snapshot ne remplace pas ces sections. Le code complet est dans le snapshot.

---

## 15. Fake / Real

Frontières : OpenAI Responses, Agents SDK, outils, PostgreSQL, effets propriétaires, HTTP, navigateur.

Transport substitué pour tout appel fournisseur de ce cycle.

Parité : les contrats d'admission, la fonction de tours, la frontière d'émission et le refus de réserve sont ceux du produit. Le Runner est le SDK installé.

Realism gaps : jugement de Nora, choix réel des outils, latence, consommation facturée, erreurs réseau réelles, qualité de la réponse, données réelles.

Niveau atteint : DETERMINISTIC PROVEN sur le plafond SDK, le garde d'émission, la classification de la réserve et la terminaison structurée.

Niveau non atteint : le parcours Nora intégré de bout en bout à 32 tours, PostgreSQL, navigateur, REAL BOUNDARY PROVEN, END-TO-END REAL PROVEN.

DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

---

## 16. Instruction à ChatGPT

Avant de répondre à Morris, consulter les deux publications de ce cycle.

SOURCE 1 — REVIEW HANDOFF

Branche : `sfia/review-handoff`
Fichier : `sfia-review-handoff/latest-chatgpt-review.md`

Vérifier le commit, le blob, le cycle, les sources, les modifications, les preuves, les réserves et le verdict.

SOURCE 2 — DEV REVIEW SNAPSHOT

Branche : `sfia/next-dev-review`
SHA : `d5b38561df1361f97c1eac04523d6d0b4e254b35`

Vérifier le commit et les arbres. Comparer `72509f5a` au snapshot. Comparer `f504a8a1` à `d5b38561`. Lire les fichiers modifiés, en particulier `cognitive-policy.ts`, `provider-emission-frontier.ts`, `nora-adapter.ts`, `cognitive-conductor-terminal.ts` et les trois tests Runner. Distinguer la preuve source de la preuve runtime : le build servi reste `WbRA397NzCIeK0Hi_0fLt`.

Puis produire : objectif, changements constatés, analyse indépendante, validations, risques, recommandations, verdict ChatGPT, prochaine décision Morris.

Aucun passage implicite au LIVE, à la délégation, à la publication produit ou à la promotion.

---

## 17. Verdict

READY FOR REVIEW — TECHNICAL CANDIDATE

Le socle expérimental est publiable pour revue. Il n'est pas reçu, pas servi, pas adopté.
