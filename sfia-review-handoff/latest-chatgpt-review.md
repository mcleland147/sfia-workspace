# Review pack FULL — diagnostic de profondeur WEB

Date : 2026-12-04, 18:50 Europe/Paris.
Mandat : GO — NEXT WEB INVESTIGATION — DEPTH, SUFFICIENCY AND RESTITUTION DIAGNOSIS.
Cycle : 09 QA / validation. Profil : Standard. Typologie : RUN — diagnostic.
Aucune modification produit. Aucun nouvel appel fournisseur.

## Git et runtime

Worktree : /Users/morris/Projects/sfia-wt-next-cognitive-attachment-20261204
Branche : fix/next-cognitive-work-attachment
HEAD : 5f41cc4f3cfc46c5fcb1612868b7bb2c2c999890
Parent : da306f99fa173dd35d02e16b2ddc9185ad66285b
origin/main : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
Arbre Next : a74fc513a171cc37f6cfbb05bf99559b83002348
Arbre web : 6a289c0a96bbd7ad41d85a7331d80674f0ebcdff
Arbre web/src : ec1e01a67defbf7434b9b14791025637b75147af
Snapshot distant inchangé : review/next-cognitive-attachment-recovery-20261204 = 5f41cc4f
Handoff d'entrée : 37cee7a6e930eff43097d642fdb323796285dfe7, blob ab25656550530bcaf0f19417d1524154b13fc8f3
Seul fichier non versionné avant ce pack : .tmp-sfia-review/

DEV : PID 76091, PPID 1, http://127.0.0.1:3100, build AjAwN8n7P3xXvCfIvSF1y, base sfia_next_dev:5433, schéma realization_continuity_operations. Non redémarré.
RECETTE : PID 42507, PPID 1, port 3200, build QUpBkuhIyHA8kcjAaPrky. Non touchée.
Lectures PostgreSQL en BEGIN READ ONLY.

## Sources lues

Contrats de cycle, CKC QA candidate, SEF et roadmap du candidat, décision d'efficience du 03/12, décision du 04/12 section 5, ENV-01, contrat d'efficience CT-05 à CT-09, conducteur, frontière WEB, citation, session de page, politique de tours, restitution d'interruption, libellés d'activité. Les chemins exacts sont ceux du HEAD 5f41cc4f.

## Identité des tours

Projet : Assistant de conduite, proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8, créé le 2026-11-20. Ce n'est ni Equipéo ni Intervenio.
Préparation : prep_012d7870-6d5f-40cb-8af9-dc536bfa2c2e
Conversation : conv_d95bf0f5-1244-4bbe-b166-55f5aa03c6bb

Un travail antérieur existait : cgw_d8263405, objectif USB-C, SUSPENDED depuis le 2026-12-02 19:26:57, révision 3. Il n'a pas été modifié par ces deux tours.

Tour 1

- Demande : msg_a8cb3b28, 2026-12-04 16:57:17.348Z, 1066 caractères, recherche approfondie sur la maintenance technique multisites.
- Commande : tcmd_2d48b630, statut serveur UNKNOWN, error_category INTERRUPTED, projection status UNKNOWN, finalized false.
- Message assistant : msg_3c8922c5, INTERRUPTED, 4110 caractères, phrase exacte de limite technique et d'absence d'acquis métier consolidé.
- Probe : gen_a2fd7f8e, succeeded, 829 entrée et 50 sortie, travail non imputé, aucun outil WEB.
- Conducteur : gen_bf12af4d, segment 0, uncertain, error_category max_turns.
- Travail créé : cgw_cab0fdd1 à 16:57:22. Le probe a ouvert un travail nouveau. Le travail USB-C est resté suspendu.

Tour 2

- Demande exacte : msg_fa611369, 2026-12-04 17:00:14.907Z : « ok je veux bien que tu me produise une note a partir des acquis que tu as pu récupérer ».
- Commande : tcmd_e154860f, COMPLETE, projection COMPLETE, finalized true.
- Message : msg_1295001e, COMPLETE, 16836 caractères.
- Probe : gen_b3d74ab2, succeeded, 771 entrée et 185 sortie, puis le même travail au segment 1.
- Conducteur : gen_c3cc4185, succeeded.
- Document : doc_eded9d1c, révision drev_f0cde211 numéro 1, statut AVAILABLE, 15711 caractères, titre « Gestion des interventions de maintenance technique multisites », créé 17:02:18.450Z, provenance SAME_TURN_SNAPSHOT liée à tcmd_e154860f.

Le correctif de rattachement est observé en conditions réelles sur ce projet : un travail suspendu sans rapport a été laissé intact, la recherche a ouvert un travail distinct, et la demande de note a repris ce travail.

## Chronologie et métriques

Les durées serveur sont mesurées. L'estimation « moins de cinq minutes » couvre les deux traitements. L'horloge du premier message au second message assistant est de 5 min 22 s, dont environ 63 s entre la fin du premier tour et l'envoi de la note. La somme des deux traitements serveur est d'environ 4 min 19 s.

Les jetons du travail (239 213 entrée, 8 287 sortie, 208 295 cache, 2 313 reasoning) égalent les deux probes et les deux conducteurs. Ils n'incluent pas les recherches Terra. Les lignes REQUEST sans jetons ne sont pas additionnées. Les coûts sont des estimations partielles, pas une facture. Les frais de recherche WEB ne sont pas dans le tarif des jetons.

| | Tour 1 | Tour 2 |
|---|---|---|
| Horloge serveur | 16:57:17 à 16:59:12, 115 s | 17:00:14 à 17:02:39, 144 s |
| Probe Luna | 4,8 s, 829/50, 0,000108 USD | 4,5 s, 771/185, 0,000170 USD |
| Conducteur Luna | 109,6 s, 130 935 entrée dont 109 480 cache, 1 346 sortie, 307 reasoning, 8 requêtes, 0,003913 USD | 118,8 s, six appels mesurés 106 678 entrée dont 98 815 cache, 6 706 sortie, 2 006 reasoning, 0,005127 USD |
| Modèle demandé | gpt-6-luna, effort medium | gpt-6-luna, effort medium |
| Modèle appliqué | UNVERIFIED | UNVERIFIED |
| Recherches Terra réussies | 3, 37 920 entrée, 2 831 sortie, 0,043649 USD | 2, 37 808 entrée, 1 829 sortie, 0,038527 USD |
| Recherches Terra en échec de connexion | 9, sans jetons | 2, sans jetons |
| Compteurs d'outils | SEARCH 12, OPEN 5, READ 2, REUSE 0 | SEARCH 4, OPEN 4, READ 2, REUSE 0 |
| Segments | 0, puis arrêt | 1, même travail |
| Résultat | UNKNOWN / INTERRUPTED, suffisance UNKNOWN, 0 conclusion | COMPLETE, suffisance SUFFICIENT, 1 conclusion, document révision 1 |
| Estimation jetons du tour | environ 0,0477 USD, PARTIAL | environ 0,0438 USD, PARTIAL |

Coût jetons cumulé des deux tours, probes, conducteurs et Terra réussies : environ 0,0915 USD. Couverture PARTIAL. Frais WEB inconnus.

Par rapport à N02 (environ 10 min, 34 requêtes, cinq segments, environ 923 000 jetons, restitution après relance) et à l'essai Equipéo du 03/12 (environ 12 min, 25 requêtes, environ 1,07 million de jetons, aucune restitution), les dimensions comparables sont la durée et l'aboutissement. Ici, deux traitements courts ont produit une note. Le scénario et le résultat ne sont pas les mêmes. Ce n'est pas une validation d'efficience.

## Profondeur réelle

Outils présents dans le code et exposés au conducteur : public_web_search, public_web_open_page, public_web_read_more, public_web_read_pdf_pages, public_web_search_in_page. Le probe n'en a aucun.

Tour 1, sources persistées au checkpoint de 16:59:12, suffisance UNKNOWN, 14 sources, 0 conclusion.

Consultations PARTIAL, toutes des ouvertures initiales, aucune note de lecture progressive :

- Page DOE du guide, plage 0-499. L'extrait conservé commence par le titre puis « Skip to main content », le bandeau .gov et « Here's how you know ». Pas de pratique de maintenance dans la fenêtre conservée.
- NASA NPR 8831.2E chapitre 5, plage 0-499. L'extrait dit explicitement que le document est obsolète et n'est plus utilisé, puis enchaîne la navigation des chapitres. L'avertissement est une information utile. Le corps du chapitre n'est pas dans l'extrait conservé.
- SMRP Best Practices, plage 0-499. L'extrait est un menu : Login, Membership, Certification. Pas de métrique.
- PDF US Army Corps of Engineers EC 34-1-1, URL découverte avec #page=14, extrait retourné commençant par [p1], plage 0-3999. L'extrait conservé est l'en-tête de circulaire du 10 septembre 2025 et le début de l'objet. La page 14 n'a pas été le point de départ.

Refus : le PDF DOE omguide_complete, URL avec #page=32, limite exacte PDF_TOO_LARGE_OR_EMPTY, WEB_LIVE_FETCH. Aucun octet n'est enregistré. On ne peut pas dire qu'il dépasse 8 Mo. La même limite couvre un corps vide et un dépassement du plafond.

Découvertes non ouvertes : plusieurs URL du même fichier omguide sur energy.gov/sites/prod, /sites/default et stage.energy.gov, avec paramètres de suivi. Même nom de fichier, hôtes différents : duplication technique probable, pas une identité de version établie. La page HTML du guide est un autre document. Le PDF SMRP du symposium 2025 est resté découvert.

Tour 2 ajoute des sources et passe la suffisance à SUFFICIENT. Aucune lecture progressive n'est davantage persistée.

- Ouvertures refusées : page State Department, échec de certificat ; page Texas A&M, HTTP 404.
- PDF Iowa, URL avec #page=17, extrait commençant par [p1], plage 0-3999. L'extrait conservé est l'introduction d'un appel d'offres de maintenance de tours de refroidissement, pas la clause de délai signalée par la recherche.
- Page DOE « Challenges and Solutions », plage 0-499, même bandeau de navigation que l'autre page DOE.
- NASA RCM guide PDF et page solaire DOE : découverts, non ouverts.

Le compteur TOOL_WEB_READ vaut 2 sur chaque tour, mais le journal persisté ne contient aucune lecture complémentaire réussie. Le compteur est incrémenté avant le résultat. Deux appels ont donc été tentés et n'ont pas laissé d'extrait. Leurs arguments ne sont pas conservés. Cause de l'échec : non observée. Hypothèse probable : URL de session non retrouvée. Ce n'est pas la preuve que Nora a lu au-delà du premier extrait.

## HTML

Confirmé dans public-web-search-frontier.ts et web-source-citation.ts. Avec session, le serveur prépare un extrait de 8 000 caractères puis la citation le coupe à 500. Le retour de public_web_open_page envoie cet extrait de citation. Sans session, le retour peut atteindre 6 000 caractères. Le téléchargement HTML est borné à 200 000 octets et 80 000 caractères de texte, valeurs par défaut. La session conserve ce texte. L'ouverture ne fait pas avancer le curseur et n'enregistre pas de plage consultée en session. Le curseur ne saute donc pas une plage non lue. En revanche, le journal enregistre la plage 0-499 à partir de la taille de l'extrait retourné au modèle. Cette plage décrit ce que Nora a reçu, pas le texte détenu par le serveur. L'hypothèse d'une fenêtre trop courte pour juger une page est confirmée par les extraits DOE et SMRP, qui sont du chrome. Elle est une cause probable, parmi d'autres, des recherches suivantes. Elle n'est pas la seule : le PDF DOE a été refusé, et la demande couvrait plusieurs axes.

## PDF

Plafond par défaut 8 000 000 octets. Non modifié. L'ouverture extrait les pages 1 à 5 et retourne au plus 4 000 caractères, en commençant par la page 1. Le fragment #page=N n'est pas lu. Confirmé deux fois : USACE #page=14 rendu depuis la page 1, Iowa #page=17 rendu depuis la page 1. Les octets restent en session pour une lecture ultérieure sans nouveau téléchargement, mais cette lecture n'a pas été persistée. La recherche interne ne voit que les pages déjà extraites. PDF_TOO_LARGE_OR_EMPTY ne distingue pas le vide du dépassement.

## Interruption

Cause confirmée : error_category max_turns sur gen_bf12af4d, 8 requêtes fournisseur Luna, 109,6 s. Le profil opérationnel analyse fixe maxProviderCalls à 8, et le nombre de tours du Runner reprend ce nombre hors campagne expérimentale. Le plafond de jetons du travail est de 2 000 000. Le tour en a utilisé environ 131 000 côté Luna. Le mur du profil est de 600 s. Le tour a duré 110 s. Ce n'est ni un épuisement de jetons ni le mur horaire.

Le checkpoint porte la cause TECHNICAL_SEGMENT_BOUNDARY. La restitution locale produit alors la phrase de limite technique. Comme il n'y a ni conclusion, ni question répondue, ni corps de réponse, elle ajoute la phrase d'absence d'acquis métier consolidé. Les lectures PARTIAL sont listées ensuite. La phrase est exacte sur les conclusions et trompeuse si on la lit comme « rien n'a été consulté ». Aucune génération supplémentaire n'a été lancée pour rédiger cette restitution.

Les neuf échecs de connexion Terra ont consommé des outils et du temps, puis trois recherches ont réussi. Ils n'expliquent pas à eux seuls l'arrêt : l'arrêt est le huitième tour du conducteur, après les ouvertures de 16:59:07.

## Continuité et note

Le second tour réutilise cgw_cab0fdd1, ses 14 sources et le checkpoint. Il ne réinjecte pas de conclusion, puisqu'il n'y en avait pas. Il lance quatre nouvelles recherches et quatre ouvertures. Il ne rouvre pas les quatre sources déjà partielles du premier tour. Il déclare SUFFICIENT et crée le document dans le même tour.

La note couvre les quatre axes demandés : qualification et priorité, délais, indicateurs, suivi et engagements. Elle qualifie elle-même ses appuis.

- Le repère DOE supérieur à 90 % de préventif est présenté comme historique, non comme cible universelle. L'extrait de page conservé ne contient pas ce tableau. La note dit que le guide complet n'a pas été vérifié. Appui direct dans l'extrait conservé : non établi. Qualification : hypothèse à confirmer, avec une réserve honnête dans le texte.
- La page DOE Challenges est citée comme ouverte sans contenu détaillé. Cohérent avec l'extrait de navigation.
- La gradation des priorités du Department of State est explicitement fondée sur un extrait de recherche, la page n'ayant pas pu être ouverte. La note le dit.
- Les délais du PDF Iowa sont signalés comme non vérifiés, seules les premières pages ayant été lues. L'introduction conservée confirme le sujet de l'appel d'offres, pas les clauses de délai.
- Texas A&M est cité comme 404 et ses chiffres ne sont pas repris.
- NASA NPR, USACE et SMRP, consultés au premier tour, ne sont pas présentés comme des exigences actuelles. L'avertissement d'obsolescence NASA n'est pas repris dans la note. Comportement favorable. La mise à l'écart n'est pas expliquée au Pilote.

La qualité rédactionnelle ne prouve pas une lecture profonde. La note est néanmoins utile et, sur les points vérifiables, elle ne transforme pas un échec d'ouverture en fait établi. Des sources PARTIAL n'empêchent pas ce résultat.

## Restitution

PARTIAL sur une source n'empêche pas une suffisance favorable quand le conducteur la déclare. Le code le préserve. Au premier tour, la suffisance est restée UNKNOWN parce que le modèle n'a pas pu qualifier avant la limite de tours. Ce n'est pas PARTIAL qui a interdit la suffisance.

La combinaison du second tour est cohérente : tour COMPLETE, document créé, événements de consultation en échec pour deux ouvertures. « Non abouti » est le libellé d'un événement refusé, pas le statut du tour. « Limité » correspond à un événement partiel ou incertain. Le message affiché INTERRUPTED et l'activité UNKNOWN viennent du statut de commande UNKNOWN avec la catégorie INTERRUPTED. Ce n'est pas une contradiction d'état. C'est une projection qui ne dit pas d'abord que des lectures existent alors que la conclusion manque.

## Synthèse

Défauts de code confirmés :

1. L'extrait cognitif HTML avec session est réduit à la citation de 500 caractères, alors que 8 000 caractères sont déjà préparés et que la session en détient davantage.
2. L'ouverture PDF ignore #page et commence aux pages 1 à 5.
3. PDF_TOO_LARGE_OR_EMPTY confond vide et dépassement.
4. Le premier tour affiche l'absence d'acquis consolidé avant d'avoir dit que des extraits existent.

Observé et favorable : rattachement réel, travail USB-C intact, note produite au second tour, refus et limites écrits dans la note, source NASA obsolète non érigée en exigence actuelle, pas de relance automatique.

Cause confirmée de l'arrêt : plafond de 8 tours du profil analyse, atteint avant une qualification. Les extraits peu informatifs rendent ce plafond plus coûteux, parce que les tours sont dépensés en nouvelles recherches.

Hypothèse probable : la fenêtre de 500 caractères de navigation pousse à chercher ailleurs plutôt qu'à approfondir. Non démontré comme cause unique.
Hypothèse non démontrée : taille réelle du PDF DOE ; arguments des deux lectures complémentaires non persistées.

## Lot proposé, non implémenté

Un seul résultat visé : une recherche proportionnée, un approfondissement des références utiles, un arrêt quand les connaissances suffisent, une restitution qui sépare couverture, suffisance et résultat.

Le lot tient en une correction de fenêtre de lecture, pas en quatre chantiers.

1. Séparer la citation, qui reste courte, de l'extrait donné au modèle. Réutiliser le texte déjà extrait. Ne pas figer 8 000 caractères sans mesurer le coût : cinq ouvertures plus longues restent petites devant les recherches Terra observées ici. Alternative plus simple : transmettre l'extrait de 8 000 déjà calculé et garder la citation à 500. Preuve de sortie : le corps retourné dépasse la citation, la citation reste à 500, le curseur de session part de 0, une lecture suivante ne saute pas le début.
2. Réduire le chrome HTML visible en tête, sans retirer un avertissement de validité comme celui de la NASA. Alternative : ne rien supprimer tant que l'extrait est assez long pour contenir le corps après le bandeau.
3. Si l'URL porte #page=N, extraire une fenêtre autour de N à partir des octets déjà téléchargés, et conserver une courte identité de couverture. Ne pas relever le plafond de 8 Mo dans ce lot. Distinguer vide et dépassement dans la limite. Preuve : une URL #page=14 ne commence pas seulement par la page 1.
4. Reformuler la restitution d'interruption : des extraits existent, aucune conclusion n'est consolidée, la limite est le nombre de tours, pas une absence de recherche. Ne pas présenter l'échec comme un succès. Au tour complet, le libellé d'activité doit pouvoir dire qu'un document est livré alors que certaines sources sont refusées.
5. Ne pas augmenter le nombre de tours ni les budgets. Le plafond de 8 a joué son rôle de borne. L'allonger masquerait des ouvertures peu informatives. Ne pas ajouter de quota de lectures ni un second moteur. Les outils d'approfondissement existent déjà. La décision de les appeler reste cognitive.

Classe : la séparation citation/extrait et la page PDF désignée sont nécessaires pour la trajectoire. Le nettoyage HTML et la phrase de restitution sont utiles maintenant. Le relèvement des plafonds est différé.

Blast radius : le retour de public_web_open_page, la citation, l'ouverture PDF, et le texte de restitution partielle. Pas de migration, pas de changement de plafond, pas de nouveau moteur.

Tests discriminants : extrait cognitif distinct de la citation ; fragment de page respecté ; limite PDF distincte pour vide et trop grand ; restitution d'interruption qui liste les extraits sans inventer de conclusion ; recherche nominale substituée toujours verte ; absence de double comptage.

## Réserves

Le texte intégral des 4 000 caractères PDF n'est pas conservé, seulement le début de la note d'activité. Les extraits de recherche qui ont nourri le chiffre de 90 % et les délais Iowa ne sont pas rejoués. Aucune URL n'a été rouverte. N02 n'est pas reçu. N03 reste ON HOLD. NO RELEASE. NOT ADOPTED.

## Gate

Arbitrage Morris sur ce lot, puis GO distinct pour l'implémentation. Pas d'implémentation dans ce cycle.
