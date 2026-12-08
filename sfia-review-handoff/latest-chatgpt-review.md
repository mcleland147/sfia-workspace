# Review Pack FULL — analyse de simplification de la comptabilisation E1

Date : 2026-12-08 11:08 CET
Cycle : 6 — Architecture technique. Critical. INC.
Nature : analyse statique. Aucune modification de code, de test ou de document projet.
Niveau des conclusions nouvelles : STATIC FEASIBILITY. Aucune proposition non implémentée n'est DETERMINISTIC PROVEN.

## 1. Git Truth

Dépôt mcleland147/sfia-workspace.
Branche feat/next-parallel-cognitive-delegation.
HEAD local = origine : 0b6dd1b959499376a0a6a9019e35e49b6fc74ced.
Parent : b2d756500bc77f55b42f2fade3fe5536e9834a2e.
Main non modifiée : 48314eb3f66ce4df7d1b7736196da12d78991cce.
Documentaire : cddd0b3364a4b654924ca1a966f82d185a57eed6.
Suivi v0.6 blob 97285f1a. Sections 3.9 et 3.10 lues. Non modifiées.
Dossier d'architecture v0.3 blob c01f56e5. Cible C non remise en cause.
Handoff précédent : e4e2351fe110b6bef280199bc0f7427056ad7c27, blob 0ef4074d.
État : seul .tmp-sfia-review/ est non versionné. Aucun diff, aucun index.
Aucun commit projet. Aucun push projet.

DEV et RECETTE non touchés dans ce cycle. Dernier DEV rapporté, non revérifié par une action : port 3100, PID 46273, SHA 0b6dd1b9, build QcI1YTSb41xRHJmxqtf_u. RECETTE rapportée : port 3200, PID 985, SHA 50c4bce3. Rollback 7d4e83af conservé, non utilisé.

## 2. Cause racine

Les corrections E1 ont convergé sur la reprise sans nouvelle mesure, puis ont divergé sur la règle de fusion.

02ceba9a a posé le garde et les holds mémoire.
eae6efd0 a fait écrire la frontière dans le compteur durable avant et après le contact.
b2d75650 a voulu additionner un delta distinct, mais en soustrayant tous les holds historiques. À la reprise, 1500 moins un hold de 200 redevenait une base de 1300, puis 1500 était relu comme un delta de 200. Résultat 1700.
0b6dd1b9 a supprimé cette soustraction. Le checkpoint prend désormais le maximum du compteur persisté et du cumul du conducteur.

Le maximum évite le 1500 vers 1700 lorsque les deux nombres se recouvrent. Il ne garantit pas la somme de deux parts disjointes. Il suppose que l'un des deux cumuls contient l'autre. Cette inclusion n'est pas un invariant du code.

La cause n'est pas une formule incomplète. La cause est que deux composants incorporent les mêmes émissions fournisseur, avec des ensembles qui se recouvrent sans être identiques :

- la frontière additionne chaque réponse HTTP dont le règlement durable est confirmé ;
- le conducteur additionne l'agrégat SDK de la réponse Nora, plus le probe non consommé.

Aucune des deux séries n'est définie comme un sur-ensemble de l'autre. Max, addition, ou soustraction des holds sont trois façons de deviner le recouvrement. C'est pour cela que les formules se succèdent.

## 3. Circuit actuel

Lecture au SHA 0b6dd1b9. Seul le circuit des ressources cognitives du travail.

1. Admission.
provider-emission-frontier.ts, admitCognitiveResourceEmission.
Lit le garde mémoire : compteurs, holds, incertitude, réserve.
N'écrit pas le compteur durable.

2. Réservation avant contact.
Même fichier, puis reserveDurableEmissionHold dans cognitive-work.ts.
Écrit un hold RESERVED dans resourcesJson, sans augmenter inputTokens.
Identité : attemptId.

3. Mesure fournisseur.
La réponse HTTP est lue dans la frontière. commitProviderEmission garde la mesure en mémoire, état COMMITTED.
Ce n'est pas encore le compteur du travail.

4. Settlement durable.
settleDurableEmissionHold, seulement si bindDurableEmissionContext a été appelé.
Succès : settleHoldResources ajoute measuredInput et measuredOutput une fois, phase SETTLED, incorporated true.
Échec du booléen : la frontière ne modifie pas le compteur. Elle pose partialUnreconciled sur le garde mémoire. Le hold reste RESERVED.
Exception après contact : markProviderEmissionUncertain, puis settlement UNCERTAIN. Le compteur n'est pas augmenté. L'incertitude durable est posée.

5. Agrégat SDK.
usageFromReply dans run-nora-cognitive-turn.ts lit l'usage du résultat Nora.
Ce n'est pas la somme des tentatives HTTP. L'observation FinOps le traite à part.

6. Probe.
generate est appelé avant le conducteur, sans durableEmission, vers la ligne 1316.
S'il n'est pas consommé, carryUnconsumedProbeResources produit addedInputTokens et addedOutputTokens.
S'il est consommé comme réponse du segment, il n'y a pas de second generate durable. Ses tokens ne sont alors que dans l'agrégat de cette réponse.

7. Accumulation.
Le conducteur part de work.resources, puis accumulateResources avec resourcesDelta.
Le delta nominal, lignes 2079 à 2087, est l'usage de la réponse plus le probe non consommé.
Il ne distingue pas une émission déjà réglée par la frontière.

8. Checkpoint.
mergeCheckpointResources, lignes 1198 et 1199 : maximum des deux totaux input et output.
Le compteur persisté a déjà reçu le settlement. Le cumul proposé contient l'agrégat SDK. Le maximum garde le plus grand des deux.

9. Restitution après effet.
cognitiveContinueFromFacts.
Si durableEmission est présent et la mesure est connue, la fonction retourne sans recordRestitutionResourceDelta.
Sinon, recordRestitutionResourceDelta ajoute les tokens au travail.
service.ts et intent-conduction.ts ne passent durableEmission que si un ownerToken existe déjà. Ils ne l'inventent pas.

10. Reprise.
openOrResumeCognitiveWork recharge resourcesJson.
Si la cause est COGNITIVE_USAGE_UNRECONCILED, elle est conservée et usageReconciliation devient au moins UNRECONCILED, sans changer les compteurs.
Le conducteur recharge ces compteurs, puis checkpoint.

11. Observation FinOps.
usage-accounting.ts écrit des lignes d'observation.
La ligne primaire porte l'agrégat SDK une fois.
Les lignes compagnons HTTP ont des tokens nuls et la marque HTTP_ATTEMPT_CORRELATION_ONLY.
Elles ne mettent pas à jour le compteur du travail.

Le client SDK nominal passe par createFrontierAwareFetch. Les appels HTTP de Nora et du probe traversent donc la frontière. Seul le contexte durable décide si la frontière écrit le travail.

## 4. Pourquoi deux incorporations coexistent

Elles ne sont pas toutes deux nécessaires pour la même émission.

La frontière est nécessaire pour toute émission dont le generate a reçu durableEmission. Elle a l'identité de tentative, la mesure HTTP, le hold et le résultat du règlement.

Le conducteur est nécessaire pour ce que la frontière n'a pas écrit dans le travail :

- le probe appelé sans durableEmission ;
- une restitution dont le lease est déjà libéré, donc sans contexte durable ;
- les métadonnées du segment : modèle, effort, limites, appels de segment.

L'agrégat SDK n'est pas une troisième consommation. C'est une vue roulée des mêmes appels HTTP, ou du probe. Le remettre dans le checkpoint réincorpore une vue dont la frontière a déjà traité les appels, ou dont le probe est déjà porté à part.

Les observations FinOps peuvent rester observationnelles. Elles ne doivent pas incorporer le compteur du travail.

## 5. Ce qui ne passe pas par chaque chemin

Ne passe pas par le settlement durable :

- le probe d'attachement, generate sans durableEmission ;
- une restitution sans ownerToken ;
- un appel dont le règlement retourne false ou part en UNCERTAIN : le hold reste, le compteur n'augmente pas.

Ne passe pas par le checkpoint comme incorporation propre :

- rien, aujourd'hui, parce que le delta contient aussi l'usage de la réponse durable.
C'est la redondance.

Le probe est un cas distinct. Il est antérieur au travail réclamé, sans hold durable. Son incorporation doit rester un ajout explicite, une seule fois, soit parce qu'il est consommé comme unique réponse, soit parce qu'il est porté par probeCarry s'il n'est pas consommé.

La restitution hors lease est un cas distinct. Personne d'autre n'a écrit le compteur. recordRestitutionResourceDelta reste le bon incorporateur. Il ne faut pas le supprimer.

L'agrégat SDK n'est pas exhaustif au regard des tentatives HTTP, ni l'inverse. Plusieurs réponses HTTP peuvent avoir été réglées alors que l'agrégat n'en reflète qu'une partie. Une réponse peut être incertaine côté frontière alors que l'agrégat porte un total. Le code FinOps le reconnaît déjà par MULTI_HTTP_ATTEMPT_AGGREGATE, sans additionner les mesures HTTP à l'agrégat.

Erreur SDK après une mesure HTTP : le catch de la frontière passe la tentative en UNCERTAIN et règle le hold en UNCERTAIN, sans ajouter les tokens. Le budget reste engagé par le hold.

Règlement durable false : mesure connue en mémoire, état COMMITTED, hold RESERVED, compteur inchangé, partialUnreconciled en mémoire seulement. Preuve existante au SHA 0b6dd1b9, avec un delta de conducteur vide. Sur le chemin nominal, le delta contient encore l'agrégat. Le maximum peut alors écrire cet agrégat dans le compteur alors que le règlement a été refusé. Ce n'est pas reproduit par le test à delta vide. C'est un comportement lu dans le code, pas une hypothèse.

## 6. Proposition principale

Référence unique des consommations acquises : resourcesJson du travail.

Incorporation des émissions rattachées au travail : la frontière, et seulement elle, lorsque le generate a été appelé avec durableEmission.

Le conducteur lit cette référence. Il ne réincorpore pas les émissions de cet appel.

Le checkpoint persiste l'état, la progression, les métadonnées, et ajoute seulement le reliquat qui n'a pas de settlement durable : probe non consommé, ou usage entier d'une réponse qui n'a pas été émise sous durableEmission.

La restitution sans contexte durable conserve recordRestitutionResourceDelta.

La restitution avec contexte durable conserve le court-circuit déjà écrit : pas de second ajout.

Ce n'est pas une nouvelle formule de recouvrement. Il n'y a plus deux cumuls à fusionner.

Règle de jeton, à ne pas confondre avec la présence d'un propriétaire :

- generate avec durableEmission : les tokens de cette réponse ne entrent pas dans resourcesDelta ;
- generate sans durableEmission, notamment le probe consommé comme seule réponse : les tokens de cette réponse entrent une fois ;
- probe non consommé : addedInputTokens et addedOutputTokens entrent une fois, même si le segment suivant est durable.

Le propriétaire peut exister sans qu'un appel donné ait été réglé. L'inverse aussi : un appel durable peut avoir échoué au règlement. Dans ce dernier cas, le hold déjà réservé reste l'engagement. L'agrégat SDK n'est pas promu au compteur.

## 7. Ce qui peut être supprimé

- le maximum des totaux input et output comme règle d'incorporation ;
- l'addition de usageFromReply dans le delta lorsque l'appel est durable ;
- toute future soustraction des holds historiques ;
- l'idée qu'un ownerToken, à lui seul, prouve une incorporation.

À conserver :

- holds, CAS, fencing, garde, collectionComplete, observeEmissions ;
- recordRestitutionResourceDelta pour l'absence de contexte durable ;
- le court-circuit de restitution quand la frontière a le contexte ;
- les lignes FinOps, y compris les compagnons à tokens nuls ;
- la conservation de UNRECONCILED à la reprise.

## 8. Modifications du prochain delivery

Aucune dans ce cycle.

Prochain périmètre, si Morris donne le GO d'implémentation :

- run-nora-cognitive-turn.ts, construction de resourcesDelta. Ne plus ajouter l'usage de la réponse quand cet appel a reçu durableEmission. Garder le probe non consommé. Garder l'usage quand la réponse est le probe consommé, donc sans appel durable.
- cognitive-conductor.ts. Transmettre ce reliquat au checkpoint, pas un second cumul qui contient les mêmes émissions.
- cognitive-work.ts, mergeCheckpointResources. Pour input et output, ajouter le reliquat explicite au compteur persisté. Ne plus prendre le maximum de deux cumuls. Les autres champs du checkpoint restent comme aujourd'hui.
- mission-continuity.ts. Conserver le court-circuit existant. Pas de nouvelle condition.
- provider-emission-frontier.ts. Pas de nouveau protocole. Le settlement actuel suffit.
- usage-accounting.ts. Aucune modification pour cette simplification.
- tests/integration/nora-restitution-resource-cas.pg.test.ts. Ajuster les oracles au reliquat explicite et ajouter les deux preuves nommées plus bas.
- notes factuelles du conducteur et delivery-history. Pas le suivi v0.6, pas le dossier d'architecture.

Les appelants qui envoient au checkpoint une copie du compteur déjà persisté, comme l'attente pilote, ne doivent pas être interprétés comme un delta. Le reliquat doit être un champ ou une valeur explicitement nulle par défaut. Sinon une copie du total serait ajoutée au total.

## 9. Cas A à I

Cas A. Base 1000. HTTP 200. Agrégat SDK 200. Même émission, appel durable.
La frontière écrit 1200. Le reliquat conducteur est 0. Résultat 1200.
Preuve actuelle : le settlement durable et le maximum se recouvrent dans le test de reprise à 1700, précisément parce que les deux côtés portent 200. Elle ne prouve pas l'absence du second ajout.
Preuve du prochain delivery : le delta du segment durable ne contient pas ces 200, et le compteur vaut 1200 par la seule frontière.

Cas B. Base 1000. Settlement durable 200. Probe distinct 300.
Le probe n'a pas de durableEmission. Le reliquat est 300. Résultat 1500.
Parcours réel : probe d'attachement non consommé, puis generate du segment avec durableEmission.
Preuve actuelle : les deux morceaux existent séparément. Pas de test intégré probe plus settlement.
Preuve requise : un segment avec probeCarry et un settlement durable, total 1500, une seule fois.

Cas C. Durable 1500, hold historique 200, reliquat 0.
Résultat 1500. Le hold n'est pas soustrait.
Preuve actuelle au SHA 0b6dd1b9 : le conducteur réel, checkpoint de segment et checkpoint terminal. Cette preuve reste valide si le reliquat est nul. Elle ne suffit pas à elle seule.

Cas D. Durable 1500, nouvelle mesure HTTP 200.
La frontière écrit 1700. Reliquat 0. Résultat 1700.
Preuve actuelle : 1700 est obtenu parce que le settlement et le delta portent tous deux 200, puis le maximum les confond. Le prochain delivery doit obtenir 1700 avec un delta qui ne contient pas ces 200.

Cas E. Mesure HTTP connue, settlement durable false.
La frontière conserve l'observation COMMITTED et le hold RESERVED. Le compteur n'augmente pas. Le reliquat conducteur doit rester 0 pour ces tokens. Pas de promotion de l'agrégat. Pas de libération du hold. Pas de réconciliation automatique.
Preuve actuelle : oui, avec un delta vide. Insuffisant pour le chemin nominal, qui met encore l'agrégat dans le delta. Le maximum pourrait alors incorporer la mesure refusée.
Preuve requise : échec de settlement sur un appel dont resourcesDelta contient aujourd'hui l'usage, et compteur inchangé après checkpoint.

Cas F. Probe.
Non consommé : reliquat explicite, une fois.
Consommé comme seule réponse : pas d'appel durable, le usage de cette réponse est le reliquat, une fois.
Connu, partiel ou inconnu : carryUnconsumedProbeResources pose déjà partial ou unknown. Ce drapeau reste. Il ne devient pas un second compteur.
Le probe ne doit pas être réattribué au settlement durable de l'appel suivant.

Cas G. Restitution.
Travail durable actif, ownerToken présent : la frontière incorpore. Le court-circuit actuel évite le second ajout. À conserver.
Lease libéré, pas d'ownerToken : recordRestitutionResourceDelta incorpore. Pas de travail artificiel, pas de jeton inventé.
Sans travail : pas d'écriture de compteur de travail. Le chemin actuel retourne si les ressources ne sont pas lisibles.

Cas H. Deux branches.
Chaque réponse HTTP a son attemptId et son hold. La frontière les règle séparément sur le même travail. Le conducteur n'additionne pas un agrégat global sur les deux. Le garde partagé, la limite de deux branches et collectionComplete restent. Aucune pièce E2 n'est requise pour cela.

Cas I. Interruption puis reprise.
Compteurs acquis restent. Holds non réglés restent. UNRECONCILED survit au claim. Pas de nouvel effet métier dans ce circuit. Les tests de reprise et de cause au SHA 0b6dd1b9 sont la base. Ils devront être rejoués après le changement de delta, pas considérés comme déjà prouvés pour la nouvelle règle.

## 10. Compatibilité

Données déjà persistées : aucune migration. Le prochain segment lit le compteur existant. Les holds déjà SETTLED ne sont pas rejoués.

Parcours mono-agent : inchangé. Sans contexte durable, le reliquat est l'usage de la réponse, comme l'incorporation actuelle par le delta.

Concurrence : le garde et les holds restent la protection. La simplification ne les desserre pas.

FinOps : aucune écriture de compteur en plus ou en moins. Les observations restent des observations.

Erreurs : un règlement non confirmé ne devient pas un succès de compteur par l'agrégat.

## 11. Complexité

Responsabilité retirée : l'incorporation de l'agrégat SDK pour un appel déjà confié à la frontière, et la fusion par maximum.

Responsabilité ajoutée : aucune. Le reliquat de probe et de réponse non durable existe déjà. Il cesse d'être mélangé au cumul.

Composants touchés au prochain delivery : trois fichiers de comportement, les tests du scénario, deux notes factuelles.

Écritures : le settlement durable reste une écriture par émission. Le checkpoint n'ajoute plus une seconde interprétation des mêmes tokens. Pas de lecture supplémentaire obligatoire.

Comparé à 0b6dd1b9 : moins de règle, pas plus de mécanisme.

Faisable sans nouvelle table, sans migration, sans verrou, sans worker, sans ledger. Oui.

## 12. Alternative écartée

Garder le maximum et exiger que l'agrégat SDK contienne toujours la somme HTTP. Le code ne produit pas cette inclusion. La prouver demanderait un nouveau rapprochement des deux ensembles, donc une synchronisation de plus. C'est le contraire de la simplification demandée.

## 13. Preuves du prochain delivery

Réutiliser nora-restitution-resource-cas.pg.test.ts et le conducteur réel.

1. Appel durable, mesure 200, agrégat SDK 200, base 1000. Compteur 1200. Le delta ne contient pas 200.
2. Probe non consommé 300 plus settlement durable 200, base 1000. Compteur 1500.
3. Reprise à 1500 sans émission. Compteur 1500. Checkpoint terminal inclus.
4. Reprise à 1500 plus une nouvelle émission durable 200, delta sans ces 200. Compteur 1700.
5. Settlement false après mesure connue, puis checkpoint nominal. Compteur inchangé, hold encore engagé, observation non transformée en inconnue.
6. Restitution sans ownerToken : un seul ajout par recordRestitutionResourceDelta. Restitution avec contexte durable : pas de second ajout.
7. Rejouer les tests déjà verts de garde, d'admission, de réserve et de cause UNRECONCILED. Ne pas les déclarer acquis sans les rejouer.

## 14. Réserves et limites

R1 et R4 restent des limites de preuve acceptables. Cette analyse ne les rouvre pas.
R2 est exercée au SHA 0b6dd1b9 pour un delta vide. Le chemin nominal reste à prouver après suppression de l'agrégat dans le delta. C'est la preuve 5 ci-dessus.
R3 reste préexistante à 7d4e83af. Pas de chantier FinOps.
F05 n'est pas rouvert.

Réserve de cette analyse : une réponse streamée peut ne pas porter de mesure HTTP exploitable, alors que l'agrégat SDK en porte une. La proposition ne copie pas cet agrégat dans le compteur. Le hold réservé reste l'engagement conservateur. Le prochain delivery doit montrer que ce hold est bien là, et ne doit pas inventer une récupération de la mesure.

Dette E2/E3 : un runner indépendant devra passer par la même frontière et le même durableEmission. Il ne devra pas rapporter son agrégat au conducteur pour incorporation. Ce n'est pas à construire maintenant.

## 15. Décision Morris

La proposition est réalisable dans l'architecture actuelle.

Poursuivre par un delivery borné aux fichiers du paragraphe 8 et aux sept preuves du paragraphe 13.

Ne pas reprendre une formule de fusion.
Ne pas autoriser E2 par cette analyse.
Ne pas traiter ce verdict comme une réception de E1.

## 16. Verdict

TECHNICAL ARCHITECTURE COMPLETE

STATIC FEASIBILITY — FAVORABLE

COMPLETE WITH RESERVES

MORRIS IMPLEMENTATION GO PENDING

La réserve est nommée : mesure HTTP absente et agrégat SDK présent, engagement laissé au hold, preuve nominale du settlement refusé encore à écrire. Elle ne demande pas de nouveau mécanisme.

Aucun des verdicts ci-dessus ne valide E1. Aucun GO E2.

## 17. Instruction ChatGPT

Avant de répondre à Morris, lire le handoff publié dans ce cycle :

Branche sfia/review-handoff
Fichier sfia-review-handoff/latest-chatgpt-review.md

Confronter la proposition au code 0b6dd1b959499376a0a6a9019e35e49b6fc74ced et au suivi v0.6 cddd0b3364a4b654924ca1a966f82d185a57eed6, sections 3.9 et 3.10.

Vérifier la cause racine, la suppression réelle des deux cumuls, les cas A à I, la faisabilité sans nouvelle persistance, le respect Pilote, Nora et Studio, et la complétude de ce document.

Recommander à Morris de poursuivre le delivery borné, d'arbitrer une alternative, ou de reporter C seulement si la simplification est jugée disproportionnée. Elle ne l'est pas au vu du code lu.
