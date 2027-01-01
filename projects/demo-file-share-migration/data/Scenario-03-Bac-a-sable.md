# Description provisoire du bac à sable — scénario 03

## Frontière impérative

Projet de démonstration. Serveurs, comptes, groupes, partages, volumes et application sont fictifs. Aucun domaine AD, serveur Windows, partage SMB ni laboratoire Windows n'est fourni ou attesté à ce stade. Aucune connexion réseau aux noms fictifs, aucune modification de répertoire système, d'ACL réelles, de domaine ou de service distant.

## Ressources et référentiels

- SFIA Studio pour le pilotage ; dépôt existant sfia-workspace pour les futures productions, uniquement après autorisation.
- Trois CSV UTF-8 séparés par des points-virgules : inventaire, manifeste et matrice des droits ; une fiche de dépendance.
- 120 utilisateurs fictifs. Les effectifs cités par groupe sont indicatifs et peuvent se chevaucher ; ils ne constituent pas une liste de comptes. Les identités de la matrice représentent des cas de test. Toutes les identités humaines spécialisées relèvent aussi du groupe Commun ; les comptes applicatifs en sont exclus.
- Les volumes sont exprimés en Go décimaux : 2 000 Go, soit 2 To logiques théoriques. Les capacités des serveurs sources sont répétées pour chaque partage dans l'inventaire : ne pas les additionner par ligne. La cible de 4 000 Go est une hypothèse, à vérifier dans la conception.
- Les quatre partages source totalisent 555 000 fichiers théoriques. Les lignes Cible répliquent les volumes attendus et ne constituent pas un volume supplémentaire.
- Aucun de ces fichiers théoriques n'est fourni. Le manifeste propose un petit jeu de 44 fichiers à construire lors de la réalisation autorisée ; les dossiers vides ne sont pas inclus dans ce compte. Les formats binaires et cas particuliers ne doivent être déclarés réellement exercés que s'ils sont effectivement générés et testés.

## Environnement envisagé

Un workspace d'exécution isolé avec répertoires locaux distincts **source**, **cible**, **preuves** et **journaux**. Les chemins locaux remplacent les UNC fictifs lors des tests. La disponibilité d'un interpréteur PowerShell et/ou d'une plateforme Windows est à constater au moment de la préparation de l'exécution ; elle n'est pas présumée. Ne pas installer ni provisionner de laboratoire, compte ou licence sans mandat.

## Qualification des preuves

| Test | Nature attendue |
|---|---|
| Génération des petits fichiers fictifs et copie locale | Exécutable si outils et workspace disponibles |
| Liste des fichiers, empreintes SHA-256, tailles et erreurs contrôlées | Exécutable sur les copies locales |
| Préservation des permissions SMB et NTFS / appartenance AD | Modélisable via la matrice ; preuve native uniquement si laboratoire Windows/AD/SMB isolé et autorisé |
| Chemins longs et fichiers verrouillés | Comportement dépendant de l'environnement ; résultat à qualifier |
| Débit réel, durée de transfert de 2 To, coupure réelle | Estimation/scénario seulement |
| Lecture du référentiel applicatif, bascule/retour de configuration | Test local possible ; ne prouve pas une application métier réelle |

Les règles de migration, les vagues, les fenêtres d'indisponibilité, les critères définitifs et le retour arrière restent à concevoir avec Nora et à valider par le Pilote. Ne pas confondre résultats fictifs et vérifications effectivement exécutées.
