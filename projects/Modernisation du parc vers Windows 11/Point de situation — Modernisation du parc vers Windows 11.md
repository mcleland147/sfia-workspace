# Point de situation — Modernisation du parc vers Windows 11

## Objet et état général

Le projet vise la modernisation de **120 postes actuellement sous Windows 10** et leur migration progressive vers **Windows 11 Entreprise**. Le démarrage du déploiement est envisagé au **premier trimestre 2027** ; les 120 postes ne devraient probablement pas être migrés en même temps.

Le cadrage et plusieurs analyses ont été réalisés. Les postes sont enrôlés et Entra-joined ; selon les précisions du Pilote, leurs informations système, matérielles et logicielles remontent directement et sont à jour. La compatibilité Windows 11 n’a toutefois pas encore été validée poste par poste, les 12 postes pilotes ne sont pas désignés et les critères détaillés d’évaluation restent à appliquer aux données remontées.

Les éléments ci-dessous distinguent les données rapportées, les orientations de travail, les propositions du Pilote et les sujets encore ouverts. Ils ne constituent pas une décision de migration, de remplacement ou de généralisation.

## Répartition provisoire des 120 postes

| Orientation de travail | Nombre | Groupes concernés | Lecture actuelle |
|---|---:|---|---|
| Migration à vérifier | **58** | A : 48 Intel Core i5-10500 ; D1 : 10 AMD Ryzen 5 PRO 4650G | Caractéristiques rapportées favorables sur plusieurs critères. Compatibilité complète et état réel des machines à confirmer. |
| Reconfiguration, puis migration à vérifier | **32** | B : 32 Intel Core i5-8500 | TPM 2.0 et Secure Boot déclarés disponibles mais désactivés. Vérifier qu’ils peuvent être activés et que la configuration est opérationnelle. |
| Remplacement à étudier | **30** | C : 24 Intel Core i5-6500 ; D2 : 6 AMD Ryzen 5 1600 | Plusieurs obstacles sont rapportés, notamment la prise en charge du processeur pour C et D2 et, pour C, le TPM 1.2 et le démarrage hérité. Étudier les possibilités propres aux modèles avant toute décision. |
| **Total** | **120** | A, B, C, D1 et D2 | Classement provisoire établi à partir des relevés disponibles. |

Ces catégories ne sont ni des verdicts de compatibilité ni une décision d’achat. Les relevés n’ont pas été validés machine par machine. Les références exactes, les capacités des matériels et plusieurs exigences ne sont pas encore confirmées.

## Exigences matérielles et qualification

L’analyse antérieure de la documentation officielle Microsoft a rapporté, pour Windows 11, notamment les exigences suivantes : **4 Go de mémoire au minimum**, **TPM 2.0**, un micrologiciel **UEFI** avec prise en charge de **Secure Boot**, et un processeur compatible figurant dans la liste Microsoft applicable. Elle a également relevé des critères concernant le stockage, les graphiques et l’écran.

Le Pilote indique que l’inventaire des postes enrôlés et Entra-joined remonte des informations système, matérielles et logicielles à jour. Le travail restant porte sur l’application des critères Windows 11 aux informations disponibles et sur l’examen des éventuels cas particuliers, et non sur la recherche d’une autre source générale d’inventaire.

En conséquence :

- Les **8 Go de mémoire** mentionnés dans le cadrage sont une cible interne éventuelle de confort, pas le minimum mémoire officiel rapporté.
- Un **TPM 1.2 ne satisfait pas** au critère TPM 2.0 rapporté.
- Une référence de processeur ne peut pas être considérée comme prise en charge sur la seule base de son architecture ou de son fabricant : sa référence exacte doit être vérifiée dans la liste applicable.
- Pour chaque poste, la qualification doit exploiter les données remontées afin d’établir la configuration pertinente, dont le processeur, le TPM, UEFI et Secure Boot, la mémoire, le stockage et l’espace disponible, les graphiques, les pilotes et l’écran ; les exceptions éventuelles seront examinées au cas par cas.
- Les applications, périphériques et outils de gestion et de sécurité doivent aussi être évalués dans le contexte de Windows 11 Entreprise et de la version retenue.

L’analyse précédente a considéré les groupes A et D1 comme candidats à une vérification approfondie et B comme potentiellement reconfigurable. Ces pistes ne préjugent pas du résultat de la qualification complète. Les groupes C et D2 justifient d’étudier un remplacement, mais ne constituent pas une décision de remplacement.

## Version cible envisagée

**Windows 11 Entreprise, version 26H2** a été recommandée conditionnellement comme cible provisoire pour le déploiement envisagé au T1 2027. Cette recommandation s’appuyait sur l’analyse antérieure des informations Microsoft relatives aux versions disponibles et à leurs échéances de support. Ce n’est pas une version arrêtée ni une validation de compatibilité du parc.

Avant le pilote, il faudra reconfirmer la disponibilité et le support de la version, ses problèmes connus et éventuelles suspensions de mise à niveau, ainsi que la compatibilité des postes et de l’environnement logiciel. Les informations de version et de support évoluent : la recommandation antérieure doit être vérifiée à nouveau au moment de préparer le déploiement.

## Pilote, déploiement progressif et suivi

Une progression par étapes a été recommandée à titre conditionnel :

1. **Pilote de 12 postes**, après qualification et pour la population d’utilisateurs sédentaires aux profils déjà identifiés.
2. **Vague de validation élargie**, dimensionnée à partir des résultats du pilote.
3. **Généralisation progressive**, uniquement après examen des résultats et décision de poursuivre.

La population du pilote est donc précisée, mais les 12 postes eux-mêmes restent à sélectionner après qualification. Les critères ci-dessous sont des orientations proposées pour apprécier le pilote ; ils ne constituent pas une autorisation de passer à la vague suivante.

### Population, applications et périphériques du pilote

Les 12 postes visent des **utilisateurs sédentaires** dont les profils sont déjà identifiés. Les usages signalés comprennent le pack **Office**, déployé via la LGPO, ainsi qu’**AutoCAD** et **SketchUp**, déployés via les profils concernés. Le Pilote indique que les applications redescendent généralement lorsque le poste détecte le profil. Pendant le pilote, il faudra s’assurer que le profil s’applique correctement et vérifier le déploiement ainsi que le fonctionnement des applications après migration ; leur compatibilité avec Windows 11 reste à valider.

Les périphériques concernés sont décrits comme standards — clavier, souris et écran — et plug and play. Aucun périphérique spécifique n’a été identifié comme devant être représenté dans le pilote.

### Réussite et conditions d’arrêt

Le Pilote propose comme repère de réussite **au moins 9 postes migrés sur 12**. Pour les postes qui resteraient non migrés, les causes devraient être principalement opérationnelles — par exemple absence de l’utilisateur ou rendez-vous non programmé — plutôt que des anomalies techniques de configuration, de master ou liées à la migration. En l’absence de problème technique, le Pilote estime qu’il serait possible d’avancer, puis de traiter les postes restants dans un lot résiduel. Ce repère doit être complété par l’examen de la qualité des migrations ; il ne vaut pas à lui seul décision de poursuivre.

Le principe d’arrêt décrit par le Pilote est le suivant : si une anomalie bloquante liée à la migration Windows 11 est avérée, tout le déploiement est mis en standby. Une exception pourra être évaluée lorsqu’un problème est limité à un seul poste, non reproductible sur les autres et sans risque identifié ; cette appréciation n’entraîne pas de reprise automatique.

Si un bug est avéré et que son lien avec l’enrôlement du poste ou avec Windows 11 est identifié et confirmé, une procédure de rollback devra être proposée et les postes déjà migrés susceptibles d’être concernés devront être examinés. Le remède — recherche d’un correctif ou rollback plus large — dépendra notamment de l’étendue du problème et de l’avancement du déploiement. Les proportions de **5–10 %** et **30–40 %** de parc migré évoquées pour illustrer ces choix sont **indicatives**, pas des seuils de décision ; elles seront affinées avec la direction si un cas concret survient. La reprise des vagues pourra être envisagée lorsqu’un patch ou un contournement rend le problème non bloquant. Une vague de tests antérieure a été signalée comme élément de contexte, sans dispenser d’évaluer une anomalie éventuelle.

Les critères opérationnels détaillés — indicateurs complémentaires, responsables d’examen, modalités de rollback et constats permettant d’établir qu’un problème n’est plus bloquant — restent à définir ou à préciser avant le pilote ou si un cas concret survient. Le suivi devrait couvrir au minimum la réussite de l’installation, le fonctionnement des applications et périphériques critiques, les incidents de support, l’expérience utilisateur, la protection des données et la possibilité de retour arrière.

### Outils de déploiement et de suivi

Parmi les mécanismes Microsoft évoqués figurent les anneaux de déploiement, les stratégies de mise à jour de fonctionnalités, les rapports Windows Update for Business et, si l’organisation l’utilise, Windows Autopatch. Leur pertinence dépend de l’outil qui administre actuellement le parc, des licences et fonctions disponibles et de la configuration du reporting. L’usage d’Intune, d’Autopatch ou d’un autre outil n’est pas confirmé. Les possibilités de pause et de suivi décrites précédemment doivent être vérifiées dans l’environnement réel avant d’en faire des critères opérationnels.

Une trajectoire **cadrage → validation qualité → déploiement release** a également été proposée. Elle demeure une proposition : elle n’a pas été formellement retenue et aucun cycle de travail n’est actuellement ouvert.

## Postes restant sous Windows 10 et couverture de sécurité

Le support standard de Windows 10 a pris fin le **14 octobre 2025**, selon l’analyse Microsoft précédemment rapportée. Pour les appareils qui ne pourront pas migrer ou être remplacés à temps, le programme commercial **Extended Security Updates (ESU)** a été identifié comme une possibilité de couverture transitoire. Les ESU rapportées concernent les mises à jour de sécurité critiques et importantes et ne remplacent pas le support complet de Windows.

Les échanges antérieurs ont indiqué des échéances ESU en octobre 2026, octobre 2027 et octobre 2028 pour les années successives, et ont signalé que l’accès au programme dépend notamment de l’édition et de la version installées, de l’inscription, des licences et de l’activation par appareil. Ces modalités, échéances détaillées, prix et conditions d’éligibilité doivent être reconfirmés auprès des informations Microsoft applicables à l’organisation avant budgétisation ou mise en œuvre.

Il faut déterminer quels postes resteront sous Windows 10 pendant les vagues, vérifier leur édition et leur version, établir leur éligibilité réelle et fixer une date de migration ou de retrait pour chacun. Le nombre de postes à couvrir n’est pas connu.

## Points à clarifier avant le pilote

Les neuf points recensés restent le fil conducteur de préparation. Plusieurs ont été précisés dans les échanges ; « clarifié » ci-dessous signifie que le principe ou la population est compris, pas que le pilote est prêt ni que tous les contrôles opérationnels sont achevés.

1. **Qualification du parc — source clarifiée, qualification à réaliser :** les postes enrôlés et Entra-joined remontent des informations système, matérielles et logicielles à jour. Il reste à appliquer les critères Windows 11 aux données disponibles pour qualifier chaque poste et à examiner les exceptions éventuelles ; il ne reste pas à rechercher une autre source générale d’inventaire.
2. **Composition du pilote — population clarifiée, sélection à faire :** le pilote vise 12 utilisateurs sédentaires aux profils identifiés. Il doit représenter les groupes matériels issus de la qualification. Les applications signalées sont Office, AutoCAD et SketchUp ; les périphériques sont standards et aucun besoin spécifique n’est identifié. Les 12 postes restent à désigner.
3. **Réussite et arrêt — principes précisés, opérationnalisation ouverte :** repère proposé d’au moins 9 migrations sur 12, avec des causes opérationnelles plutôt que techniques pour les postes non migrés ; pause générale en cas d’anomalie bloquante avérée, sous réserve d’évaluer le cas isolé, non reproductible et sans risque identifié ; reprise envisageable après patch ou contournement rendant le problème non bloquant. Les indicateurs complémentaires, la gouvernance d’examen et les modalités détaillées restent à préciser.
4. **Sécurité opérationnelle :** confirmer comment seront assurés les sauvegardes, la protection des données, les clés de récupération nécessaires et la procédure de retour arrière. Pour un bug confirmé lié à l’enrôlement ou à Windows 11, une procédure de rollback devra être proposée ; sa portée dépendra du cas et de l’avancement.
5. **Gestion et suivi :** confirmer quel outil administre les appareils et les mises à jour, quelles licences et fonctions de reporting sont disponibles, et comment les résultats des vagues seront suivis.
6. **Environnement logiciel :** vérifier pendant le pilote l’application des profils et le bon déploiement et fonctionnement d’Office, AutoCAD et SketchUp ; leur compatibilité avec Windows 11 reste à valider. Aucun périphérique spécifique n’est actuellement identifié.
7. **Moyens :** les enveloppes rapportées de **65 000 EUR** pour le projet et **8 000 EUR** pour le pilote sont déclaratives. Leur confirmation, ainsi que les ressources de support, reste à établir.
8. **Windows 10 résiduel :** déterminer combien de postes resteront concernés, quelles éditions et versions ils exécutent, et quelle couverture éventuelle est admissible pour chacun.
9. **Version cible :** vérifier si 26H2 restera adaptée au moment de préparer le pilote, après contrôle de sa disponibilité, de son support, de ses problèmes connus et de la compatibilité.

## Sources et limites de cette synthèse

Cette synthèse consolide les échanges du projet, notamment le relevé d’inventaire initial, la note de cadrage, le relevé complémentaire des 16 postes du groupe D, ainsi que les analyses antérieures des informations Microsoft sur les exigences de Windows 11, les versions et leur support, les ESU et le déploiement par vagues. Les précisions sur Entra, la population du pilote, les applications, les périphériques, le seuil de réussite et les principes d’arrêt et de reprise proviennent des échanges du Pilote.

Les documents d’inventaire et de cadrage ont été décrits comme déclaratifs ; ils n’établissent pas une validation technique des machines. Les analyses Microsoft sont reprises de travaux antérieurs et ne sont pas présentées comme des vérifications renouvelées dans cette synthèse. Les références Microsoft doivent être reconsultées pour confirmer les informations susceptibles d’avoir évolué avant le pilote.

Aucune sélection des 12 postes, décision de remplacement, confirmation de budget, rétention formelle de trajectoire ou décision de généralisation n’est établie par ce document.