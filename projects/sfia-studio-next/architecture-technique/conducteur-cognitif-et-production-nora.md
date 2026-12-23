# Note factuelle — 18/12/2026 — orchestration cognitive sans substitution

Un avis de réalisation passe par le conducteur commun (`runNoraCognitiveTurn`). Studio ne lance plus de plan de lectures fixe (`executeRealizationToolPlan` retiré) et ne pré-consulte plus le dossier avant Nora (`conductRealizationAnalysis` n'interprète qu'un journal déjà produit). L'identifiant d'opération `d8-nora-*` n'ouvre plus un mode cognitif distinct. L'admission distingue l'absence de fournisseur (`COGNITIVE_PROVIDER_UNAVAILABLE`), l'interruption (`COGNITIVE_TURN_INTERRUPTED`), la suspension reprenable (`COGNITIVE_WORK_SUSPENDED`), l'échec après contact, la réponse vide et la production incomplète. Aucun de ces cas n'écrit un avis de substitution ni n'efface un avis déjà attaché. Une réponse LIVE complète est ensuite jugée par `interpretRealizationReply` : une référence seulement déclarée n'est pas une consultation. `NORA_SUBSTITUTE` reste lisible sur les objets déjà enregistrés et n'est plus produit. Le journal de sources porte `executedOperation`, écrit par la fonction qui a exécuté l'outil (`noteGitToolSource`, lectures D8, lectures de réalisation). Une note, un titre ou une référence Git ne suffisent pas à nommer l'outil. La requalification compare l'empreinte du compte rendu stockée, pas l'empreinte masquée par un refus d'accès. Le détachement d'un dépôt du projet ne retire pas à lui seul un droit de lecture déjà porté par l'autorisation du Pilote. Une référence historique `d8:read_held_production:` reste affichée telle quelle. Cette note n'amende aucune décision Morris.

# Note factuelle — 14/12/2026 — réception N07

N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE sur b32517a5. Le bilan canonique reste enregistré dans la ligne D8 existante, sans verdict préalable ni nouvelle persistance. La restitution conversationnelle terminale annonce l'effet réel. Les futures productions utilisent une consigne éditoriale ciblée sur la structuration ; COG-01 LIVE HQA ACCEPTED sur le scénario Procura, pas de généralisation. Les preuves et limites, dont COG-LIVE-300K NOT RUN et compléments/rectification LIVE, figurent au [suivi N07 §13](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-travaux-bilan-realisation.md). Cette note as-built n'amende aucun contrat normatif.

# Note factuelle — 13/12/2026 — admission relue et reprise

L'écriture relit `canonicalBilanOperation` dans la transaction. L'objet passé par l'appelant ne remplace pas cette admission. Un rejeu UNKNOWN ou FAILED retrouve l'effet sans le présenter comme un tour COMPLETE. Si le texte est restreint, l'effet reste `already_recorded` et le contenu n'est pas renvoyé. Une rectification qui ne change que les références est enregistrée avec sa trace.

# Note factuelle — 13/12/2026 — régularisation du bilan

L'outil capture toujours les cinq textes. Studio les écrit seulement si le tour est encore possédé au moment de la transaction. La réponse indique le résultat réel : enregistré, non modifié, ou non enregistré. Elle ne recolle pas la synthèse comme preuve.

# Note factuelle — 13/12/2026 — bilan canonique

`submit_realization_bilan` enregistre cinq textes libres sur la tentative, dans la ligne D8 existante, sans créer de verdict. Un complément ne change pas la recommandation. Une rectification conserve le texte précédent. La relecture passe par `read_realization_bilan`. Une requalification Studio ne l'efface pas.

# Note factuelle — 13/12/2026 — régularisation de la consultation

Une extension n'est accordée que si une lecture de cette source s'est arrêtée sur un offset réel et que le solde est à zéro. Huit pages distinctes est un garde-fou anti-boucle, pas un nouveau plafond. Le texte est réduit pour laisser place aux métadonnées. Les spécialistes ne reçoivent ni ces lecteurs ni l'extension. La provenance passe par le journal de sources existant.

# Note factuelle — 13/12/2026 — consultation autonome

Le parcours ordinaire expose la liste et la lecture des réalisations, des décisions et de la trajectoire retenue ou proposée. L'enveloppe de 300 000 caractères reste le départ. `request_consultation_extension` ajoute au plus une page de 64 000 caractères pour une source et un offset non déjà étendus. La consommation est le plafond initial plus les extensions, moins le reste. La continuation après enregistrement d'un contrat ne reçoit pas cette extension. Le bilan canonique n'est pas produit ici.

# Note factuelle — 12/12/2026 — lecture après enregistrement

La continuation qui suit un enregistrement reçoit les lecteurs de contrat du projet. Elle ne reçoit pas l'outil qui enregistre une autre version. La préparation sait que Studio ajoute le rapport SDK et le Review Handoff : elle ne recopie pas leur texte et ne les interdit pas. Une conversation ordinaire peut lister les réalisations du projet et lire un résultat déjà disponible. Cette disponibilité n'est pas une conformité.

# Note factuelle — 12/12/2026 — dossier sans verdict préalable

Nora peut recevoir le rapport d'une réalisation qui n'a pas encore d'avis métier. Une révocation Git ne retire pas ce rapport. Elle retire les pièces Git et l'analyse qui peut les citer. Voir le suivi §33.

# Note factuelle — 12/12/2026 — confirmation unique

Après confirmation du Pilote sur la version exacte, les opérations prévues par le contrat ne demandent pas une seconde autorisation métier. Les exclusions et les conditions d'arrêt restent. La transmission, et non une réécriture du contrat, porte cette portée.

# Note factuelle — 12/12/2026 — préparation et révision de contrat

> **Cible validée par Morris — 12/12/2026, simplification de la réalisation gouvernée (candidat, non implémentée).** Voir le [contrat d'architecture V0.2](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md), §§10–15. Pour D7, Nora prépare dès V1 une mission opérationnellement suffisante à exécuter après confirmation : les formulations de préparation ne deviennent pas un second refus d'autorité après le Oui. Les révisions restent proportionnées, les titres et garanties non dupliqués, le corps et ses empreintes intègres. Studio matérialise la HumanDecision, contrôle l'intégrité, les droits et l'engagement, puis transmet explicitement le contexte autorisé sans réinterprétation cognitive. Nora conduit l'analyse métier des résultats ; les vérifications objectives et le dossier factuel de Studio restent disponibles indépendamment d'un verdict. Ne pas modifier le conducteur général ni réintroduire d'obligations v1. Le §9 décrit le cadre historique ; cette précision en fixe la cible sur le candidat, pas un as-built.

La première version doit déjà être suffisante pour la mission. Une révision part du contrat applicable et ne change que la demande et ses conséquences nécessaires, tout en renvoyant le contenu consolidé complet. `interventionTitle` nomme le sujet ; `title` nomme la réalisation. Les garanties Studio d'arrêt et de non-rollback ne sont pas répétées par Nora.

# Note factuelle — 12/12/2026 — restitution proportionnée

Les nouvelles préparations Nora n'emportent plus les trois obligations de restitution communes. Nora indique les résultats utiles à la mission. Une obligation déjà écrite qui ne correspond pas au texte figé reste refusée. Si la continuation cognitive n'intègre pas un contrat pourtant enregistré, le tour le dit avec la version connue. L'exclusivité cognitive de Nora est inchangée.

# Notes factuelles d'implémentation — as-built 08/12 (candidat technique 8d0b6357)

# Note factuelle — 08/12/2026 — usages après la fin des missions

La consolidation des usages attend la fermeture du registre. Un bail refusé suspend le travail sans checkpoint de l'ancien propriétaire. Une page D4 publiée ne dépasse pas le budget partagé. Une production n'est pas admise tant que la mission lancée n'est pas récupérée, ou tant que l'abandon n'est pas terminé.

# Note factuelle — 08/12/2026 — mission dans le parcours nominal

La conversation ordinaire propose lancer_mission_lecture, recuperer_mission_lecture et abandonner_mission_lecture. Le spécialiste synchrone reste hors de ce parcours. Le signal du tour arrête la mission. La fermeture du tour attend la fin locale et rejette un résultat tardif. Une production de contrat n'est pas enregistrée tant qu'une mission lancée n'est pas récupérée ou abandonnée. Un bail non renouvelé suspend le travail avant le segment suivant.

# Note factuelle — 08/12/2026 — mission de lecture raccordée

Le Runner spécialiste reçoit la mission déjà admise et les outils de lecture de cette mission, pas une liste vide. Nora récupère le résultat par son propre outil, avant la fin de son tour. Le registre est celui du tour : le fermer libère les missions et les écouteurs. Un ancien identifiant ne rouvre pas le tour. L'outil n'est pas branché dans le parcours nominal. Le compteur durable n'est pas modifié.

# Note factuelle — 08/12/2026 — mission de lecture indépendante

Nora peut lancer un Runner spécialiste et poursuivre son propre tour. Le lancement rend une identité. La récupération rejoint la même promesse. L'abandon et la clôture du tour empêchent d'utiliser un résultat tardif. Cet outil n'est pas branché dans le parcours nominal. Le spécialiste synchrone reste en place. Le compteur durable n'est pas modifié par ce cycle. La note suivante précise le raccordement des outils et la libération du registre.

# Note factuelle — 08/12/2026 — une incorporation par consommation

La frontière incorpore les tokens d'un appel lancé avec un contexte durable, et seulement si le règlement est confirmé. Le conducteur n'ajoute pas l'agrégat SDK de cet appel. Le checkpoint ajoute un reliquat explicite, nul par défaut : le probe non consommé, ou l'usage d'une réponse émise sans ce contexte. Le maximum de deux cumuls n'est plus la règle d'incorporation. Un règlement refusé laisse l'engagement et n'écrit pas l'agrégat dans le compteur.

# Note factuelle — 08/12/2026 — incorporation unique

Le checkpoint ne reconstitue plus une base en soustrayant les holds déjà incorporés. Le compteur persisté reste acquis. Le cumul du segment, qui inclut l'usage fournisseur et le probe, n'est retenu que s'il dépasse ce compteur. La présence d'un propriétaire ne suffit pas à omettre une mesure. Une restitution dont la frontière durable a déjà la mesure ne la réécrit pas. Si le marqueur d'usage n'a pas pu être écrit, la reprise conserve l'état non réconcilié.

# Note factuelle — 08/12/2026 — finalisation du socle concurrent

Le checkpoint additionne au compteur durable le delta du conducteur qui n'est pas déjà incorporé par un hold. Une tentative réglée ne rend pas certaines les autres tentatives encore incertaines. La restitution recharge les holds. Si le marqueur d'usage ne peut pas être écrit, le travail est suspendu et la restitution reste en attente, sans rejouer l'effet. Une perte d'autorité connue avant le contact empêche la génération.

# Note factuelle — 08/12/2026 — correction du socle concurrent

La réservation durable est confirmée avant le contact lorsque le tour appartient à un travail cognitif. Une mesure connue est incorporée aux compteurs dans le même règlement. Le checkpoint reprend les holds déjà écrits au lieu de les remplacer par un snapshot antérieur. Une collecte d'observations est incomplète tant qu'une branche enfant n'est pas sortie. La première note de ce jour décrivait les primitives ; elle ne décrivait pas encore ce raccordement.

# Note factuelle — 08/12/2026 — socle concurrent

Le garde d'émission admet deux branches cognitives simultanées. Leurs réservations s'additionnent sous le plafond de 2 M et la réserve de 12 000 tokens. Seule la restitution racine peut dépenser cette réserve. Une émission incertaine n'est pas rendue au disponible. Une trace durable, dans les ressources du travail existant, garde une réservation non réglée après interruption. Ce n'est pas encore le lancement d'un spécialiste.

# Note factuelle — 08/12/2026 — capacité de consultation

Les profils opérationnels simple, analyse et investigation partagent 100 appels Git, 50 lectures internes et 300 000 caractères pour une génération. Nora peut s'arrêter avant. Le profil de stress et les protections de tours, de contexte et de ressources ne changent pas. La lecture d'une révision interne est de 64 000 caractères par appel, avec pagination au-delà. Une mesure d'usage incomplète reste partielle et ne réconcilie pas une incertitude antérieure.

# Note de cible historique — 08/12 — validée Morris avant as-built (branche documentaire 9f4fb6b7)

# Note de cible — 08/12/2026 — délégation cognitive parallèle (validée, non implémentée)

Morris valide la solution C bornée : Nora + un seul spécialiste actif simultanément, missions successives possibles, Runners natifs Agents SDK indépendants dans le même tour, registre volatile, lecture seule et droits existants, consolidation par Nora seule, protection et persistance principale communes. Perte du résultat intermédiaire non consolidé au crash acceptée si acquis durables et consommations certaines/incertaines protégés. Pas de nouvelle DB, worker, orchestration générale, UI, mémoire, refonte D7/FinOps ni reprise autonome enfant. Approche A de confirmation inchangée ; pas de nouveau gate humain. STOP si complexité structurante non couverte.

La frontière de concurrence, la propriété du travail, les usages, la clôture et la production typée sont les zones à adapter. Conducteur et services métier gardent leurs responsabilités. Acquis à 7d4e83af : 100 appels Git, 50 internes, 300 000 caractères partagés sur chaque profil opérationnel, D4 défaut/max 64 000 caractères avec pagination ; 32 tours SDK, contexte récent 12 000 tokens, seuils 1M/2M/120, réserve 12 000 et TEST_BOUNDARY distinct inchangés. Usage d'un seul côté PARTIAL et incertitude antérieure conservée sur le chemin restitution ; rejeu DUPLICATE testé. Git textuel reste 8 000 caractères sans offset à ce SHA. E1 : qualifier et traiter réconciliation nominale, marqueur non écrit après conflits CAS et test réserve finalizationOnly à 1,99 M sans affaiblir les garanties ; E3 : persistance, fencing/heartbeat et continuité. E4 : rejouer ml4c-history-tools.pg.test.ts, ml5-c15-cognitive-work.pg.test.ts, ml5-c22-restitution-cas.pg.test.ts (NOT RUN) et régressions pertinentes. Reproduire les réserves sur baseline avant modification ; distinguer préexistant/régression. Autres réserves N05 et RECETTE ouvertes selon registre ; aucune clôture implicite. [Décision Morris](../governance/decisions/2026-12-08-delegation-cognitive-parallele.md) · [Dossier architecture](../construction/chantiers-actifs/delegation-cognitive-parallele/dossier-architecture.md) · [Suivi macro-lot](../construction/chantiers-actifs/delegation-cognitive-parallele/suivi-macro-lot.md). Les descriptions as-built historiques ne sont pas réécrites comme si C existait.


# As-built — 06/12/2026 — le contrat n'est plus certifié par le cycle cognitif

La préparation enregistre un contrat. Elle ne force plus le travail en attente du Pilote. L'exécution relit la version et l'empreinte, pas la suffisance, le budget ni la révision cognitive. Les sources consultées pendant l'investigation ne sont pas devenues une nouvelle liste de dépendances. Le contrôle documentaire historique reste dans le code et n'est plus une condition d'exécution.

# Arbitrage cible — 05/12/2026 — exclusivité cognitive de Nora et neutralité linguistique de Studio

**VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat technique](nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

**Suivi as-built — 06/12/2026, Journal.** Pour chaque décision, Nora qualifie un titre, un résumé et, lorsqu'ils sont établis, la motivation du Pilote ou sa propre lecture. Ce n'est pas une seconde autorisation. L'objectif d'un cycle décrit le travail à produire.

**Suivi as-built — 06/12/2026, option B.** Nora n'a pas à répéter un acte ordinaire dans un second objet. Studio exécute l'intention qualifiée lorsque le contrat de la capacité et les préconditions le permettent. Une demande conditionnelle, une préparation et un refus ne sont pas convertis en engagement inverse.

**Suivi as-built — 06/12/2026.** Le correctif après `76f6095b` retire la confrontation lexicale, les signaux vides et les fragments du contrat courant. Le contexte initial donne à Nora les trajectoires proposées et retenue, leurs identifiants, versions, étapes dans l'ordre et objectifs. Une liste bornée ou un texte tronqué est annoncé. Nora qualifie elle-même confirmation, contradiction, complément, révision, autorisation et conditions. Studio n'ajoute pas de seconde confirmation lorsque cette qualification est claire et que les règles permettent l'exécution conversationnelle.

Nora est seule responsable de comprendre et qualifier le langage naturel, y compris posture, choix, motivations, conditions et référents. Studio consomme la qualification structurée liée au tour authentifié, contrôle droits, contrats, objets, états, versions, restrictions, dépendances, ownership et exécute les effets propriétaires. Aucun fragment ou extrait obligatoire, contrôle lexical, requalification, veto linguistique ni fallback ; supprimer effectivement les mécanismes et stubs concernés, non les désactiver. La traçabilité serveur ne constitue pas une interprétation. Les décisions restent humaines. Préserver gestes explicites sensibles, mandats et gates D7/D9 ; pas d'affaiblissement ni d'autorisation inventée. Exposer le contexte D5 durable à Nora. Ne pas ajouter de moteur ni boucle cognitive systématique. La qualification de motivation D4 reste distincte de l'autorité D6. Les notes ci-dessous décrivent des états historiques as-built ; les exigences d'ancrage textuel sont supersédées pour la cible, pas déclarées déjà supprimées du code.

# Note factuelle — 05/12/2026 — attribution de la motivation

`decisionPresentation.supportFragments` cite des extraits du message persisté. Studio ne marque `pilot_confirmation` que si chaque extrait y figure et qu'un message USER existe. Sinon la motivation proposée est conservée comme analyse de Nora. Une présentation inutilisable est retirée avant la validation et ne rejette pas la qualification. Une relation `EQUIVALENT` combinée à une révision est refusée. Le texte restitué d'une décision est celui enregistré par le propriétaire. Aucun second appel fournisseur n'est ajouté.

# Note factuelle — 05/12/2026 — production éditoriale du même tour

`decisionPresentation` est une lecture de Nora, pas un champ d'autorité. Elle est demandée pour chaque décision typée et reste facultative. Studio l'écrit après la décision lorsqu'elle est exploitable. S'il n'y en a pas, la décision reste et le tour dit que la présentation n'a pas pu être établie. Une proposition de trajectoire porte `trajectoryOrientation`, distincte du résumé de la demande. Aucun second appel fournisseur n'est ajouté.

`decisionPresentation` est une lecture de Nora, pas un champ d'autorité. Studio l'écrit dans une révision d'explication après la décision. L'absence de motivation reste dite, elle n'est pas inventée. Aucun second appel fournisseur n'est ajouté.

# Note factuelle — 05/12/2026 — la rétention suit le référent vérifié

Pour `RETAIN_TRAJECTORY`, l'identité vérifiée est portée par la commande interne. La mutation relit la trajectoire et refuse si elle n'est plus proposée. L'orientation et le forecast retenus sont ceux de cette source. Le client HTTP ne fournit pas cette cible.

# Note factuelle — 05/12/2026 — geste explicite et référent résolu

Nora peut qualifier une levée ou une approbation. Studio refuse l'exécution conversationnelle lorsqu'elle neutralise une protection active. Il résout le référent sur l'état durable avant d'admettre une approbation qui en dépend. Le schéma fournisseur n'ajoute pas de champ d'autorité.

# Note factuelle — 05/12/2026 — admission ancrée

Nora propose `humanAct` (posture et fragments). Studio vérifie les fragments sur le message chargé en base avant l'effet. Le motif documentaire forgé est retiré du JSON fournisseur avant la validation de récupération SDK. Le motif légitime d'un détachement réel est réécrit par Studio.

# Note factuelle — 05/12/2026 — motif d'isolation opposable

`documentProposalIsolation` appartient à `NoraTurnQualificationSchema` et est omis de `NoraTurnQualificationLiveOutputSchema` et de `NoraTurnQualificationAgentSchema`. `validateNoraTurnQualification` est le point qui pose le motif après détachement et qui le relit. Un motif fourni à côté d'une proposition valide est ignoré. Un motif forgé différent du défaut réel est remplacé par le motif Studio. Le tour refusé ne réécrit pas la production cognitive antérieure. L'activité documentaire du refus est `LIMITED`.

# Note factuelle — 05/12/2026 — production documentaire invalide isolée

Une `documentProposal` qui ne satisfait pas son schéma n'invalide plus le reste d'une qualification admissible. Studio ne fabrique pas le titre, le Markdown ni le `mergeMode`. Le motif `DOCUMENT_PROPOSAL_INVALID` reste sur la qualification exécutée. Les intentions documentaires qui en dépendent sont refusées ; les effets indépendants suivent leur propriétaire. Une proposition nulle ou absente reste une absence, pas une production refusée. Si `documentSource` et `documentProposal` sont tous deux présents, l'enveloppe reste rejetée. Le conducteur ne reprend ni la fence ni le corps consolidé pour reconstituer la production refusée. Aucun second appel fournisseur.

# Note factuelle — 05/12/2026 — réception RECETTE et qualification fonctionnelle N03

Sur le candidat `2fcf4c71`, les captures Procura montrent trois décisions humaines distinctes issues d'un nouvel arbitrage naturel, sans cycle actif ; deux sources internes consultées, trois confirmations d'enregistrement et trois lignes de projection Journal DONE, tour COMPLETE. La révision documentaire est proposée puis conservée explicitement par le Pilote (V2 courante, V1 historique). La réponse confirme un effet déjà enregistré sans le relancer ; ce constat ne prouve pas l'idempotence par rejeu. Le contenu reprend les trois règles sans trancher les seuils. Les intentions persistées, la provenance exacte et l'utilisation de D6 comme source d'autorité restent à vérifier ; ne pas déduire une lecture D6 d'une bonne réponse dans le même fil. Aucune modification du contrat normatif ; réserve de couverture transverse mixte D7 maintenue. Références : [livraison RECETTE](https://github.com/mcleland147/sfia-workspace/blob/c4ec89b18aabe3c22508b484ea1148c3097e894a/sfia-review-handoff/latest-chatgpt-review.md), [code candidat](https://github.com/mcleland147/sfia-workspace/tree/2fcf4c718df1e5f0e11cd102514be7ef02202da7/projects/sfia-studio-next), [diagnostic](https://github.com/mcleland147/sfia-workspace/blob/447a9236a0745bf676e66bc960243a362c773eed/sfia-review-handoff/latest-chatgpt-review.md). Preuves de réception : captures Morris Procura du 05/12/2026 (vers 15:22 et 15:32 CET) et proposition de révision revue dans la conversation ChatGPT ; ce ne sont pas des lectures DB.

# Note factuelle — 05/12/2026 — clôture N03

Le tour de révision `tcmd_c1b0b024` ne contient aucun identifiant des trois décisions. La V2 conservée cite les règles en prose. La continuité documentaire est celle du candidat scellé, pas une consultation enregistrée du registre D6.

# Note factuelle — 05/12/2026 — réception Equipéo

Le tour d'arbitrage a produit une seule intention `d6.human_decision` / `RECORD_DECISION`, appliquée, plus trois intentions de connaissance. Le tour suivant n'a produit qu'une intention d'explication, sans effet. La continuité observée s'appuie sur le fil repris et l'acquis présélectionné. Elle ne démontre pas que le registre D6 a été relu comme source distincte.

# Note factuelle — 05/12/2026 — dépendances transverses

Après le refus isolé d'une intention D5/D6 sans opération, toute intention qui en dépend, directement ou à travers une autre intention bloquée, est elle aussi non exécutable. Cela vaut pour un document, une publication, un contrat technique et une connaissance. Les arêtes `dependsOn` ne sont pas retirées. Le conducteur intégré n'est pas le seul filtre : les sélecteurs documentaires et D7 consultent la même liste avant mutation. Un effet sans lien avec le refus suit son admission propre. Un graphe cyclique ou une dépendance inconnue reste un rejet de l'enveloppe.

# Note factuelle — 05/12/2026 — arbitrage et admission ciblée

Un arbitrage structurant du Pilote se qualifie en `d6.human_decision`, `REQUEST_EFFECT`, `pilotageOperation=RECORD_DECISION`, avec un `statement` propre à chaque choix. Plusieurs choix distincts produisent plusieurs intentions. Le conducteur ne déduit pas l'opération du nom de l'intention. Une intention D5 ou D6 sans opération est refusée seule : son identité et le motif `PILOTAGE_OPERATION_REQUIRED` restent, les effets qui en dépendent ne partent pas, les effets indépendants suivent leurs contrôles. Une enveloppe incohérente, identifiants dupliqués, dépendance inconnue ou cycle, reste rejetée en entier. Les sources seulement héritées du travail ne sont pas annoncées comme lectures du tour. Nora ne crée pas la décision. Le propriétaire D6 l'enregistre si l'énoncé est suffisant. Aucun nouveau conducteur.

# Note factuelle — réception RECETTE — 05/12/2026

Morris reçoit `bcb9365d`. La cause du refus Equipéo de 11:04 CET est un `project_id` nul, désormais remplaçable si la préparation est liée. Le motif FACT n'est annoncé que si l'hypothèse est écrite. Une note épistémique peut encore mentionner FACT lors d'un échec : réserve conservée. Pas de nouveau conducteur.

# Note factuelle de réception — 05/12/2026

**DEV ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY**, réception bornée prononcée par Morris le 05/12/2026 sur `8381029883d8db4973434b32eb27ca1a71ff5426`, build DEV `lES-9GAY23NbNuye9uBQm`. [Handoff livraison DEV](https://github.com/mcleland147/sfia-workspace/blob/be59c0a80fdc2c3427b21f39a75a1a70bb544d0c/sfia-review-handoff/latest-chatgpt-review.md).

Equipéo : proposition et admission LIVE d'une relation OPEN puis résolution sur confirmation rapportée du Pilote ; continuité cognitive et consolidation des sujets liés sur demande observées. Les effets propriétaires restent distincts de l'agrégat de conduite ; la dernière production mixte affiche LIMITÉ (4 DONE, 1 FAILED), le refus reste visible. Cause du refus et historique DB à confirmer. Ce constat ne modifie ni le contrat d'autorité ni le conducteur ; aucune propagation automatique des synthèses. La preuve de résolution documentaire par ID de document reste limitée : vérifier version constitutive et provenance avant RECETTE. Voir dossier de qualification et Roadmap pour gates et réserves.

# Complément 05/12/2026 — effets distingués

Le conducteur conserve le résultat agrégé de l'intention pour l'ordre des vagues. La restitution liste séparément la synthèse écrite et la relation refusée. Le motif de rattachement distingue un autre projet, un rattachement non établi et des sujets différents.

# Complément 05/12/2026 — qualification, lecture et conduction

Le statut hypothesized, recommended, established ou limited ne décide pas à lui seul d'une contradiction. Deux hypothèses incompatibles sur la même portée peuvent être proposées ouvertes. Nora émet `parameters.materialContradiction` lorsqu'elle conserve cette incompatibilité. L'absence du champ ne crée rien. `read_subject_knowledge` restitue les relations admises du sujet, avec identifiants, motifs, état, actualité et provenance, par pages de huit. Cette lecture n'écrit pas. Une résolution FACTUAL cite un message du Pilote ou une révision documentaire accessible qui n'est pas une contribution de Nora. Le conducteur, avec un transport substitué, crée l'acquis puis admet la relation dans une vague suivante du même tour et de la même génération. L'effet de relation reste distinct de l'effet d'acquis. Le comportement LIVE de Nora reste un gate séparé.

# Complément 05/12/2026 — cycle de vie d'une contradiction

Nora qualifie la résolution (`FACTUAL`, `NOT_RESOLUTIVE` ou `AUTHORITY`) et cite les sources constitutives. Studio vérifie qu'elles appartiennent au projet. Il ne prend pas le message du tour comme preuve. Le conducteur conserve l'identité des acquis confirmés d'une vague à l'autre. Une relation déjà écrite se retrouve par l'identifiant de génération.

# Complément 05/12/2026 — jugement sémantique et mémoire D4

Nora propose la compréhension, y compris une contradiction matérielle entre deux acquis identifiés. Studio admet, conserve et restitue. Il ne décide plus qu'une négation et des mots communs suffisent, ni qu'un écart de nombre remplace un acquis. D6 et D7 ne changent pas. Aucun second conducteur, aucun appel de modèle à l'affichage du Journal.

# SFIA Studio Next — ML5 : conception intégrée du conducteur cognitif et de la production Nora

## As-built reçu — conducteur, rattachement et consultation WEB (05/12/2026)

Candidat code `a981d4bf6e309ba46ddde9bfd8d9847baa31c736` (base `main@28b4c93c`), DEV `NNu9ZYGtysgWqqdjQd2XP` et RECETTE `IDaNdVguUqQuRuQIiLmOF`, schéma 031. DEV reçu avec réserves après l'essai « Prototype situations fictives ». RECETTE mise à disposition le 04/12/2026 à 23:55 selon Cursor ; Morris prononce la réception du correctif avec les réserves existantes **sans nouvel essai authentifié ou LIVE en RECETTE**, sur la réception DEV et les preuves de livraison. [Handoff livraison](https://github.com/mcleland147/sfia-workspace/blob/6ce864762bbdcc195f8d4723f582d1b1b2657bf6/sfia-review-handoff/latest-chatgpt-review.md). Aucun nouveau test fournisseur lors du déploiement ; AUTHENTICATED SMOKE NOT RUN.

La conduite native intégrée via PR #695 reste l'architecture de référence. Le probe exclusif qualifie `relation` et non la demande métier, accepte un identifiant nul comme absence, sans outils ; le conducteur conserve `cognitiveWorkRelation` et les capacités admises. Récupération éligible distincte de `finalized` avec tour UNKNOWN préservé ; choix explicite sans nouveau probe, scope/idempotence/autorité conservés ; mutualisation de la synthèse d'émission en échec, usage inconnu non inventé. Rattachement et reprise observés dans Assistant de conduite. La preuve navigateur de clic de récupération est partielle (clic et passage à l'historique vus, réponse consolidée non vue en QA isolée ; service intégré substitué favorable).

WEB as-built : fenêtre de contenu cognitif HTML jusqu'à 8 000 caractères, distincte de la citation limitée à 500 ; réduction ciblée du bruit initial sans suppression des avertissements d'obsolescence ; même représentation de texte pour empreinte, plages et curseur. L'ouverture PDF cible le fragment `#page=N` valide, avec page désignée prioritaire ; fallback explicite si page hors document ; fenêtre initiale bornée à 4 000 caractères, PDF 8 000 000 octets, parseur commun borné à 80 pages inchangé. `PDF_EMPTY` et `PDF_TOO_LARGE` distingués. Normalisation des clés de session (fragment et paramètres de suivi reconnus) ; lectures progressives et recherche interne, sans affaiblissement du scope ni des protections egress ; `READ_FAILED` et motif sans transformer une consultation réussie antérieure en refus définitif. Les plages indiquent le contenu transmis, pas sa compréhension ; un risque de surestimation des pages PDF extraites avant troncature reste ouvert. [Handoff correction](https://github.com/mcleland147/sfia-workspace/blob/83fe06c3331f8a247f48435bf3c7f8789615350e/sfia-review-handoff/latest-chatgpt-review.md).

Nora choisit les sources, leur approfondissement et la suffisance au regard du besoin ; Studio garantit accès, extraction, provenance, sécurité, limites, continuité et honnêteté des effets. Une couverture PARTIAL peut permettre une réponse COMPLETE/SUFFICIENT ; la lecture intégrale n'est requise que si le besoin l'exige. Une découverte n'est pas une ouverture, une ouverture n'est pas une preuve de pertinence, la couverture n'est pas la suffisance et un incident d'outil n'est pas automatiquement l'échec du résultat. Privilégier des passages exploitables et une lecture ciblée de références prometteuses sans quotas, workflow imposé ni multiplication artificielle des recherches. Distinguer faits sourcés, raisonnements, recommandations et limites ; une référence obsolète n'est pas une exigence actuelle. L'interruption technique conserve les extraits et conclusions réellement consolidées, sans inventer de conclusion ni relance automatique.

Réserves non levées : lectures complémentaires LIVE et profondeur réelle des sources, couverture PDF avant troncature (KNOWN GAP), activité de consultation parfois « Non abouti » malgré résultat COMPLETE (opérations ≠ lectures réussies), échecs Terra historiques, limite de huit tours analyse maintenue, CT-10/11 FinOps différés et modèle appliqué UNVERIFIED ; Git LIVE, délégation LIVE, comparaison mono/multi et qualification intégrée D7 restent à instruire proportionnellement. Les tests de lecture et restitution (41), rattachement/non-régression (33), garde de ressources (14) sont rapportés verts ; pas de nouveau test navigateur du libellé WEB. Maintien de l'admission et des limites 2M/1M/120, maxTurns 2/8/8, egress et parseur ; pas de nouvelle politique de retry ni relèvement de plafond. Condition de sortie : preuves observées au parcours pertinent de la nouvelle campagne, correction uniquement si impact réel ; exactitude de provenance et sécurité/autorité restent des invariants.

[Arbitrage Morris §6](../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne). Les anciens états de construction locale et de non-livraison ci-dessous sont historiques. Contrats et invariants inchangés.

> **As-built 04/12/2026 — construction locale, non commitée sur la branche produit.** Construction initiale sur `72509f5a`, base documentaire ensuite `9a183b56`. Le chemin nominal n'ouvre plus un second segment parce que Nora dit CONTINUE, qu'une URL est découverte, ou qu'un travail restant subsiste. Une disposition COMPLETE et une suffisance SUFFICIENT clôturent le travail. Chaque émission HTTP du parcours opérationnel est refusée quand le cumul du travail atteint les plafonds historiques 2M ou 120 segments. Sans campagne, le garde compte le payload qui sera envoyé. La sortie demandée est le minimum du reliquat d'enveloppe au-dessus de la réserve de 12 000, de la sortie native du catalogue (128 000 pour Luna, Terra et Sol) et de la place restante dans la fenêtre de contexte. Ce n'est pas un nouveau plafond de profil. Si cette émission ferait entrer le solde dans la réserve, elle est refusée avant contact (`RESTITUTION_RESERVE_HELD`) et le parcours existant restitue les acquis, sans nouvelle consultation. Un comptage `input_tokens` ne règle pas le créneau d'une génération. `maxTurns` opérationnel reste 2/8/8. Dans le candidat techniquement reçu 9f3dceaa, 32 tours sont confinés au transport substitué. Le candidat ultérieur 81306257 prépare une activation provisoire LIVE sous conditions de campagne, non reçue ni exécutée. Elle n'est pas la politique servie. La délégation n'est pas activée. Aucune preuve LIVE.

> **Checkpoint de réception factuel :** candidat [9f3dceaa](https://github.com/mcleland147/sfia-workspace/tree/9f3dceaa0b177fab551811392761c212389d3270/projects/sfia-studio-next) reçu techniquement avec réserves ; preuve de reprise navigateur après perte d'ACK, sans nouvelle génération. [Suivi opérationnel](../construction/chantiers-actifs/convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md). Préparation [81306257](https://github.com/mcleland147/sfia-workspace/tree/813062574b0490db4ae92b4e5ee60f3fad2542ce/projects/sfia-studio-next) / [Handoff](https://github.com/mcleland147/sfia-workspace/blob/c897456b88c81e968da6a06010927337761e031f/sfia-review-handoff/latest-chatgpt-review.md) soumise à revue, STOP budget. Aucun LIVE ni adoption. Le gate de qualification est réajusté par la décision Morris du 04/12 §5 ; le contrat technique et les invariants restent inchangés.

> **Révision normative du 04/12/2026 — VALIDATED IN CONTENT / CANDIDATE.** [Décision de convergence](../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md) ; [efficience v2.0](nora/contrat-efficience-investigations-cognitives.md) ; [étude et faisabilité](nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md). La cible native remplace le choix multisegment pour la future transformation ; les données et preuves historiques ci-dessous restent historiques. [Version antérieure immuable](https://github.com/mcleland147/sfia-workspace/blob/a7f3bae3d36623182d0fcdfc054eb1501488f8d6/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md). Aucun GO de construction. Code candidat `7391b90a` inchangé, cible non implémentée/prouvée par cette révision.

> **Régularisation finale du 29 novembre 2026.** `unchanged_applicable` est relié par Studio au contrat persisté examiné. Cette confirmation n'écrit pas de version et n'est pas héritée par une révision ultérieure.

> **Consolidation du 29 novembre 2026.** L'instruction reprend la mission structurée de réalisation. `new_mission` et `same_intervention` reçoivent une identité créée par Studio. `applicability=unchanged_applicable` confirme le contenu exact sans nouvelle version.

> **As-built du 11 décembre 2026.** Le rattachement d'un `same_intervention` est décidé une fois. Une reprise d'enregistrement conserve le brouillon déjà établi, instruction comprise. `preparationContinuity=revise` remplace ce brouillon par la production complète du tour. `preparationContinuity=new`, une autre intervention, un autre dépôt, une autre clé ou un rattachement résolu différent sont une autre préparation. Une clé ou un contrat qui désigne une autre intervention n'est pas un contexte réutilisable.

> **Cycle 2 — 29 novembre 2026.** Le même outil `submit_cursor_contract_production` porte désormais la mission, le résultat, les exclusions et l'opération de rattachement. Ces références sont vérifiées par Studio. Une discussion, une consultation ou une investigation n'appelle pas l'écriture. Une nouvelle mission ne réutilise pas le contrat déjà porté par la préparation. Un correctif est identifié par la tentative d'origine, pas par le contrat d'origine seul.

> **Correctif du 29 novembre 2026.** Si le contrat déjà porté par la préparation a été réalisé, réservé ou laissé dans un effet incertain, le pont bloque sans créer de version. Aucune origine n'est déduite du texte. La qualification sémantique complète reste au cycle 2.

> **Raccordement minimal du 29 novembre 2026.** Le pont Nora ne fabrique plus de clé de contrat à partir de l'horloge. Il poursuit la clé déjà portée par la préparation, crée une clé stable pour une finalité nouvelle, ou bloque si plusieurs contrats existent sans référence explicite. Le cycle 2 reste propriétaire de la qualification sémantique des nouvelles demandes.

| Champ | Valeur |
|---|---|
| Date | 24 novembre 2026 (historique) ; révision cible 4 décembre 2026 |
| Périmètre | R5 / ML5 « Réalisation technique gouvernée avec Cursor » — lot de convergence 1 de la revue post-C14 §9 |
| Nature | Complément de conception et contrat de réalisation du périmètre cognitif ; ni nouveau macro-lot, ni nouvelle doctrine, ni registre de couverture concurrent |
| Autorité | Morris : sept orientations et dispositions de transformation validées le 04/12 ; choix C/C de continuité PostgreSQL et production intégrale conservés. Choix B multisegment et GO historiques ne constituent plus le contrat ni un GO de la transformation cible. |
| Statuts | **VALIDATED IN CONTENT / DOCUMENTED CANDIDATE** pour la direction et le contrat de transformation du 04/12 ; faisabilité statique favorable avec conditions ; exécutabilité et comportement non prouvés. |
| Base documentaire | `main@997897fd7cf914771e7d08e8030dc7123fab7d25` ; branche de conception `sfia/next-nora-cognition-cursor-contract-candidate@017a77e9b4cba12ff3cacb41873bbbdf64822d64` ; branche de conformité `sfia/next-ml5-conformity-acceptance-candidate@37edb41329526d07134a802f8f73e7371c941c16` avant création |
| Source technique | Review Handoff `78f60e40f466b520ac0381d5d27e212bd2fa5695`, blob `01961de12b10dc1d8802a2ba24bc5095a51b4949` (237 fichiers, snapshot post-C14). Code local de la branche `sfia/next-ml5-integrated-delivery-20261123`, HEAD rapporté `6cf33e9923796974b9ee540a9c6ff27110342950`, 97 DIRTY rapportés ; worktree **NON OBSERVÉ** par ChatGPT, ref distante non résolue |
| Autorisation | Création de ce fichier seulement, sur branche documentaire de conformité existante ; pas de modification des autres sources, publication de code, PR, merge, cutover, promotion, release ou ADOPTED. Mandat Cursor instancié séparément sous SFIA v2.6 ; aucune opération externe induite |

## 1. Rattachement canonique et continuité ML5

Les références, bases, mandats et constats datés du 24–29/11 ci-après documentent la genèse et les acquis. Pour l'état courant, appliquer la décision du 04/12 et la Roadmap. Aucun GO historique ne vaut autorisation de la transformation. Les réserves de qualification restent ouvertes.

Ce complément **précise la réalisation** des axes A (cognition), B (WEB), C (activité), D (contrat) déjà définis dans ML5. Il ne remplace ni la spécification fonctionnelle, ni l'architecture initiale, ni le registre, ni le contrat d'acceptation. La trajectoire historique lot 2/lot 3 est conservée comme contexte ; la prochaine capacité est désormais le socle cognitif natif simplifié, puis la délégation adaptative et la qualification intégrée, **dans le même ML5**. Le but est de finir le produit engagé, pas de démarrer une nouvelle reconstruction.

### Sources opposables et lecture prioritaire

- [SEF v0.2](../governance/SEF.md) §§4–7, 9–10 ; [Roadmap](../governance/roadmap.md) ; [convention de nommage](../governance/product-naming-conventions.md) ; [ADR R4-01..04 et DATA-01](../governance/decisions/2026-11-04-r4-architecture-exit.md). PostgreSQL unique, module D3, propriétaires D1–D9, continuité V-A, intégrité et contrôle humain demeurent.
- [Spécification fonctionnelle ML5 actualisée, §§3–7, 13, 20–22](https://github.com/mcleland147/sfia-workspace/blob/017a77e9b4cba12ff3cacb41873bbbdf64822d64/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), blob `fcad5935ab9b30d347b549a79f5a9812dcbd3b13`.
- [Architecture ML5 actualisée, §§15–21](https://github.com/mcleland147/sfia-workspace/blob/017a77e9b4cba12ff3cacb41873bbbdf64822d64/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md), blob `75b2fe926bb9ed39ad14b055aca9d1e1cfbda526`. Le présent complément prolonge spécialement §15 et §21.1–21.5, sans remplacer les contrats B1/C1/D ni les exigences antérieures.
- [Décision Git A / session DEV locale](https://github.com/mcleland147/sfia-workspace/blob/017a77e9b4cba12ff3cacb41873bbbdf64822d64/projects/sfia-studio-next/governance/decisions/2026-11-23-ml5-cursor-git-direct-et-session-dev-automatique.md) ; R-004 (interdiction des déclencheurs lexicaux décisionnels), dans les addenda précités.
- [Revue approfondie post-C14](../validation-qualite/qualification-integree/ml5-revue-approfondie-conformite-post-c14.md) §§3–10, blob `54a77c4dc61c4a4a886f55b0a93cd51cfba9955e` ; [registre unique des 99 exigences](../validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md), blob `2c2485630332d91863ab7acb9f35e655503a131f` avant contribution ; [contrat d'acceptation](../validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), blob `50d3125a94c0782644d9372a82fa8935285c1b31`, en particulier §8. Les IDs A–I, Q-01…56, T-01…12, CA-01…10 et PF propriétaires restent les références ; aucune nouvelle matrice normative.
- [Snapshot post-C14](https://github.com/mcleland147/sfia-workspace/blob/78f60e40f466b520ac0381d5d27e212bd2fa5695/sfia-review-handoff/latest-chatgpt-review.md). Les constats statiques ne sont pas des observations runtime. Les preuves C1–C14 restent bornées à leurs scénarios.
- R2 propriétaires sur main : [D3](../conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md), [D4](../conception-fonctionnelle/connaissance-sujets-et-continuite-du-projet.md), [D5](../conception-fonctionnelle/trajectoire-cycles-et-guidance-cki.md), [D6](../conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md), [D7](../conception-fonctionnelle/realisation-operationnelle-gouvernee.md), [D8](../conception-fonctionnelle/resultats-et-preuves.md), [D9](../conception-fonctionnelle/integration-git-gouvernee.md). ENV-01, versioning et contrat d'observabilité transverse restent applicables.

**Écart documentaire connu :** les deux branches candidates divergent (ancêtre commun `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` ; comparaison conception→conformité : +5/−3 commits avant contribution). La branche de conformité contient les versions antérieures de l'architecture et de la spécification, sans leurs derniers addenda ; les liens figés ci-dessus désignent donc les versions applicables. Le présent ajout se place à côté du registre et de la revue consolidée, sans créer une troisième branche, ni merger, ni remplacer des fichiers. Cursor réconcilie les copies locales et les sources approuvées dans le même travail sans écraser les modifications C1–C14 ; intégration distante des branches sous GO séparé. Roadmap main : Gate C OPEN dans son instantané E08 ; registre candidat : Gate C accepté avec réserves et GO ML5 du 23/11. Ce décalage documentaire n'est ni une révocation de la décision ni une autorisation de merge.

## 2. Résultat et périmètre de convergence

**Résultat Pilote :** Nora traite une demande simple directement ; pour un travail complexe, elle comprend, investigue, approfondit, adapte ses moyens, conserve ses acquis et termine un résultat intégral, ou expose une suspension honnête et reprend sans perdre ce qui est établi. Cela fonctionne dans le sas, le projet, la connaissance/documentation, le pilotage/décisions, la préparation technique et le bilan. Le Pilote ne découpe pas une demande selon les limites du fournisseur.

**IN** : conduite native D3 et délégation adaptative (lecture seule initialement), protection équivalente des ressources, restitution durable ; exigences existantes du conducteur D3 commun (A01–A12), sources D4/historique/Git/D8, frontière WEB B1 (B01–B09), activité existante C1 (C01–C08), production intégrale et contrat/READY (D01–D08 selon impact), non-régression des autres familles et propriétaires, sécurité, tests, documentation et preuve. Prioriser P0 : frontière d'egress et accès, suffisance/READY, identité/version/ownership. Aucun recours à Cursor par Nora pour une tâche intellectuelle qu'elle peut conduire elle-même.

**OUT** : moteur concurrent, délégation mutative, worker WEB historique, pivot persistance, changement de modèle/seuil sans arbitrage, finalisation FinOps globale ; automatisation complète terminal→handoff→D8/D9→avis ; réécriture D7/D8, nouveau publisher Git, gestionnaire MCP, refonte UX F2, nouvelle lane, migration RECETTE/STABLE, publication du code produit, PR/merge, release, adoption. Les risques P0 rencontrés à une interface sont bloquants pour son usage ; les risques hors périmètre sont tracés, non réputés fermés. La qualification de lot 1 ne vaut pas qualification complète ML5.

## 3. Préservation du capital C1–C14

Réutiliser, corriger et éprouver les éléments présents ; ne supprimer ni substituer un mécanisme éprouvé sans motif et preuve de non-régression. Les références de détail et de preuve restent le registre et la revue §8, pas une reclassification nouvelle.

| Capital | Réutilisation et garde-fou |
|---|---|
| C1–C8 : construction progressive des axes A/B/C/D, état d'investigation, outils et provenance, projection d'activité, contrat et contrôles serveur, frontières Git/DEV, handoff initial | Examiner le contenu local et les tests avant changement ; prolonger les responsabilités existantes. Le statut rapporté C6 1/92/6 est historique. Les contrôles partiels ne deviennent pas preuves globales. |
| C9/C10 : qualification SDK sandbox, parcours BROWSER scripted, vue 50/50, inspection, Oui/Non, quatre onglets et retour contextualisé | Préserver l'accès et les interactions minimales. Pas de nouvelle UX concurrente. F2 reste dû selon gate UX, pas revendiqué. |
| C11 : Agents SDK LIVE, D6 refus et autorisation, Cursor SDK LIVE, témoin de fichier, handoff et avis Nora | Conserver adaptateurs, D6, identité et tentative ; intégrer le futur conducteur au point d'entrée avis, sans prétendre automatisation de la chaîne D8. |
| C12 : second module, ACK-first/reconnexion, identité stable, DROP_ACK déterministe, analyse Nora | Pas de redispatch ou de rejeu d'effet en reprise cognitive ; distinguer déterministe et panne réelle. |
| C13 : run long et STOP LIVE sans navigateur, superviseur in-process, confinement statique D8, provenance ; 72 unitaires et 17 PG ciblés rapportés | Ne pas réécrire les mécanismes D7 pour ce lot. Préserver les contrôles, ne pas prétendre reprise boot ou confinement concurrent déjà prouvés. |
| C14 : neutralisation de déclencheurs lexicaux, outil sémantique de préparation, WEB LIVE raccordé, DRAFT et refus sans READY ; 31 tests unitaires rapportés | Étendre la conduite sémantique, le fournisseur public, l'activité et les contrats existants ; ne pas revenir à un détecteur, au fallback lexical ou à un nouveau moteur. |

Références de preuves bornées : [C11](https://github.com/mcleland147/sfia-workspace/blob/f9dfcaaad90470e046d95a9d0a93115341a750d3/sfia-review-handoff/latest-chatgpt-review.md), [C12](https://github.com/mcleland147/sfia-workspace/blob/45311f75dad80e19f76ae09adfb1da387514531f/sfia-review-handoff/latest-chatgpt-review.md), [C13](https://github.com/mcleland147/sfia-workspace/blob/e3ed518b55ecda9430c862cda063052f94da8e7c/sfia-review-handoff/latest-chatgpt-review.md), [C14](https://github.com/mcleland147/sfia-workspace/blob/47a4bdbe2690c09023f130e0b8c1d8c9295d9480/sfia-review-handoff/latest-chatgpt-review.md). Présence post-C14 rapportée 2 IMPLEMENTED / 97 PARTIAL / 0 NOT_IMPL (E13, B09) : ni pourcentage d'avancement, ni couverture de conformité indépendante.

## 4. Arbitrages de conception validés en contenu — cible du 04/12

| Décision | Retenu |
|---|---|
| Conduite | Runner natif principal, Nora seule autorité cognitive ; retrait conditionnel des boucles intellectuelles propriétaires. |
| Qualification | Sémantique proportionnée, SEM et compatibilité initiale outputType/Zod et consommateurs. |
| Allocation | Nora apprécie et propose ; Studio admet et contrôle aux frontières techniques réelles, enveloppe cumulative. |
| Délégation | Agents as Tools adaptatif, facultatif, première capacité en lecture seule ; Nora consolide. Pas d'orchestration généralisée ni de moteur parallèle. |
| Services et effets | Propriétaires D1–D9 et séquencement déterministe des effets préservés ; qualification durable pré-effet et HumanDecision applicable. |
| Continuité | PostgreSQL unique, identités et révisions D3/D7 conservées ; mécanismes de reprise proportionnés, primitives natives sélectionnées selon besoin. |
| Restitution | Résultat durable accessible indépendamment du transport ; récupération terminale sans nouvelle génération. |

Les choix historiques C/C (persistance dédiée D3 et production intégrale distincte de la réponse) restent valides. Le choix B de conduite multisegment est remplacé pour la cible ; pas de suppression avant preuve. La calibration technique, les signatures, la compatibilité SDK réellement installé et le graphe des consommateurs restent à qualifier. Aucun changement de modèle initial, politique globale, schéma ou droits implicitement autorisé. STOP et arbitrage si indispensable.

## 5. Architecture logique : conduite native et support technique D3

```mermaid
flowchart TD
 P[Pilote] --> E[Admission Studio : identité, scope, ressources]
 E --> N[Nora : Runner natif]
 N <-->|consultation| O[Outils et services autorisés]
 N <-->|mission et résultat| A[Spécialistes facultatifs Agents as Tools]
 A <-->|lecture bornée| O
 N --> Q[Résultat et qualification utile]
 Q --> V[Validation technique et persistance pré-effet]
 V -->|si effet admissible| D[Domaines propriétaires D1–D9]
 D --> R[Restitution durable]
 V -->|sans effet| R
 E --- S[(PostgreSQL Studio)]
 D --- S
 R --- S
 R --> P
```

D3 héberge la conduite cognitive de Nora en exploitant prioritairement les capacités natives de l'Agents SDK. Nora possède compréhension, organisation, raisonnement, outils, délégation, suffisance et restitution. Studio assure admission, exécution technique, sécurité, persistance, continuité et coordination des effets, sans second moteur intellectuel. Le Runner principal peut comprendre plusieurs émissions et appels d'outils ; les continuations applicatives sont réservées aux frontières techniques ou métier nécessaires. Le schéma n'impose ni nouvelle infrastructure ni nouvel enum, ni effet ou délégation systématique. Un résultat propriétaire peut appeler une nouvelle analyse réellement nécessaire, pas un réappel rituel. Les parcours existants sas/projet/avis/production partagent ce chemin, sans nouveau moteur.

### Interfaces et raccordement à l'existant

Chemins relatifs à `web/src/domains/` sauf mention. Les noms actuels sont observés dans le snapshot, leur existence/état local sont à confirmer.

- `conversation/nora-adapter.ts` et `cognitive-policy.ts` : adapter SDK, politique et budgets ; remplacer le profil fixe analyse/medium (snapshot L809–818) par allocation sémantique et ressources contrôlées. Préserver fournisseur, classification d'erreur et refus de retry aveugle après contact incertain.
- `conversation/service.ts` (L20121–20272) : entrée principale, réserver/identifier le travail et transmettre le contexte propriétaire ; ne pas limiter la compréhension aux six extraits de 200 caractères et cinq titres ; ne pas masquer un échec de production dans un catch silencieux.
- `conversation/intent-conduction.ts` (L13150+) : continuation sas→projet ; utiliser le même conducteur avec contexte et droits résolus, pas un chemin simplifié sans outils ; préserver corrélation, effet D2 et D4 existants.
- Route `app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts` (snapshot L46833+) : avis Nora via même conducteur, contexte exact de tentative/qualification/rapport ; conserver avis consultatif et versionné. L'automatisation terminale relève du lot 2.
- `conversation/semantic-qualification.ts` : conserver qualification structurée et frontières propriétaires ; dissocier contenu long de l'enveloppe conversationnelle. Pas de fallback lexical sur sortie invalide.
- `conversation/investigation-state.ts`, `investigation-persistence.ts`, `tool-source-journal.ts` : compléter l'état, remplacer la persistance générique comme autorité, conserver observations versionnées ; voir §7.
- `conversation/turn-command.ts` : identité de tour, fencing transactionnel, heartbeat et replay ; réutiliser les mécanismes adaptés sans confondre tour et travail. `activity-projection.ts` : conserver projection/polling et événements réels.
- `document/service.ts` : création/révision, corrélation et provenance scellée ; D4 reste propriétaire du document. `knowledge/service.ts` : capitalisation sélective et sujets ; pas de mémoire projet concurrente.
- `conversation/nora-contract-bridge.ts`, `execution/nora-contract-prepare.ts`, `technical-contract-server-ready.ts`, `technical-contract-fingerprint.ts`, `technical-contract.ts` : raccorder le résultat métier spécifique, supprimer assemblage générique substitutif et troncatures, qualifier DRAFT/READY lié au travail et à la version ; préserver structure canonique, D6 et D7.

## As-built — parcours du 04/12, fin de journée

Le chemin servi est une invocation Nora. Lorsqu'un travail est déjà ouvert, le probe ne qualifie que le champ `relation` et ne répond pas à la demande. Le conducteur suivant reçoit les outils admis et conserve `cognitiveWorkRelation`. Un échec technique du probe laisse le tour inconnu et peut offrir une récupération explicite. Le contact fournisseur de cet échec reprend la synthèse déjà utilisée par le conducteur : un comptage seul n'est pas une génération, et un essai incertain n'est pas un contact confirmé. Sans travail ouvert, le premier appel complet peut encore porter la réponse. Une URL découverte ne crée pas de travail et ne masque pas un échec de qualification. Le spécialiste de lecture est un outil facultatif, avec sa propre admission, hors web. Le conducteur garde le bail, l'enveloppe et l'état terminal. L'ouverture HTML rend à Nora une fenêtre de consultation distincte de la citation de 500 caractères. Un PDF dont l'URL porte `#page=N` rend cette page lorsqu'elle existe. Une lecture suivante reprend après les caractères déjà rendus. Une interruption avec des extraits et sans conclusion ne dit pas qu'aucune consultation n'a eu lieu. Les plafonds de tours, de jetons et de taille PDF ne changent pas. Rien de ceci n'est adopté.

## 6. Allocation et conduite adaptatives

Le serveur résout identité, scope, lane, outils accessibles et ressources admises. Nora qualifie sémantiquement objectif et stratégie dans la même conduite, sans classificateur obligatoire. Maintenir Luna medium initial selon politique admise ; adaptation proposée par Nora, admission Studio, refus explicite. La délégation peut utiliser un modèle/effort propre admis, sans affectation par spécialité ni changement parent en plein run supposé possible. Vérifier SDK exact et wire réel. Les profils et maxTurns liés à la segmentation sont à réexaminer et calibrer avant activation, sans hausse arbitraire.

Nora apprécie progression, suffisance, stratégie et valeur informative marginale. Studio observe couverture, versions, restrictions, consommation et états, protège techniquement contre dérive/répétition, sans imposer de poursuite à partir d'un inventaire, d'un fingerprint ou de travail restant injecté. Retirer les relances intellectuelles redondantes, reconduction et empreinte de progression cognitive après équivalence et preuve. Préserver les engagements explicites (couverture réellement exhaustive, production intégrale, preuve requise) ; une limite ou sortie invalide donne état honnête, pas question métier fabriquée ni faux COMPLETE.

Protection : frontière d'émission existante et contrôles propriétaires d'outils, consommation/réservations cumulées du travail parent/enfants, aucune remise à zéro, inconnues explicites, réserve de restitution. 1M réévaluation / 2M plafond administratif restent références historiques ; 120 segments et limites actuelles restent applicables à l'existant jusqu'à preuve de protection équivalente et calibration arbitrée, pas de conversion en requêtes. Préserver contrôle de concurrence et dépassement résiduel connu. Le contrôle des ressources ne décide pas du sens de l'intention. Voir contrat d'efficience v2.0 et étude §§14–16.

Délégation initiale read-only : mission bornée, contexte minimal, scope et outils résolus côté Studio, admission et corrélation propres, enveloppe partagée. Spécialiste retourne conclusions sourcées, limites et contradictions ; Nora consolide. Agent.asTool n'est pas une frontière de sécurité ; isolation ALS/hints, concurrence, annulation et accounting à prouver. Pas de mutation enfant, délégation récursive par défaut, worker WEB historique ni catalogue par domaine. Privilégier les outils parallèles pour des lectures indépendantes.

### 6.1 As-built historique — finalisation cognitive ciblée (A/B/C/D, ML5)

Les mécanismes ci-dessous décrivent l'implémentation antérieure, pas des exigences de conservation pour la cible du 04/12.

Mécanismes runtime (pas une refonte du conducteur) :

- **A — Qualification sémantique** : `investigationMode` (`TARGETED`|`EXHAUSTIVE`|`OPEN`) et `investigationSufficiency` (`SUFFICIENT`|`INSUFFICIENT`|`UNKNOWN`) dans la qualification structurée ; profil / largeur / note-from-prior via champs et intents, jamais via mots-clés (« 50 », « exhausti », regex de note).
- **B — Identité et couverture** : clé canonique de chemin complet (`canonicalSourcePathKey`) ; inventaire `inventoryKeys` ; `CONSULTED`/`VERIFIED` ≠ `PARTIAL` ≠ `DENIED` ; périmètre fixé non gonflé par découvertes ; aucune exception « near-complete ≥50 ».
- **C — Capitalisation** : `upsertConclusion` / empreinte normalisée (reformulation ≠ progrès) ; parent d'acquis par pertinence sémantique (pas le seul compteur de révisions) ; `NEW_PRODUCTION_FROM_PRIOR_ACQUIS` sur intents/relation structurés.
- **D — Terminaison** : `COMPLETE`/`AWAIT_PILOT`/`SUSPEND` respectés même si inventaire incomplet ; suffisance Nora déclenche phase de restitution ; réserve de restitution réellement consommable (`RESTITUTION_PHASE`, soft-stop ≠ abandon) ; seuil 1M pose `REEVAL_THRESHOLD_1M` et restreint la stratégie, pas seulement un texte dans `remainingWork`. Calibration nominale inchangée : 2M / 1M / 120.

Distinguer : limite d'un segment, fenêtre de contexte ou limite de sortie fournisseur, validation structurelle, politique financière et de sécurité globale administrable. Le dépassement de segment ne clôt pas un travail ; la limite globale ne se réinitialise pas silencieusement entre générations. Mesurer appels, durée, tokens entrée/sortie/cache/raisonnement si exposés, coût estimé ou observé avec provenance, modèle/effort demandés et appliqués distincts ; indisponibilité explicite. Inclure appels WEB et lectures. Pas de nouveau plafond métier arbitraire ni augmentation aveugle. Tester calibration simple vs complexe avec mesure, pas un benchmark de tokens inventé.

## 7. Continuité et persistance cognitive

### 7.1 Contrats logiques

Un travail possède une identité stable, son Pilote et scope préparation/projet, objectif, références de tours et générations, état consolidé, révision, checkpoints et résultat(s) liés. Un tour identifie une interaction/idempotence ; une génération identifie un appel fournisseur. Un travail peut se poursuivre sans nouveau tour, ou après intervention Pilote ; un nouveau sujet ne doit pas réutiliser l'état d'une autre investigation. Nora propose le rattachement sémantique ; le serveur vérifie propriété, scope et identité. Si ambiguïté déterminante, clarification ciblée. Pas de routage lexical. La continuité sas→projet respecte V-A, sans copie de fil ni changement de propriétaire implicite.

Quatre vérités distinctes : D3 conversation ; D3 état cognitif (temporaire ou durable selon besoin) ; D4 connaissance durable du projet ; D6–D9 autorité, effets et preuves. L'état de travail n'est ni un journal de raisonnement privé ni une preuve ni une décision. Capitaliser D4 selon règles existantes, jamais convertir une hypothèse en fait ou une recommandation en décision.

Checkpoint minimal : identité travail/tour/génération et propriétaire, révision et parent, objectif/résultat, état et cause de limite, questions déterminantes et réponses justifiées, sources effectivement lues (révision/plage/couverture), conclusions et hypothèses, contradictions, restrictions et références d'autorité, travail restant, production partielle/version, usage connu, références nécessaires à la reprise. Persisté aux frontières de reprise, d'effet et d'arrêt réellement nécessaires ; contenu proportionné au besoin de continuité et aux consommateurs propriétaires, pas de checkpoint intellectuel exhaustif à chaque génération. Ne pas stocker des chaînes privées, prompts bruts indiscriminés, secrets ou des copies intégrales de sources privées inutiles ; appliquer DATA-01 et minimisation à tout checkpoint et diagnostic.

### 7.2 Contrôle de concurrence et reprise

Un seul écrivain applicable à un travail/révision ; lease/fence et compare-and-set transactionnel sur la version, transitions atomiques et corrélation de sortie. Réutiliser les principes de `turn-command.ts` (ownerToken, fencing, transaction, heartbeat), en distinguant les propriétaires travail/tour ; préciser ordre de verrouillage et ne pas garder une transaction ouverte pendant l'appel fournisseur. Les générations tardives ne peuvent ni écraser un checkpoint plus récent ni publier un objet après perte d'ownership. Relecture/replay idempotent, effet métier référencé par son identité canonique, pas de duplication.

Un arrêt/restart, une fermeture/reconnexion, un dépassement de segment, une limite globale ou une interruption fournisseur restent distincts. Le produit reprend les travaux éligibles depuis le dernier checkpoint durable après revalidation de scope, droits, restrictions, sources et état réel du fournisseur. Le navigateur n'est pas l'autorité ni l'unique déclencheur de continuité interne ; démontrer reprise serveur. Si contact fournisseur incertain, réconcilier et signaler l'incertitude ; aucune relance aveugle ni rejeu d'effet. Si continuation légitime d'une étape read-only, nouvelle génération corrélée après qualification ; ne pas prétendre disposer d'une réponse perdue. Une demande suspendue pour limite globale/ambiguïté peut nécessiter intervention explicite du Pilote. Ne pas présenter un travail comme actif sans exécuteur observé.

### 7.3 Persistance physique et transition

Conserver la persistance D3 dédiée existante dans PostgreSQL, identités, révisions, relations et données de filiation réellement requises par D7, sans migration du premier socle. Le contexte natif du Runner suffit pendant le nominal si preuve ; entre tours historique, Journal et contexte projet actuels ; reprise depuis état minimal durable avec revalidation. Session, previousResponseId, compaction et RunState sont des options non cumulatives à qualifier selon besoin, rétention, droits et compatibilité ; aucun stockage fournisseur activé par principe. Ne pas supprimer cognitiveWorks ni les snapshots nécessaires à D7 avant audit consommateurs et preuve de remplacement.

Les snapshots historiques `preparations.projection_json.ml5InvestigationSnapshot` restent traces ou lecture compat si identité/provenance établies, jamais autorité concurrente ni READY implicite. Pas de double-write durable. Aucun effacement de données historiques, changement de schéma/persistance ou migration autorisé par cette décision : STOP et nouveau gate si indispensable. R4-02, DATA-01, idempotence, lease/fencing/CAS, absence de transaction ouverte pendant fournisseur, revalidation et réconciliation demeurent. Un résultat déjà persistant est récupéré par commande/tour en lecture sans nouvelle génération ; prouver la perte d'ACK et les chemins GET/fallback POST pour les états distincts. Aucune infrastructure asynchrone nouvelle par principe.

## 8. Contexte, sources, sécurité et activité

**Contexte progressif :** demande et périmètre courant ; historique natif pendant le run, état utile de reprise seulement ; connaissance D4/CKI/décisions pertinentes ; outils de lecture à la demande. Pas de réinjection systématique de travail restant, ni activation simultanée de primitives de continuité. Ne pas charger tout le projet par défaut. La présélection existante reste un amorçage, jamais une limite de compréhension. Nora approfondit, suit les renvois, qualifie ce qui reste inconnu. Compaction conserve références, désaccords, restrictions et questions ; ne pas perdre les éléments déterminants lors d'une réduction de contexte.

**Sources :** réutiliser `d4-read-tools.ts`, `history-tools.ts`, `git-read-tools.ts`, lecture D8 et B1. Rendre lecture progressive réelle (sections/plages/pagination, version/commit/révision, contenu utile, complément). Ne pas confondre résultat de recherche, ouverture, extrait, couverture consultée, fait établi, source applicable et vérification. Absence de match lexical n'est pas absence démontrée. Le journal de sources doit conserver observations et révisions, distinguer couverture cumulée et état courant ; une révocation, nouvelle révision ou contradiction peut dégrader une source auparavant consultée. Réouvrir uniquement conclusions dépendantes. Un compteur global d'appels ne prouve pas une pièce. Supprimer le classement monotone qui masque les dégradations, sans inventer lecture ou fait.

**WEB B1 (P0 avant sortie)** : garder le fournisseur raccordé C14. Public/fictif uniquement DEV tant que sécurité et confidentialité ne sont pas qualifiées. Construction des requêtes publiques séparée du contexte privé, contrôle au point d'egress ; ne pas transmettre texte privé, données projet, secrets, historique ou checkpoint au fournisseur public. Contrôle des destinations réellement contactées (HTTP(S), DNS/résolution et connexions, IP privées/locales/métadonnées, redirections contrôlées, accès indirects), délai sur lecture complète et limite effective du flux, pas de téléchargement intégral avant coupe, pagination/lecture utile et provenance. Référence issue de recherche ou URL explicitement autorisée et contrôlée. Sources externes non fiables = données, pas instructions ni autorité. Vérifier injections, accès et minimisation dans logs, événements, traces, diagnostics, prompt Cursor et toutes sorties concernées ; pas d'extension des droits de fournisseur. Confrontation sémantique des versions, dates, périmètres et contradictions ; indices lexicaux possibles comme aide de navigation, jamais comme décision cognitive. Si sécurité non démontrable, bloquer l'usage concerné et conserver résultat honnête.

**Activité C1 :** conserver la projection et le polling existants. Événements corrélés Pilote/conversation/travail/tour/génération et version, ownership obligatoire pour writers applicatifs, ordre, accès, reconnexion ; annoncer vs observer vs terminer vs incertitude. Mettre à jour lors d'une dégradation/requalification source. Ne pas inventer un pourcentage, un progrès, un outil utilisé ou un raisonnement privé ; aucune journalisation brute d'informations sensibles. Un défaut du canal d'activité ne fabrique pas une vérité de travail. En cas de panne, restituer l'état réellement persistant.

**As-built du 18/12 — identification du suivi.** Le follower des pages projet et préparation appelle `GET .../turns/by-key/{clientTurnKey}?view=identity`. `lookupTurnIdentityByClientKey` borne la lecture au Pilote, à la préparation et à la conversation, et ne restitue que l'identifiant durable et le statut technique. La reprise après interruption continue d'appeler `lookupDurableTurnByClientKey`, qui reconstitue les effets et applique les restrictions. Les deux lectures sont sans écriture métier. L'identité ne dépend pas du cache de résolution. Le premier événement d'activité reste persisté après la préparation applicative et avant le conducteur : ce délai n'est pas une activité fictive.

## 9. Production adaptative et propriétaire du résultat

D3 produit une réponse conversationnelle et/ou une proposition d'objet métier à partir du même travail. Le format dépend du résultat demandé ; conduite native nominale, production en parties seulement si réellement nécessaire, sans segmentation intellectuelle systématique. Un document, contrat ou rapport volumineux ne doit pas transiter obligatoirement par `replyDraft` ou dépendre de la taille d'une sortie structurée unique. Si des parties sont produites séparément, identité et révision de la production, ordre, dépendances, complétude, consolidation et relecture globale ; aucune concaténation mécanique se substituant à la cohérence intellectuelle. Si une information manque durant rédaction, reprendre les sources. Ne pas fabriquer une deuxième vérité de document/contrat : état D3 en cours de travail, résultat canonique dans le domaine propriétaire.

Préserver `NoraTurnQualificationSchema` et l'autorité des propriétaires ; adapter les interfaces de production structurée selon les contraintes réelles du SDK/Zod. Les bornes techniques de validation peuvent subsister sur un segment/objet d'enveloppe, mais ne doivent pas tronquer ni plafonner arbitrairement le résultat métier. Préserver la différence entre champ absent (non réévalué) et liste vide (réévaluée sans élément). Un échec de production est visible, partiel ou suspendu, jamais simple succès conversationnel masquant le défaut.

D4 : sauvegarde/révision explicite selon contrat existant, provenance/corrélation/idempotence et versions ; une proposition D3 n'est pas un document enregistré. D5 : proposition de trajectoire, CKI et autorité inchangées. D6 : HumanDecision uniquement selon acte humain requis. D7 : contrat technique inspectable/versionné. D8 : dossier/qualification propriétaire, avis Nora consultatif. Les autres domaines restent des interfaces ; ne pas construire un nouveau moteur d'écriture.

### 9.1 Contrat technique, intégralité et permissions

As-built 06/12/2026, finition. L'appel typé est d'abord enregistré sur la commande du tour. La transaction qui crée la version relit cette admission et la propriété avant d'écrire. Une commande interrompue après cet écrit retrouve le contrat déjà persisté. Le texte précédent décrit le parcours nominal.

As-built 06/12/2026. L'opération de préparation D7 est l'appel `submit_cursor_contract_production`. Studio l'admet après la qualification durable du tour, tant que le tour est possédé, puis matérialise une version. Une intention `d7.prepare_cursor_contract` sans cet appel ne crée pas de contrat. L'investigation n'est ni chargée, ni évaluée, ni sauvegardée pour cette écriture. Le corps vient de la production typée. Studio ajoute ses obligations uniformes de sécurité et de restitution. Lorsqu'un seul contrat est courant, Nora en reçoit l'identité, la version, l'empreinte et le texte intégral. Plusieurs contrats courants sont listés sans être choisis. `contractPreparationAdmitted` reste une lecture historique et n'est plus la porte d'admission. Le paragraphe du 05/12/2026 qui disait que l'outil ne crée pas le contrat est historique pour cette responsabilité. Un document interne reste une intention D4. READY n'est pas une étape du parcours. Le dispatch reste soumis à la décision humaine et aux contrôles du point d'effet. Une source consultée n'est pas devenue une dépendance d'exécution.

Préparer un contrat sur demande sémantique positive, GO de préparation ou mandat correctif existant exact et borné (A03–A05). Une négation, une hypothèse ou une simple explication n'autorise ni production métier mutative ni dispatch. Un brouillon correctif peut être proposé dans un mandat existant réellement vérifié, jamais par marqueur textuel seul ; nouvelle portée, restrictions, échec répété → requalification. Aucun dispatch automatique. Préserver quatre engagements, six volets, instruction intégrale, risques/exclusions, critères spécifiques, preuves attendues, capacité/permissions/STOP/réversibilité, Git/MCP conditionnels. Le contenu est issu des acquis et du résultat utilisateur, non d'une phrase générique ou de la reprise tronquée du texte conversationnel. Supprimer plafonds arbitraires observés (24 000 caractères d'instruction, 8 critères dérivés, mission 800 chars comme limite de contenu) sans supprimer les protections de transport et de sécurité ; produire réellement plus long lorsque requis et vérifier intégralité. Un aperçu UX n'est jamais le corps transmis.

D6/D7 conservent les interfaces propriétaire, mandat exact, point de dispatch et contrôle de permissions. Git option A : Cursor opère les mutations couvertes par son mandat, D9 lit indépendamment ; aucun publisher code Studio ; ML4 publication documentaire inchangée. Les opérations Git/MCP effectives restent conditionnelles à la mission et aux autorisations. Le conducteur ne peut pas contourner cette frontière.

### 9.2 Suffisance positive et contrat READY

DRAFT peut être inspectable avec limitations, questions ouvertes et état partiel explicites ; READY exige une qualification positive, pas l'absence de blocage renseigné. Revoir le chemin actuel qui peut refuser toute création DRAFT si insuffisant : permettre l'inspection honnête sans rendre exécutable. Pour READY : objectif/résultat compris, questions déterminantes résolues avec provenance utile, sources nécessaires/version/couverture établies, restrictions applicables vérifiées, contradictions matérielles traitées, contrat complet et critères spécifiques, droits/permissions pertinents. Une qualification absente, UNKNOWN/BUDGET_EXHAUSTED, état vide, mauvais travail, source critique manquante ou restriction inconnue ne devient pas READY. Pas de checklist lourde pour les conversations simples.

Conserver la filiation cognitiveWorkId, l'identité/révision et le snapshot compatible au premier socle ; recentrer la readiness sur le contrat propriétaire après audit. La suffisance cognitive n'est pas une décision READY. Relier la preuve applicable à l'identité du travail et à sa révision/checkpoint, au contrat exact (id/version/fingerprint) et aux dépendances matérielles. Le serveur valide positivement cohérence, identité, version, droits et autorité ; un booléen client ou une auto-déclaration Nora ne suffit pas. Réévaluer les dépendances déterminantes à READY, à autorisation et au point d'effet ; pas de retour idempotent READY obsolète. Les lectures et transitions concurrentes doivent être protégées contre un snapshot périmé. Changement matériel → nouvelle qualification et mandat de la nouvelle version si requis. Garder trace de l'ancienne version/autorité sans la réutiliser. Vérifier l'identité exacte des octets UTF-8 de l'instruction inspectée/autorisée/transmise avec empreinte canonique, pas seulement le titre ou un compteur. D6 Oui/Non et D7 dispatch séparés ; Non sans effet. Une panne de vérification signifie non prêt, pas conformité supposée. La qualification cognitive ne vaut pas preuve de réalisation.

## 10. Contrat d'acceptation du lot — références existantes, preuves discriminantes

La matrice suivante **rattache** des scénarios à la couverture existante, elle ne remplace pas les CA/T/Q/PF ni les 99 lignes. Chaque preuve précise ref/worktree/build, scénario, mode, commandes/conditions et résultat/artefact, données fictives/publiques, limites et verdict. Utiliser fixtures uniquement pour propriétés déterministes ; démontrer les comportements cognitifs en DEV LIVE (pas simulateur), et les interactions utiles en BROWSER. Les seuils de reproduction d'un test (ex. >24k chars) éprouvent une limite historique, pas un plafond fonctionnel. Préserver les preuves antérieures tant que la frontière n'a pas changé ; rejouer selon impact.

| Exigences existantes | Scénarios et oracles du macro-lot de transformation |
|---|---|
| A01–A02, A12, CA-01 | Demande simple utile, pas de délégation ou recherche artificielle ; demande complexe, paraphrases/négations, allocation réellement différenciée et évolution selon besoin ; usage réel et incertitude explicite. Frontière technique réelle → reprise admissible ou restitution honnête, sans question synthétique ni réinitialisation du budget global. |
| A03–A05, D01–D02 | Préparation positive, hypothèse/négation/explication sans préparation indue ; brouillon correctif uniquement avec mandat vérifié ; changement de portée non couvert → requalification. |
| A06–A10, B01–B05, CA-02/03 selon contrat | Plusieurs sources longues D4/Git/historique et rapport D8 selon scope, questions apparues tardivement, renvois, lecture utile et plages, contradiction et nouvelle version/révocation ; pas de lecture inventée, état de couverture exact, conclusions révisées. |
| A11–A12, C05–C08 | Deux travaux distincts dans une préparation ; même travail sur plusieurs invocations/tours lorsque nécessaire ; interruption, fermeture/reconnexion et redémarrage effectif serveur ; perte d'ownership/concurrence, ancienne génération refusée ; reprise sans perte d'acquis ni effet rejoué ; budget global épuisé → suspension explicite. |
| B06–B09 | WEB public LIVE au sein du travail Nora avec recherche et lecture effective ; injection, URL/destination interdite, DNS/redirect, timeout/flux bornés, données privées fictives interdites au point de sortie, aucun secret dans les traces ; pas de validation sur simple appel direct B1. |
| C01–C08 | Événements réels observés pendant travail, nature et source versionnée, dégradation, ordre, reconnect et isolation deux Pilotes ; aucune progression fictive ni trace privée ; réponse simple sans suractivité. |
| D01–D08, CA-04 | Document D4 simple et long ; contrat spécifique >24 000 caractères lorsque scénario le justifie et >8 critères utiles, tous présents ; exactitude inspecté/autorisé/transmis, échec de production visible, reprise et version sans doublon ; DRAFT partiel inspectable, état vide/épuisé/mauvais travail/source critique/révocation/contradiction → READY refusé ; requalification d'un READY matériellement changé. |
| D09–D12, E/G/F selon impact | Préserver Oui/Non (Non sans effet), autorité, refus, isolation et interfaces de dispatch/qualification ; Git A et pas de publication non autorisée ; avis Nora sur dossier exact sans prétendre chaîne terminale autonome. |
| H/I, CA/T/Q/PF applicables | Parcours fonctionnels sas/projet/document/contrat/bilan, accès lecture intégrale, retour conversationnel, usage DEV isolé, tests PG/API concurrence et reprise sans migration, TypeScript/ESLint/build, suite propriétaire et ML1–ML4 selon blast radius. Pas de revendication F2 ni R6 globale. |

Ajouter les preuves du Runner nominal sans relance intellectuelle imposée, admission cumulative et réserve de restitution, récupération terminale sans nouvelle génération, isolation parent/enfants et modèle distinct, concurrence/annulation, accounting sans doublon et comparaison mono-agent/délégation à qualité comparable. Vérifier ponctuellement la viabilité du socle mono-agent (2–3 demandes LIVE DEV sous GO distinct), puis construire la délégation ; réserver la comparaison et la qualification cognitive intégrée à la cible suffisamment complète en fin de macro-lot ; distinguer SDK réel sous transport substitué, DB, navigateur et LIVE sous GO dédié. Retrait effectif des mécanismes remplacés à prouver. Vérifier les sous-critères et IDs CA/T/Q/PF exacts avec le contrat canonique avant exécution ; les regroupements ci-dessus ne modifient aucun oracle. Inclure le cas de production tardivement contradictoire, permissions retirées avant effet, impossibilité de lire et sécurité de l'auto-session DEV (écoute restreinte effective, auth normale ailleurs). Les tests LIVE en DEV exigent configuration réellement isolée et autorisations techniques explicites en vigueur ; aucune mutation GitHub REAL, MCP mutatif, données privées WEB, dispatch sur dépôt réel ou coût hors mandat induits. Si précondition absente, preuve NOT RUN/BLOCKED honnête et STOP sur effet concerné. Le test ne doit pas injecter manuellement un résultat pour masquer une étape produit manquante.

## 11. Blast radius, dette et conditions de sortie

| Surface | Risque / garde-fou / exit |
|---|---|
| D3 / SDK / API | Multiplication de runs et coûts, modèle non vérifié, attente HTTP, incompatibilité SDK/Zod ; contrôler consommation globale, lifecycle serveur, sortie stable, mesure et test simple/complexe. Vérifier la divergence de type toolAllowlist observée et compiler. |
| D3 / PostgreSQL | Collision, données perdues, snapshots anciens, migration ; version/fencing, sauvegarde/restauration DEV, migration non destructive, tests PG concurrence et reprise. Retirer ancienne autorité, exit de toute compatibilité transitoire. |
| D4/D5 | Contexte tronqué, doublons, mauvais projet, dérive capitalisation/CKI ; garder droits/provenance/corrélation propriétaires et régression. |
| D6/D7 | READY faux, ancienne autorisation, contrat incohérent, effet non permis ; bloquer par défaut si preuve/identité/permission manque, requalifier et vérifier au dispatch ; ne pas élargir permissions. |
| WEB / D8 / D9 / logs | Exfiltration, source hostile, lecture hors scope ; contrôle au point de sortie, confinement et minimisation, droits et actualité vérifiés ; pas de nouvel usage exposé avant preuve P0. |
| UX | Fausses activités ou faux succès, perte de lecture intégrale ; conserver parcours actuels, état honnête et relecture BROWSER. F2 non acquis, reste à sa recette. |
| Docs / Git | Sources candidates divergentes, 97 DIRTY et réserves historiques ; réconciliation ciblée sans écraser, pas de rebase/merge/push projet. As-built, architecture et registre mis à jour dans la même livraison selon faits et preuves. |

Exit du lot : résultat Pilote §2 effectivement éprouvé en DEV LIVE et interfaces BROWSER utiles, sécurité P0 du périmètre, aucune régression bloquante, preuves et réserves renseignées par exigence dans le registre unique, intégrité code/docs, limitation et dette résiduelle avec propriétaire et exit. **Les preuves non disponibles demeurent PARTIAL/NOT RUN/BLOCKED ; pas de promotion de statut par présence de fichiers.** Ne pas prétendre clôture ML5 ou acceptation de l'utilisateur. La délégation consomme le socle mono-agent reçu techniquement, avec vérification ponctuelle de viabilité et réserves maîtrisées sur la même lignée ; preuves et contrat de sortie restent réutilisables. Aucun chemin ancien concurrent permanent : inventorier consommateurs, prouver équivalence, retirer branches/écritures redondantes et synchroniser as-built dans la livraison. Aucun retrait avant protection équivalente et gate.

## 12. Préparation du prochain mandat Cursor

Macro-lot unique ML5 « conduite cognitive autonome et délégation adaptative », vérification cognitive LIVE ponctuelle du socle, puis construction de la délégation, convergence des responsabilités Nora/Studio et des domaines D1–D9, allocation adaptative, continuité et simplification, et enfin comparaison et qualification intégrée de la cible. [Arbitrage de pilotage §5](../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md). La décision du 04/12 autorise l'alignement documentaire seulement ; **NO BUILD GO**. Le mandat distinct devra être instancié depuis le routing guide et le template Git SFIA v2.6 applicables. Profil à justifier par blast radius, sécurité, ressources, reprise et D7 ; ne pas déduire un mandat d'un GO historique.

Avant changement, vérifier repo, branche, HEAD/base, statut local réel, staged/unstaged/untracked, code servi, lane/DB, lockfile et SDK installé, interfaces/consommateurs et tests réellement touchés. STOP divergence, pivot de persistance, migration, autorité, sécurité, politique de ressources non couverte ou risque P0 non maîtrisé. Pas de reset/stash/nettoyage destructif. Préflight et intégration dans le macro-lot ; preuve SDK/frontière sous transport substitué, PG, BROWSER et LIVE seulement si GO distinct. Préserver qualité et intégralité, droits, filiation et reprise ; aucun fallback silencieux. Contrat d'efficience v2.0 applicable, Roadmap source vivante.

Review Pack complet mono-cycle et Review Handoff selon SFIA v2.6 ; SHA, relecture distante, preuves et réserves ; synchroniser architecture, as-built, registre et tests selon faits dans la même livraison. Publication projet distincte sous mandat borné ; aucun GO PR/merge/promotion. État local NON OBSERVÉ. **VALIDATED IN CONTENT / DOCUMENTED CANDIDATE / EXECUTABILITY AND BEHAVIOR PROOF PENDING / NO BUILD GO.**

Les sections as-built suivantes sont des constats historiques inchangés, pas une preuve de conformité de la cible.

## As-built C15 (implémentation locale — 2026-11-24)

| Élément | Fait |
|---|---|
| Persistance | Tables `cognitive_works` + `cognitive_work_checkpoints` (mig 020) — vérité D3 active |
| Conducteur | `cognitive-conductor.ts` multi-segments + enveloppe globale |
| READY | Suffisance positive (intention, résultat, sources CONSULTED/VERIFIED, questions déterminantes) |
| Journal sources | Couverture non monotone (dégradation autorisée) |
| Contrat | Suppression plafonds 24k / 8 critères dans `draftBodyFromInvestigation` |
| WEB P0 | `web-egress-guard.ts` DNS + lecture bornée par flux |
| Legacy snapshot | Lecture compat uniquement ; écriture miroir seulement si `SFIA_COGNITIVE_LEGACY_MIRROR=1` |
| Preuves | units C15 + PG CAS/deux travaux ; LIVE complet lot 1 PARTIAL |


## As-built C16 — raccordement fonctionnel

| Champ | Valeur |
|---|---|
| Date | 24 novembre 2026 |
| Cycle | ML5 C16 Critical |
| HEAD baseline | `6cf33e9923796974b9ee540a9c6ff27110342950` DIRTY |
| Entrée produit | `runNoraCognitiveTurn` (service conversation, intent-conduction, qualification D8 avec préparation) |
| Conducteur | `runCognitiveConductor` — multi-segments ; `SEGMENT_INVOCATION_LIMIT` → SUSPENDED (plus de faux COMPLETE) |
| Ownership | claim refuse lease actif ; reclaim après expiry avec bump de révision + checkpoint CLAIM |
| READY | suffisance positive (réponse étayée, sources non dégradées) ; requalification même si statut READY ; legacy snapshot non autoritaire |
| DRAFT | préparable incomplet ; critères sans `slice(0,8)` ; instruction préférentiellement dédiée |
| WEB | DNS + `fetchPublicHttpsPinned` + timeout jusqu'à fin de lecture bornée |
| Preuves | units C16 5 PASS ; PG ownership 5 PASS ; units connexes 33 PASS (bundle ciblé) |
| Réserves | LIVE E2E product path (Next :3100) non rejoué dans C16 ; boot resume serveur non démontré bout-en-bout ; production documentaire multi-segments D4 PARTIAL |

Aucun nouvel arbitrage B/C/C. Aucune release.

## As-built ML5 R5 — frontière production documentaire (2026-11-26)

| Champ | Valeur |
|---|---|
| Date | 26 novembre 2026 |
| Cycle | ML5 R5 / Cycle 8 INC Critical — DEV qualification only |
| Principe | Continuité cognitive ≠ continuité de production documentaire |
| Frontière | `resolveDocumentaryProductionBoundary` — REVISE/CREATE après DOCUMENT COMPLETE/PARTIAL/FAILED → `startNew` + merge SUPERSEDE avec `prevDoc=""` ; mid-work IN_PROGRESS reste APPEND |
| C20 | Ne pas écraser une proposition REVISE Nora par une consolidation APPEND provenant d'une production antérieure (`DOCUMENTARY_PRODUCTION_NEW:*`) |
| Visionneuse | Objet `pendingProposal` unique ; badge Candidate seulement si `viewer.markdown === pendingProposal.contentMarkdown` |
| Activité | GROUP_META sans descriptions N1 redondantes ; compare projeté si outil réellement exécuté |
| Preuves DEV | unit boundary + viewer ; PG LIVE create→revise→conserve ; Playwright DOC-BOUNDARY + DOC-VIEWER + SAS-ANIM |
| RECETTE | **inchangée** (`e012401f` / `KotrF7y02wbZN79HDsjAb`) — aucun cutover |
| Verdict local | Correctif + preuves navigateur DEV — **GO Morris requis** avant RECETTE |

Aucune release. Aucune migration. Aucune refonte du conducteur.
