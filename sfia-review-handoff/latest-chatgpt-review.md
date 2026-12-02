# Review Pack FULL — Studio Next — dictée du compositeur

Date du rapport : 2026-12-02, Europe/Paris.
Cycle : 8 — Delivery / implémentation.
Profil : Critical. Frontière OpenAI Realtime, microphone, WebSocket, confidentialité, intégrité du brouillon.
Typologie : INC.
Macro-lot : finalisation des prérequis fonctionnels. Volet : dictée uniquement.
Review pack : réinitialisé pour ce cycle. Mono-cycle. Niveau FULL.

## 1. Local Git Truth Check

Dépôt : mcleland147/sfia-workspace.
Worktree : /Users/morris/Projects/sfia-wt-next-dictation-20261202.
Branche : fix/next-composer-dictation.
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548.
Arbre de base : 97ff94e5bb46b899d33098a4d2dbf555dc63d167.
HEAD final : ade156458be561e5352ceb3deaf867cecb462a9f.
Arbre final : 3bf74e038936fb3af06379087d150debe1a1cf8b.
Parent : 6042d4ff. Aucun push projet. Aucune PR. Aucun merge. main non modifié.

Identité du commit : Morris Cleland <morris@MacBook-Air.local>.
Identité du parent : mcleland147 <m.cleland@live.fr>.
La configuration Git n'a pas été modifiée. L'identité locale inférée diffère de l'identité des commits précédents.

Worktrees préservés : sfia-wt-next-ml5-20261123, sfia-wt-next-docs-20261202, RECETTE servie sur le port 3200. Aucun reset, clean, force push ou suppression de branche.

## 2. Sources consultées

Lues pour ce cycle :
- projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
- projects/sfia-studio-next/construction/chantiers-actifs/suivi-trajectoire-corrective-post-recette-equipeo.md, échec LIVE du 28/11 et L6
- projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
- projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
- projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-admission.ts
- projects/sfia-studio-next/web/src/lib/openai-lane-guard.ts
- projects/sfia-studio-next/web/node_modules/ws/lib/buffer-util.js, ws 8.23.0
- projects/sfia-studio-next/web/next.config.ts, serverExternalPackages inchangé
- dossier 5585a70aab3e4361fa6b557f16b878adce588d19, lu par fetch d'objet, sans merge
- prompts/templates/sfia-cycle-execution-template.md, §9.1 et bloc Instruction ChatGPT
- scripts/sfia/publish-review-handoff.sh

Nommées par le contrat et non rouvertes ici : guide de routage, règles, operating model, pipeline, decision engine, principes, checklist, SEF, roadmap, environnements, versioning, nommage, vision cible, plan de preuve audio, contrat visuel, recette MaintiPlan, handoffs 70869d23, af3c65ac et 49bf7b24. Le dossier 5585a70 cite le cutover 49bf7b24. Handoff courant avant publication : 7907a48a.

## 3. Diagnostic

Cause établie sur le build de production Next, sans appel fournisseur et sans wrapping de https.request.

Next remplace la dépendance optionnelle bufferutil par un module vide. Au chargement, ws lit WS_NO_BUFFER_UTIL. Si la variable est absente, il retient ce module et, pour une trame d'au moins 48 octets, appelle bufferutil.mask. Le module vide n'a pas cette fonction. session.update dépasse 48 octets. La première trame meurt dans Studio. Aucun PCM ne part. session.updated n'arrive pas. L'HTTP 400 historique et l'absence de cause fournisseur s'expliquent par cet échec local. L'exception historique b.mask is not a function est le même mécanisme. Le wrapping https.request du 28/11 n'a pas été reproduit et n'est pas nécessaire pour l'expliquer.

Le correctif pose WS_NO_BUFFER_UTIL=1 dans le module de session avant le import dynamique de ws. ws utilise alors son masque JavaScript. Le protocole, le modèle gpt-live-transcribe, l'URL intent=transcription et les dépendances ne changent pas. next.config.ts n'est pas modifié.

Sonde sur le chemin produit, build emFzUN6y5UxsrZlM9jK8-, serveur 127.0.0.1:3101, socket locale sans fournisseur et sans secret : {"ok":true,"frames":1,"bytes":150}. La route de sonde a été retirée avant le commit. Le build final du candidat, sans cette route, est Ra_0ByJV4ELkkjN92MStu, Next 15.5.29, compilation réussie.

## 4. Actions

- Branche locale isolée depuis main 6042d4ff.
- Garde de masque dans le module de session.
- Enveloppe de preuve inactive par défaut. SFIA_DICTATION_PROOF_ENVELOPE=bounded fixe maxDurationMs à 60000 et maxPcmBytes à 1440000. Les limites produit par défaut restent 10 minutes et environ 12 minutes de PCM.
- Test unitaire du refus BUFFER_LIMIT au-delà de 1440000 octets, brouillon initial conservé.
- Le test de séquence pose SFIA_DICTATION_TRANSPORT=fixture. Sans clé et sans ce transport, l'admission LIVE refuse la création. Ce n'est pas un contournement vers le fournisseur.
- Entrée DELIV-2026-12-02-STUDIO-NEXT-DICTATION-FRAMING. Complément as-built du 2026-12-02.
- Serveur 3101 arrêté. Port 3101 libre. PostgreSQL 5437 non démarré.
- Aucune émission OpenAI, Nora ou Cursor. Démarrage DEV tenu en historical. Modes Cursor et GitHub SCRIPTED.

## 5. Créations

Aucun fichier produit conservé. La route temporaire src/app/api/dev/dictation-frame-probe/route.ts a servi à la sonde puis a été supprimée. Elle n'est pas dans ade15645.

## 6. Diff utile

6 fichiers, 81 insertions, 1 suppression.

```
diff --git a/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md b/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
@@ -21,6 +21,12 @@
+## Complément 2026-12-02 — cadrage du build
+
+Le build de production Next remplace la dépendance optionnelle `bufferutil` par un module vide. `ws` appelle alors `mask` pour toute trame d'au moins 48 octets et lève `mask is not a function` avant l'envoi de `session.update`. Le module de session pose `WS_NO_BUFFER_UTIL=1` avant le chargement de `ws`, ce qui retient le masque JavaScript déjà prévu par la bibliothèque. Le protocole, le modèle et les dépendances ne changent pas. Une sonde locale, sans fournisseur et sans secret, a fait passer une trame de 150 octets. Le micro physique et l'appel fournisseur restent non exécutés.
+
+`SFIA_DICTATION_PROOF_ENVELOPE=bounded` resserre une session à 60 secondes et 1 440 000 octets PCM. Sans cette variable, les limites produit restent celles par défaut.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
+  BOUNDED_DICTATION_PROOF_LIMITS,
+if (!process.env.WS_NO_BUFFER_UTIL) process.env.WS_NO_BUFFER_UTIL = "1";
+  const proofEnvelope = (env.SFIA_DICTATION_PROOF_ENVELOPE ?? "").trim() === "bounded";
+  const limits = {
+    ...DEFAULT_DICTATION_LIMITS,
+    ...(proofEnvelope ? BOUNDED_DICTATION_PROOF_LIMITS : {}),
+    ...input.limits,
+  };

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
+export const BOUNDED_DICTATION_PROOF_LIMITS = {
+  maxDurationMs: 60_000,
+  maxPcmBytes: 1_440_000,
+} as const;

diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-client-seq-contract.test.ts
+    process.env.SFIA_DICTATION_TRANSPORT = "fixture";

diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
+    delete process.env.SFIA_DICTATION_PROOF_ENVELOPE;
+  it refuses PCM beyond the bounded proof envelope
+    expect maxPcmBytes 1440000, maxDurationMs 60000, extra PCM BUFFER_LIMIT, baseline brouillon initial
+    expect source contains process.env.WS_NO_BUFFER_UTIL = "1"
+    expect JSON session.update length >= 48
```

Le diff complet est celui de ade15645. delivery-history.md reçoit l'entrée DELIV-2026-12-02-STUDIO-NEXT-DICTATION-FRAMING en tête. Le complément as-built est cité intégralement ci-dessus.

## 7. Tests et build

Vitest, trois fichiers, 38 tests passés :
- tests/unit/ml3-composer-dictation-client-seq-contract.test.ts
- tests/unit/ml3-composer-dictation-reducer.test.ts
- tests/unit/ml3-composer-dictation-session.test.ts

Les erreurs FinOps DATABASE_URL missing dans ces tests sont le refus déjà connu d'une persistance sans DSN. Elles ne font pas échouer les assertions. Le test d'intégration PostgreSQL et les specs navigateur n'ont pas été relancés : le delta ne change pas le schéma et aucune base 5433, 5434 ou 5436 n'a été utilisée.

Build final : Next 15.5.29, BUILD_ID Ra_0ByJV4ELkkjN92MStu, exit 0. Avertissements de lint préexistants, non corrigés. product-version.ts inchangé, 0.0.0-dev. Pas de ci:qualify : le correctif est borné au module de dictée et le build de production a été vérifié.

## 8. DICT-01 à DICT-10

| Oracle | État |
|---|---|
| DICT-01 Disponibilité | Code inchangé : le micro suit la capability. Navigateur NOT RUN. |
| DICT-02 Ouverture | listening seulement après session.updated. Non rejoué chez le fournisseur. |
| DICT-03 Capture | Le cadrage envoie désormais une trame de 150 octets vers une socket locale. Micro physique NOT RUN. |
| DICT-04 Onde | L'analyseur reste branché sur le MediaStream. Signal physique NOT RUN. |
| DICT-05 Transcription | Français fournisseur NOT RUN. |
| DICT-06 Finalisation | Couvert par les tests substitués. LIVE NOT RUN. |
| DICT-07 Brouillon | Le test d'enveloppe conserve brouillon initial. Insertion réelle NOT RUN. |
| DICT-08 Annulation | Comportement existant, testé hors fournisseur. Navigateur NOT RUN. |
| DICT-09 Erreurs | Codes honnêtes déjà testés. La nouvelle limite renvoie BUFFER_LIMIT. |
| DICT-10 Cohérence | NoraSharedComposer et le contrôle commun portent le micro. Parcours sas et Travail NOT RUN. |

MP06 et MP07 restent OPEN. F2 global n'est pas déclaré.

## 9. Enveloppe LIVE

Non exécutée. Le GO de ce cycle autorise le diagnostic et la correction. Il n'ouvre pas le fournisseur.

Contrôle réel, prouvé par test, seulement si le processus a SFIA_DICTATION_PROOF_ENVELOPE=bounded :
- une session concurrente par Pilote, limite déjà à 1 ;
- 60 secondes de durée ;
- 1440000 octets PCM, soit 30 secondes de PCM16 mono à 24 kHz ;
- l'octet suivant est refusé, code BUFFER_LIMIT ;
- pas de retry ajouté ;
- pas d'envoi Nora par la dictée.

Sans cette variable, les limites produit restent larges. Un essai LIVE démarré sans elle serait LIVE ENVELOPE NOT ENFORCEABLE.

Proposition à Morris, après GO explicite :
- candidat ade156458be561e5352ceb3deaf867cecb462a9f, arbre 3bf74e038936fb3af06379087d150debe1a1cf8b ;
- build Ra_0ByJV4ELkkjN92MStu, DEV isolé 127.0.0.1:3101, DSN non opérateur ;
- variable bounded présente avant le processus ;
- une session, une socket, aucun retry, 60 secondes, 30 secondes d'audio, 1440000 octets ;
- phrase : « Je souhaite préparer un projet de gestion des interventions, avec une base PostgreSQL, un suivi des demandes et un tableau de bord. » ;
- brouillon initial réellement saisi, vérifié avant et après ;
- aucun envoi Nora ;
- micro physique de Morris si possible ; à défaut PCM synthétique et MP07 reste NOT RUN ;
- coût historique cité 0,0085 USD pour 30 secondes, non revérifié, pas un plafond facturé ;
- STOP au premier échec, sans second essai ; arrêt du serveur et fermeture micro et socket.

## 10. Environnements

Avant : RECETTE node 17887 sur 127.0.0.1:3200. PostgreSQL Docker pid 12351 sur 5433, 5434 et 5436.
Après : mêmes processus. 3101 libre. 5437 jamais ouvert. Aucune donnée opérateur copiée. Aucun secret modifié. Clé OpenAI non utilisée.

## 11. Fake / Real

Applicable : oui.
Entrée : DETERMINISTIC PROVEN et BROWSER SUBSTITUTED historiques. LIVE du 28/11 : FAILED / TOOLING GAP.
Ce cycle : cadrage prouvé sur une socket locale. Transport fixture dans les tests. Microphone simulé non utilisé comme microphone physique. Aucune transcription fournisseur.
REAL BOUNDARY NOT PROVEN. END-TO-END REAL NOT PROVEN.

## 12. Limites

Identité Git du commit différente de m.cleland@live.fr.
La sonde de 150 octets a été faite sur le build emFzUN6y5UxsrZlM9jK8-, qui contenait encore la route temporaire. Le garde de masque est inchangé dans ade15645. Le build Ra_0ByJV4ELkkjN92MStu n'a pas rejoué la sonde.
L'enveloppe n'est active que par variable d'environnement.
Recherche WEB non traitée.
R5 IN PROGRESS. ML5 OPEN. LIVRAISON 1 NOT ACCEPTED. QUALIFICATION INTÉGRÉE NOT STARTED. R6 NOT STARTED. NO RELEASE. NOT ADOPTED. STABLE NOT AVAILABLE.

## 13. Review Handoff

handoff decision : required
justification : profil Critical, publish-in-cycle
mode : publish-in-cycle
push : oui, L3 borné, branche sfia/review-handoff uniquement
fichier : sfia-review-handoff/latest-chatgpt-review.md
remote avant : 7907a48aed6d28da8318cc2a219b19c078e28550
Le SHA distant après publication est vérifié dans le rapport Cursor. Ce pack est la source de cette publication.

## 14. Décision Morris

GO LIVE explicite requis avant toute ouverture de wss://api.openai.com.
Le processus d'essai doit porter SFIA_DICTATION_PROOF_ENVELOPE=bounded.
Aucun autre GO n'est demandé pour la recherche WEB.

## 15. Verdict

READY FOR BOUNDED LIVE PROOF

La cause de cadrage est établie et corrigée sur le chemin produit. La dictée française, le microphone et l'onde réelle ne sont pas prouvés. MP06 et MP07 restent ouverts.

## 16. Champs §9.1

1. Date : 2026-12-02 Europe/Paris.
2. Local Git Truth Check : section 1.
3. Fichiers lus : section 2.
4. Actions : section 4.
5. Créés : aucun conservé. Modifiés : les six fichiers de ade15645.
6. Diff stat : 6 files changed, 81 insertions, 1 deletion.
7. Validations : 38 tests unitaires, build Ra_0ByJV4ELkkjN92MStu, sonde locale 150 octets.
8. Garde-fous : pas de fournisseur, pas de RECETTE, pas de secret, pas de push projet.
9. Review pack réinitialisé : oui.
10. Review pack mono-cycle : oui.
11. Niveau : full.
12. Complet avant rapport : confirmé.
13. Cycle courant seul : confirmé.
14. Ouverture : best effort après publication.
15. Réserves : section 12.
16. Décisions Morris : oui, GO LIVE.
17. Couverture : créés N/A, modifiés oui, diff oui, synthesis only no.
18. Handoff : required, publish-in-cycle, L3 borné. SHA distant après coup dans le rapport Cursor.
19. Verdict handoff : attribué par le publisher.
20. Fake/Real : section 11. DETERMINISTIC PROVEN n'est pas présenté comme READY FOR REAL.

Instruction ChatGPT obligatoire :

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : sfia/review-handoff
fichier : sfia-review-handoff/latest-chatgpt-review.md

ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment :
- le cycle et le profil ;
- la branche projet fix/next-composer-dictation ;
- le HEAD initial 6042d4ff1ca8ac42f0f66f1486b0520f952fa548 et le HEAD final ade156458be561e5352ceb3deaf867cecb462a9f ;
- la base main 6042d4ff1ca8ac42f0f66f1486b0520f952fa548 ;
- les sources consultées ;
- les fichiers créés ou modifiés ;
- le contenu complet des fichiers créés ;
- les sections complètes modifiées ou le diff utile ;
- les validations réalisées ;
- l'absence de push projet ;
- les risques, réserves et écarts ;
- la décision Morris demandée : GO LIVE explicite, avec SFIA_DICTATION_PROOF_ENVELOPE=bounded ;
- le verdict READY FOR BOUNDED LIVE PROOF ;
- le commit et la vérification distante du handoff.

Après cette vérification, ChatGPT doit produire une synthèse globale du cycle à destination de Morris comprenant au minimum :
1. l'objectif et le périmètre du cycle ;
2. les actions et changements réellement réalisés ;
3. les principaux résultats et validations ;
4. les risques, réserves, écarts ou éléments non couverts ;
5. la distinction entre observations, recommandations et décisions déjà validées ;
6. le verdict ChatGPT ;
7. la prochaine décision ou action attendue de Morris.

La synthèse doit être compréhensible sans devoir relire l'intégralité du rapport Cursor ou du review pack, tout en restant fidèle au contenu du handoff Git.

Elle ne doit pas transformer une recommandation, une hypothèse ou un résultat technique en décision validée sans GO Morris.

Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :

REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING

Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :

REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED

Le rapport Cursor seul ne remplace pas le handoff Git. ChatGPT doit lire depuis Git :
branche sfia/review-handoff · fichier sfia-review-handoff/latest-chatgpt-review.md

END OF REVIEW PACK
