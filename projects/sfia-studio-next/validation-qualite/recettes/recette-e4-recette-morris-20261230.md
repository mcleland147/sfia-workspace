# Recette Morris — E4 RECETTE

Date : 30/12/2026.
Lane : RECETTE `http://127.0.0.1:3200`.
Candidat : `34245c95ab17191d905aad7fa16697aef9cca7d7`.
NO RELEASE. R01–R07 déclarés satisfaisants par Morris. R08 reporté, non exécuté.

Utiliser un profil navigateur distinct de DEV. Réserve cookies same-host.

Ne pas transmettre de secret.

## R01 — Connexion D1 et portefeuille

Se connecter avec GitHub.
Vérifier login, avatar, portefeuille et projets existants.

## R02 — Autorisation de sfia-studio-recette

Ouvrir Paramètres / Intégrations.
L'état attendu avant reconnexion est `REQUIRES_REAUTH`, pas `CONNECTED`.
Lancer `Connecter GitHub` et autoriser `sfia-studio-recette`.

## R03 — Installation et sélection des dépôts

Installer l'App si besoin.
Sélectionner les dépôts sur GitHub.
Le `installation_id` navigateur ne vaut pas autorité.

## R04 — Découverte exacte

Vérifier que seuls les dépôts réellement autorisés apparaissent.
Aucun faux `CONNECTED`.

## R05 — Retrait / réajout et retour automatique

Retirer puis réajouter un dépôt dans GitHub.
Vérifier le retour automatique dans Studio et l'inventaire actualisé.
Le bouton `Actualiser les accès` reste disponible.
Le bouton `Plus tard` est absent.

## R06 — Déconnexion D9 sans perte D1

Déconnecter GitHub dans Studio.
Vérifier que la session Studio D1 reste active.
Reconnecter D9 sans réinstaller si l'installation existe encore.

## R07 — Lecture Git et liens historiques

Ouvrir un projet déjà rattaché.
Vérifier la lecture Git autorisée et la conservation des liens historiques.
Aucune écriture Git REAL sans mandat.

## R08 — Isolation de deux comptes

Répéter R01–R04 avec le second compte sur la même instance.
Corréler ensuite les identités, PilotId, sessions et grants locaux.
La persistance DEV du second compte restait NON OBSERVÉE ; cette corrélation RECETTE est à faire pendant cette recette.

## Hors recette

Pas d'acceptation finale E4.
Pas d'intégration Git.
Pas de release.
