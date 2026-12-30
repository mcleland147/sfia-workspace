# Point de situation — Modernisation du parc vers Windows 11

## Objet et état général

Le projet vise la modernisation de **120 postes actuellement sous Windows 10** et leur migration progressive vers **Windows 11 Entreprise**. Le démarrage du déploiement est envisagé au **premier trimestre 2027**.

Le cadrage et plusieurs analyses ont été réalisés, mais le projet n’est pas prêt à lancer son pilote : l’inventaire disponible est déclaratif, la compatibilité n’a pas été validée poste par poste, les 12 postes pilotes ne sont pas désignés et les critères mesurables de réussite et d’arrêt restent à définir.

Les éléments ci-dessous distinguent les données rapportées, les orientations de travail et les sujets encore ouverts. Ils ne constituent pas une décision de migration, de remplacement ou de généralisation.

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

En conséquence :

- Les **8 Go de mémoire** mentionnés dans le cadrage sont une cible interne éventuelle de confort, pas le minimum mémoire officiel rapporté.
- Un **TPM 1.2 ne satisfait pas** au critère TPM 2.0 rapporté.
- Une référence de processeur ne peut pas être considérée comme prise en charge sur la seule base de son architecture ou de son fabricant : sa référence exacte doit être vérifiée dans la liste applicable.
- Pour chaque poste, il reste à confirmer la configuration réelle, dont le processeur, le TPM, UEFI et Secure Boot, la mémoire, le stockage et l’espace disponible, les graphiques, les pilotes et l’écran.
- Les applications, périphériques et outils de gestion et de sécurité doivent aussi être évalués dans le contexte de Windows 11 Entreprise et de la version retenue.

L’analyse précédente a considéré les groupes A et D1 comme candidats à une vérification approfondie et B comme potentiellement reconfigurable. Ces pistes ne préjugent pas du résultat de la qualification complète. Les groupes C et D2 justifient d’étudier un remplacement, mais ne constituent pas une décision de remplacement.

## Version cible envisagée

**Windows 11 Entreprise, version 26H2** a été recommandée conditionnellement comme cible provisoire pour le déploiement envisagé au T1 2027. Cette recommandation s’appuyait sur l’analyse antérieure des informations Microsoft relatives aux versions disponibles et à leurs échéances de support. Ce n’est pas une version arrêtée ni une validation de compatibilité du parc.

Avant le pilote, il faudra reconfirmer la disponibilité et le support de la version, ses problèmes connus et éventuelles suspensions de mise à niveau, ainsi que la compatibilité des postes et de l’environnement logiciel. Les informations de version et de support évoluent : la recommandation antérieure doit être vérifiée à nouveau au moment de préparer le déploiement.

## Déploiement progressif et suivi

Une progression par étapes a été recommandée à titre conditionnel :

1. **Pilote de 12 postes**, sélectionnés après qualification et représentatifs des matériels et usages visés.
2. **Vague de validation élargie**, dimensionnée à partir des résultats du pilote.
3. **Généralisation progressive**, uniquement après examen des résultats et décision de poursuivre.

Les critères de passage, les seuils d’arrêt, les responsables de leur examen et les conditions de reprise restent à définir. Le suivi devrait couvrir au minimum la réussite de l’installation, le fonctionnement des applications et périphériques critiques, les incidents de support, l’expérience utilisateur, la protection des données et la possibilité de retour arrière.

Parmi les mécanismes Microsoft évoqués dans les échanges figurent les anneaux de déploiement, les stratégies de mise à jour de fonctionnalités, les rapports Windows Update for Business et, si l’organisation l’utilise, Windows Autopatch. Leur pertinence dépend de l’outil qui administre actuellement le parc, des licences et fonctions disponibles et de la configuration du reporting. L’usage d’Intune, d’Autopatch ou d’un autre outil n’est pas confirmé. Les possibilités de pause et de suivi décrites précédemment doivent être vérifiées dans l’environnement réel avant d’en faire des critères opérationnels.

Une trajectoire **cadrage → validation qualité → déploiement release** a également été proposée. Elle demeure une proposition : elle n’a pas été formellement retenue et aucun cycle de travail n’est actuellement ouvert.

## Postes restant sous Windows 10 et couverture de sécurité

Le support standard de Windows 10 a pris fin le **14 octobre 2025**, selon l’analyse Microsoft précédemment rapportée. Pour les appareils qui ne pourront pas migrer ou être remplacés à temps, le programme commercial **Extended Security Updates (ESU)** a été identifié comme une possibilité de couverture transitoire. Les ESU rapportées concernent les mises à jour de sécurité critiques et importantes et ne remplacent pas le support complet de Windows.

Les échanges antérieurs ont indiqué des échéances ESU en octobre 2026, octobre 2027 et octobre 2028 pour les années successives, et ont signalé que l’accès au programme dépend notamment de l’édition et de la version installées, de l’inscription, des licences et de l’activation par appareil. Ces modalités, échéances détaillées, prix et conditions d’éligibilité doivent être reconfirmés auprès des informations Microsoft applicables à l’organisation avant budgétisation ou mise en œuvre.

Il faut déterminer quels postes resteront sous Windows 10 pendant les vagues, vérifier leur édition et leur version, établir leur éligibilité réelle et fixer une date de migration ou de retrait pour chacun. Le nombre de postes à couvrir n’est pas connu.

## Points à clarifier avant le pilote

1. **Qualification du parc :** quelles références et caractéristiques seront vérifiées pour chaque poste, selon quelle méthode et avec quelles preuves ?
2. **Composition du pilote :** quels seront les 12 postes, une fois le parc qualifié, et quels matériels, usages et applications devront y être représentés ?
3. **Réussite et arrêt :** quels indicateurs, seuils mesurables, responsables d’examen et conditions de reprise détermineront le passage à la vague suivante ou l’arrêt ?
4. **Sécurité opérationnelle :** comment seront confirmés les sauvegardes, la protection des données, les clés de récupération nécessaires et la procédure de retour arrière ?
5. **Gestion et suivi :** quel outil administre les appareils et les mises à jour, quelles licences et fonctions de reporting sont disponibles, et comment les résultats seront-ils suivis ?
6. **Environnement logiciel :** quelles applications, quels périphériques, pilotes et outils de sécurité ou de gestion doivent être validés avant le pilote ?
7. **Moyens :** les enveloppes rapportées de **65 000 EUR** pour le projet et **8 000 EUR** pour le pilote sont déclaratives. Leur confirmation, ainsi que les ressources de support, reste à établir.
8. **Windows 10 résiduel :** combien de postes resteront concernés, quelles éditions et versions exécutent-ils, et quelle couverture éventuelle est admissible pour chacun ?
9. **Version cible :** 26H2 restera-t-elle adaptée au moment de préparer le pilote, après vérification de sa disponibilité, de son support, de ses problèmes connus et de la compatibilité ?

## Sources et limites de cette synthèse

Cette synthèse consolide les échanges du projet, notamment le relevé d’inventaire initial, la note de cadrage, le relevé complémentaire des 16 postes du groupe D, ainsi que les analyses antérieures des informations Microsoft sur les exigences de Windows 11, les versions et leur support, les ESU et le déploiement par vagues.

Les documents d’inventaire et de cadrage ont été décrits comme déclaratifs ; ils n’établissent pas une validation technique des machines. Les analyses Microsoft sont reprises de travaux antérieurs et ne sont pas présentées comme des vérifications renouvelées dans cette synthèse. Les références Microsoft doivent être reconsultées pour confirmer les informations susceptibles d’avoir évolué avant le pilote.

Aucune sélection des 12 postes, décision de remplacement, confirmation de budget, rétention formelle de trajectoire ou décision de généralisation n’est établie par ce document.