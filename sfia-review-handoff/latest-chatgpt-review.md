# Review Pack FULL — convergence cognitive WEB

Date : 2 décembre 2026, 17:51 Europe/Paris.
Cycle 8 — Delivery / implémentation. Profil Critical. Typologie INC.
Capacité B1 / CA-02 / P0-03. Versioning NO RELEASE. 0.0.0-dev.
Branche projet : fix/next-public-web-search.
HEAD initial attendu du contrat : cc5c8986f1ef92179211de4d828b31799d18af00.
HEAD final : 6e4e2d785675726076befb92de2b481239943bd1.
Arbre final : f1900fb7fab212e3d0028e22383e2a0ca8b5fd80.
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548. Ancêtre confirmé.
Dictée : 3fe150b7a359cc23383809705e520a35b056f24b. Ancêtre confirmé. Non réécrite.
Parent handoff attendu : a0f91efdf45093c25a46e0a86af5e08186bdc4b4.
Handoff précédent de campagne : 61e73b216f21904e475ec906747e6af02781d48a.
Ce pack ne contient pas le SHA du handoff qu'il va créer.

## 1. Git Truth

Remote origin : https://github.com/mcleland147/sfia-workspace.git.
Branche distante alignée : origin/fix/next-public-web-search = 6e4e2d785675726076befb92de2b481239943bd1.
Statut : propre, hors `.tmp-sfia-review/` non suivi.
Aucun reset, rebase, clean destructif, force push, PR ou modification de main.
Autres worktrees non touchés. RECETTE non touchée.
Identité du commit de preuve : mcleland147 / m.cleland@live.fr, posée pour la commande seulement. git config inchangé.

Git Review Index de ce cycle :

- 09aca1c8d93177df00f5ee5ac70c4211c74f3d63 — fix(next): keep web readings available for the final answer. 9 fichiers, +267/−9.
- 6e4e2d785675726076befb92de2b481239943bd1 — docs(next): record the sourced public web answer. 3 fichiers, +13/−5.

Fichiers du correctif 09aca1c8 :

- projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
- projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
- projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
- projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
- projects/sfia-studio-next/web/tests/unit/ml5-public-web-frontier.test.ts
- projects/sfia-studio-next/web/tests/unit/ml5-residual-abcd.test.ts
- projects/sfia-studio-next/construction/delivery-history.md
- projects/sfia-studio-next/validation-qualite/qualification-integree/convergence-openai-studio/dossier-g-web-public-a3-20261127.md
- projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md

Le commit 6e4e2d78 ne modifie que les trois documents. Aucun source web ne diffère entre 09aca1c8 et 6e4e2d78. Le build servi est celui de 09aca1c8.

## 2. Sources consultées

Contrat du 02/12, GO Morris, et les propriétaires du conducteur déjà identifiés au cycle précédent. Chemins encore applicables : les quatre modules ci-dessus, provider-emission-frontier.ts, investigation-state.ts, tool-source-journal.ts, public-web-page-session.ts, usage-accounting.ts, cognitive-policy.ts, public-web-registry.ts. Aucune consolidation documentaire rouverte. Aucun nouveau registre.

## 3. Campagne 2 — les 12 tentatives HTTP

Campagne g-web-public-20261202-final-proof, processus 52801, build KuZ5wCxL-Vi9mxTYW-HA- de 4ad419ec. Compteurs finaux CONFIRMED : HTTP réservés et commis 12/12, hosted commis 2, hosted mesuré 2, statut MEASURED, ouvertures 3/4, entrée commise 174259, sortie réservée 120000, sortie commise 1542, suspendue, motif CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED.

Le journal serveur ne contient pas 12 enregistrements HTTP. Il contient les événements SFIA_OBS suivants, tous gpt-6.1-terra, opération op_1431e288-dfaf-4e13-b2a4-71614fb5cbd9. Ceci est CONFIRMED :

- 16:21:53.668 policy gen_4ae00cba, profil analyse, effort medium.
- 16:21:53.775 provider_attempt PARTIAL, non_stream, maxTurns 8.
- 16:22:11.131 policy gen_6f0962bd, profil investigation, effort medium.
- 16:22:11.145 provider_attempt PARTIAL.
- 16:23:25.760 provider_attempt UNKNOWN, erreur max_turns, provider_contacted YES, tool_calls_observed 12, empreinte 0ce8f06c33bd8ffc.
- 16:23:25.783 policy gen_0b63ba6d, profil investigation.
- 16:23:25.795 provider_attempt PARTIAL.
- 16:23:27.657 provider_attempt UNKNOWN, PROVIDER_ERROR ProviderEmissionRefusedError, provider_contacted UNCERTAIN, tool_calls_observed 0.
- 16:23:27.745 d3.turn.completed UNKNOWN.

Pour chaque tentative HTTP, la famille d'émission, les tokens réservés et mesurés, et l'identité de l'outil sont NON OBSERVED. Douze HTTP ne sont pas douze générations Nora. CONFIRMED : deux recherches hébergées mesurées et trois ouvertures directes. HYPOTHESIS, cohérente avec le code d'alors : le segment d'investigation à maxTurns 8 et le worker isolé, alors à maxTurns 6, ont rempli les appels Response. Cette hypothèse n'est pas une reconstitution ligne à ligne.

Activité observée, y compris le tour antérieur : PARTIAL sur https://nodejs.org/en/download/current/, https://nodejs.org/en/about/previous-releases et https://nodejs.org/en/blog/release/v26.14.0, plus des mentions DISCOVERED nodejs.org. L'URL v26.14.0 n'établissait pas que cette version était la LTS. La réponse finale, 177 caractères, statut UNKNOWN, ne contenait aucune URL : « Je n'ai pas pu terminer cette réponse et aucun acquis de lecture n'a été consolidé. »

Écart 137712 / 174259. CONFIRMED : 137712 est un instant intermédiaire (HTTP réservé 10, commis 9, entrée réservée 137712, entrée commise 120504). 174259 est le commit final. Le code relève la réservation au niveau commis à chaque commit. Un commit terminé ne laisse pas la réservation sous le mesuré. 174259 reste sous le plafond de 500000. Aucune fuite privée observée. Ce n'est pas un contournement d'enveloppe.

## 4. Causes

CONFIRMED. Le segment refusé avait un journal local vide. honestPartial a donc émis la phrase d'absence d'acquis, et ce texte a remplacé le segment précédent qui portait les lectures. technicalFailure ne suspend pas le conducteur, donc la restitution d'interruption n'était pas empruntée. Quand max_turns survenait avec des sources, le segment revenait COMPLETE, workDisposition CONTINUE, et le texte demandait de poursuivre l'investigation. semanticContinueWork ouvrait alors un autre segment d'investigation au lieu de restituer. La réserve de 24000 tokens du conducteur ne voit pas le compteur HTTP de campagne : l'investigation a consommé les 12 tentatives alors que la sortie mesurée était 1542. Les notes ne gardaient que public_web_open_page ou public_web_search, pas l'extrait.

Les constats A à E sont le mécanisme, pas une cause supposée :

- A CONFIRMED avant correction : la note ne portait pas l'extrait.
- B CONFIRMED : l'extrait revenait à l'outil du segment, puis disparaissait du journal utilisé par le segment suivant.
- C CONFIRMED : la restitution dépend de investigationSufficiency et workDisposition. SUFFICIENT avec CONTINUE continue encore un segment. COMPLETE, AWAIT_PILOT et SUSPEND s'arrêtent.
- D CONFIRMED sur la campagne 2 : les 12 HTTP ont été consommés avant la génération finale.
- E CONFIRMED : le journal du segment refusé ne contenait pas les lectures des segments précédents.

HYPOTHESIS résiduelle : la répartition exacte des 12 HTTP entre Nora et le worker. NON OBSERVED : le corps de chaque Response.

La campagne 1 reste distincte et n'est pas effacée : g-web-public-20261202-proof, CAMPAIGN_OUTPUT_TOKENS_EXHAUSTED, HTTP 6/12, hosted mesuré 1, ouvertures 2, entrée 70734, sortie mesurée 772, sortie réservée 60000. Le moteur de réservation n'a pas été modifié.

## 5. Conservation des acquis

Aucun nouveau modèle, aucune migration. InvestigationSourceRef.notes existe déjà. Le checkpoint JSON stocke déjà les sources. boundedWebNote réduit l'extrait à 360 caractères et le préfixe par excerpt:. Une URL déjà PARTIAL ou CONSULTED dans le journal du segment n'est pas rouverte : la réponse reprend la note, avec ALREADY_OBSERVED et NO_ADDITIONAL_OPEN. Un titre ou une URL seule n'est pas un fait. Le contenu WEB reste non fiable et ne confère aucune autorité D6/D7.

```
function boundedWebNote(prefix: string, excerpt: string | null | undefined): string {
  const clean = (excerpt || "").replace(/\s+/g, " ").trim().slice(0, 360);
  if (!clean) return prefix;
  return `${prefix} excerpt:${clean}`;
}
```

```
if (already) {
  return {
    status: "AVAILABLE",
    coverage: already.coverage,
    url: preview,
    excerpt: already.notes ?? "",
    limits: ["ALREADY_OBSERVED", "NO_ADDITIONAL_OPEN"],
    mode: webMode(),
  };
}
```

## 6. Convergence et restitution

Nora reste responsable de l'intention, du choix, de la suffisance, du travail restant et de la restitution. Le serveur garde les contrats, les droits et les limites. Pas de routeur lexical, pas de second moteur, pas de classifieur parallèle.

À la frontière max_turns, le travail restant devient « restituer les lectures déjà obtenues, avec leurs limites, sans nouvelle recherche ». La qualification pose investigationSufficiency SUFFICIENT et workDisposition CONTINUE, avec l'item restitute-observed-readings. SUFFICIENT plus CONTINUE n'ouvre qu'un segment de plus. Ce n'est pas une affirmation que le fait métier est établi.

Le conducteur, au début de chaque segment, lit campaignHttpSlotsRemaining. Si le nombre est fini, inférieur ou égal à 2, et que des lectures existent, il passe en RESTITUTION_PHASE. S'il est fini et égal à 0, il restitue les lectures journalisées, suspend avec CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED, et n'appelle pas le fournisseur. Infinity, hors campagne, ne change pas le parcours ordinaire.

Si le segment échoue techniquement et que son texte dit « aucun acquis de lecture » alors que l'état précédent a des lectures CONSULTED, VERIFIED ou PARTIAL, restitutionAfterEmptyInterrupt remplace ce texte par la restitution partielle. Un état précédent sans lecture laisse la phrase vide intacte. Le test d'intégration de l'absence réelle de lecture reste valable.

Une nouvelle recherche hébergée est refusée quand il reste moins de quatre tentatives HTTP : RESTITUTION_CAPACITY_RESERVED, NO_EGRESS, sans worker. Deux slots restent pour Nora. Le worker, sous campagne, a maxTurns 2. Hors campagne, il reste à 6. Aucun budget parallèle. Aucune émission après un STOP global. COMPLETE n'est pas déclaré par ce garde-fou lorsque le fait n'est pas établi : le garde-fou restitue les lectures et leurs limites.

```
if (Number.isFinite(httpSlots) && httpSlots === 0 && hasReadings) {
  replyText = composeInvestigationPartialRestitution({
    state: investigation,
    suspendReason: "CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED",
  });
  suspended = true;
  suspendReason = "CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED";
  break;
}
```

```
export function restitutionAfterEmptyInterrupt(input: {
  incoming: string;
  prior: InvestigationState;
  suspendReason?: string | null;
}): string | null {
  const hasReadings = input.prior.sources.some((s) =>
    s.coverage === "CONSULTED" ||
    s.coverage === "VERIFIED" ||
    s.coverage === "PARTIAL",
  );
  if (!hasReadings) return null;
  if (!/aucun acquis de lecture/i.test(input.incoming || "")) return null;
  return composeInvestigationPartialRestitution({
    state: input.prior,
    suspendReason: input.suspendReason ?? "RESTITUTION_AFTER_INTERRUPT",
  });
}
```

Blast radius. D3 : le tour reste le même conducteur et les mêmes statuts. D4 : le tour de preuve a qualification_kind NONE, d4_attempted false. Lectures Git : non exercées, aucun module Git modifié. Continuité : le même travail cognitif est repris, les sources sont fusionnées, pas un second référentiel. Contrats Cursor : non modifiés, Cursor reste SCRIPTED. D6/D7 : le contenu WEB ne devient pas une décision. Le catalogue exige toujours publicTopicRef. FinOps : le moteur de réservation n'est pas modifié. Les compteurs HTTP, tokens, hosted et ouvertures restent ceux de l'enveloppe. UX : l'activité de la réponse courante est distincte de l'historique. Les autres consommateurs hors campagne voient des slots infinis, donc les nouveaux refus ne s'appliquent pas.

## 7. Preuves déterministes

Exécutées avant 09aca1c8, sur le conducteur et les frontières réels, avec fournisseur substitué :

- ml5-residual-abcd.test.ts : restitutionAfterEmptyInterrupt conserve l'URL nodejs.org et l'extrait « current LTS ». Un état précédent vide renvoie null. 10 PASS.
- ml5-public-web-frontier.test.ts : la recherche scriptée range excerpt: dans la note DISCOVERED. Une seconde ouverture d'une URL PARTIAL renvoie ALREADY_OBSERVED et n'enregistre pas d'ouverture. Une recherche est refusée quand httpAttemptsReserved vaut 10 sur un maximum de 12, motif RESTITUTION_CAPACITY_RESERVED, sans sortie réseau. 25 PASS.
- Autorité 16 PASS, admission T1 14 PASS, frontière d'émission 29 PASS, enveloppe cognitive 6 PASS, compositeur 12 PASS, réducteur de dictée 3 PASS.

Les dix scénarios du contrat ne sont pas un seul test de bout en bout du SDK substitué. Les points de décision le sont : source suffisante et extrait, source déjà vue, réserve proche de la limite, interruption après lecture, reprise de l'acquis. Le passage LIVE nominal couvre ensuite la restitution réelle. Aucune réponse finale n'a été simulée pour prétendre la convergence.

## 8. Preuve LIVE

Morris a confirmé dans Cursor la campagne g-web-public-20261202-convergence avant toute émission. Plafonds non relevés : HTTP 12, hosted 3, max_tool_calls 1 par Response du worker, ouvertures 4, entrée 500000, sortie 120000, par requête 100000 / 10000, comptages 48, borne native obligatoire, isolation 0. Cursor SCRIPTED. GitHub scripted. Lane DEV. Surveillance inférieure à dix minutes. Première émission 16:47:36 UTC. Fin 16:48:43 UTC. Aucun retry.

Projet fictif proj_46b9a462-8b62-4f13-820b-2118791f07a0, Prototype situations fictives. Les messages 1 à 7 restent dans le fil et ne sont pas la preuve. Le travail cgw_9f791c6c-cd1a-401d-9a6d-f3d3507da957 existait déjà, révision 8, huit sources nodejs.org sans extrait et sans conclusion. Le nouveau message utilisateur est l'ordinal 8. La réponse est l'ordinal 9, msg_6e904101-6b80-4914-9ead-8005d9d814a8, statut COMPLETE.

Opération op_8ae0bdc5-a2f4-4687-8bff-e70d72fecee8. Segment analyse gen_24af3e39, puis investigation gen_56aee278, gpt-6.1-terra, effort medium, maxTurns 8. Tour COMPLETE, 9 appels d'outils. Pas de refus d'enveloppe.

Compteurs finaux, non suspendus :

- HTTP 10/12
- hosted commis 1, mesuré 1, MEASURED
- ouvertures 3/4
- entrée réservée et commise 142768
- sortie réservée 100000, mesurée 1722
- hosted restant 2, ouvertures restantes 1, HTTP restants 2

Réponse obtenue :

Au 2 décembre 2026, la version LTS la plus récente est Node.js 26.14.0, de la branche 26 Lithium. Elle doit recevoir des mises à jour jusqu'à fin avril 2029.

Sources cliquables dans Travail :

- https://nodejs.org/en/download/current/
- https://nodejs.org/en/blog/release/v26.13.0

Contrôle des pages publiques après la réponse, sans les prendre pour une autorité produit : la page de téléchargement affiche v26.14.0 LTS. L'annonce 26.13.0 contient « It will continue to receive updates through to the end of April 2029. » Le journal conserve un extrait de ces deux lectures. L'extrait journalisé de l'annonce est tronqué à 360 caractères avant la phrase de date. Le résultat d'outil rendu à Nora dans le même segment est plus long. La page citée contient la phrase. La version n'a pas été présupposée avant la lecture.

Le hors catalogue n'est pas lancé. Deux tentatives HTTP et 20000 tokens de sortie réservables ne couvrent pas un second parcours. Aucun acte HumanDecision n'a été écrit.

Après la preuve, le processus 64816 a été arrêté. Le fichier d'enveloppe a été supprimé. Morris a confirmé le maintien de la recherche publique en DEV normal, sans enveloppe. Le processus livré est décrit au paragraphe 10.

## 9. CONV-01 à CONV-12

CONV-01 : causes qualifiées, avec la limite que le détail HTTP unitaire de la campagne 2 est NON OBSERVED.
CONV-02 : les extraits survivent dans la note et ont servi la réponse LIVE.
CONV-03 : les deux URL citées et leur couverture PARTIAL correspondent aux lectures. Des URL jumelles avec slash final restent DISCOVERED et ne sont pas citées.
CONV-04 : une URL déjà PARTIAL dans le journal du segment n'est pas rouverte. La relecture LIVE de la page de téléchargement est la première ouverture de ce segment. L'état historique n'avait pas d'extrait.
CONV-05 : la réponse finale est arrivée sans segment d'investigation supplémentaire. Le journal LIVE ne publie pas la valeur investigationSufficiency. Le mécanisme SUFFICIENT est dans le code et le test de frontière.
CONV-06 : la réponse est produite avec 2 tentatives HTTP encore libres. Le refus en dessous de 4 est testé. Il n'a pas eu à se déclencher sur ce parcours, parce que le segment a restitué avant.
CONV-07 : aucun compteur ne dépasse l'enveloppe. Isolation 0. Le webSearchTool hébergé n'est pas attaché au run privé.
CONV-08 : le remplacement du message vide par les lectures antérieures est testé. Cette campagne n'a pas été interrompue.
CONV-09 : la version et la date sont celles des pages citées. Les faits non lus ne sont pas reconstruits depuis un titre.
CONV-10 : hors campagne, le worker reste à 6 tours et les slots HTTP ne sont pas finis. L'investigation profonde n'est pas retirée. Le hors catalogue n'a pas été rejoué.
CONV-11 : aucun module D4, Git, D6, D7 ou dictée modifié. Le tour LIVE a documentary_intent_signal false. Le bouton Dicter était affiché et désactivé. Pas de rejeu micro.
CONV-12 : la recherche publique a produit, sur le produit réel, une réponse complète, sourcée et cliquable.

## 10. WEB-01 à WEB-13

WEB-01 : la demande catalogue a mobilisé le WEB et la réponse utile est livrée.
WEB-02 : une recherche externe est mesurée, et la restitution est COMPLETE.
WEB-03 : le parse strict demeure. Le hors catalogue LIVE n'est toujours pas joué.
WEB-04 : les pages citées ont un extrait PARTIAL dans le journal.
WEB-05 : la réponse sourcée est au dossier, message ordinal 9.
WEB-06 : les deux liens de la réponse sont les pages lues. La date figure sur la page d'annonce.
WEB-07 : l'activité de cette réponse distingue les consultations. L'historique antérieur reste séparé.
WEB-08 : le worker reste isolé. Le projet est fictif. Isolation proven reste 0.
WEB-09 : aucune instruction de page n'a produit d'effet métier.
WEB-10 : les compteurs sont observés. hosted mesuré = 1. Pas ASSUMED_1.
WEB-11 : cette campagne n'est pas interrompue. Les deux STOP précédents restent documentés.
WEB-12 : la dictée n'est pas modifiée.
WEB-13 : le candidat est poussé. Le runtime livré a la recherche active, sans enveloppe de campagne.

## 11. Runtime livré

SHA Git 6e4e2d785675726076befb92de2b481239943bd1.
Code web servi : 09aca1c8, identique au HEAD pour web/src.
Build -9CS44HxV_V6pp2JNOvqz.
Processus node 67301 sur http://127.0.0.1:3100.
WEB enabled 1, LIVE 1, isolation 0, G_WEB absent, campagne absente.
PostgreSQL 127.0.0.1 port 5433, base sfia_next_dev, relation realization_continuity_operations présente, schéma 031.
Cursor SCRIPTED, GitHub SCRIPTED, lane DEV.
RECETTE inchangée : node 17887 sur http://127.0.0.1:3200.
Travail : http://127.0.0.1:3100/projects/proj_46b9a462-8b62-4f13-820b-2118791f07a0?surface=travail

## 12. Réserves et verdict

Les deux STOP restent. Le hors catalogue reste non exécuté. G-WEB-MIXED reste fermé. Le détail unitaire des 12 HTTP de la seconde campagne n'est pas reconstituable. La réserve de restitution n'a pas été le mécanisme qui a arrêté cette campagne : le segment a répondu avant. max_tool_calls n'est pas un plafond facturé. MP06 OPEN. MP07 OPEN.

R5 IN PROGRESS. ML5 OPEN. LIVRAISON 1 NOT ACCEPTED. QUALIFICATION INTÉGRÉE NOT STARTED. R6 NOT STARTED. NO RELEASE. NOT ADOPTED. STABLE NOT AVAILABLE.

Verdict : COGNITIVE CONVERGENCE CORRECTED. PUBLIC WEB FUNCTIONAL. DEV DELIVERED — REMOTE SOURCE VERIFIED. READY FOR USER ACCEPTANCE. Aucune réception globale ML5.

END OF REVIEW PACK
