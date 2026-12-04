# Requalification ciblée — 4 décembre 2026

Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-EXIT-CORRECTIONS
GO Morris : rejouer l'analyse documentaire et la recherche web, arrêt à 1 USD enregistré, sans Git.
Coût de la préparation de rejeu : 0,0885 USD. Le plafond n'a pas été approché.
Serveur isolé arrêté. DEV et RECETTE inchangés.

Les réponses intégrales de la qualification du matin sont dans `reponses-qualification-cognitive-20261204.md`.
Les réponses intégrales du rejeu sont dans `reponses-requalification-cognitive-20261204.md`.

## Causes

Le second tour du matin n'était pas un dépassement de tours. L'observation `gen_74815e9c` porte `PROVIDER_SCHEMA_OR_OUTPUT`. La qualification structurée a été refusée après trois lectures, et le message ne gardait que les titres.

Le travail OPEN / CONTINUE venait de questions déterminantes encore ouvertes pour le Pilote, alors que la suffisance était SUFFICIENT. Le code marquait toute ouverture CONTINUE.

Sur 25 recherches, 10 ont échoué avec « Connection error ». Le tour web a eu deux générations complètes, 10 recherches puis 5, parce que le probe refaisait l'investigation. Les ouvertures du rejeu ont bien joint les pages (DNS et connexion épinglée), puis le texte a été jeté : le scope de session exige un projet, et cette préparation n'en a pas.

## Corrections

- Une limite technique reprend les extraits déjà lus et ne fabrique pas de qualification.
- Une réponse suffisante qui n'attend que le Pilote reste ouverte, avec l'interruption AWAIT_PILOT.
- Quand un travail est déjà ouvert, le probe ne reçoit pas les outils. Il n'est pas la réponse. S'il échoue, le segment d'investigation a lieu quand même.
- Une requête identique n'est pas renvoyée au fournisseur dans le même tour.
- Les paramètres `utm_` ne séparent plus une URL découverte de l'URL ouverte.
- Une redirection vers le même site est suivie une fois, après un nouveau contrôle d'egress.
- Une page réellement lue est rendue à Nora même s'il n'y a pas de projet pour la session.

## Rejeu

Préparation `prep_982b5582-a905-456a-b907-56a470fd025c`. Travail `cgw_3b430c6e-d66e-4c89-9a0b-4ace32373509`.

L'analyse documentaire, build `K0cMl9JuWsWxYPYQ0YpeS`, 29,3 secondes, quatre lectures internes. Nora distingue les règles écrites, la contradiction de 16 h et l'exception du samedi non décidée. Ce n'est plus le message de limite technique.

La recherche qui a réellement appelé le web, build `YqtUCsWscmwab7Zu-CrgM`, 111 secondes, coût enregistré de ce tour 0,0664 USD. Quatre recherches Terra, dont une en erreur de connexion, et quatre ouvertures. Le texte des pages n'a pas été rendu à cause du scope manquant.

La recherche suivante, build `JTBFYlTgivYZDuWk206k5`, 57,5 secondes, 0,0166 USD, n'a pas relancé de recherche. Elle a réutilisé les synthèses déjà obtenues et a redit que les pages n'avaient pas été lues. Le correctif de restitution du texte n'a donc pas été revu en direct.

État final : OPEN, révision 9, suffisance SUFFICIENT, interruption AWAIT_PILOT, bail libre. Le navigateur affiche les points ouverts comme des arbitrages, pas comme une investigation qui continue.

Git : NOT RUN. Délégation : non observée. Le segment web a demandé Terra medium. Le modèle appliqué reste UNVERIFIED.

## Lecture

La restitution documentaire et la terminaison sont corrigées et revues. La répétition des recherches est fortement réduite. L'ouverture joint désormais la page, mais le texte n'a été rendu au modèle qu'après le dernier essai, sans nouvel appel pour le constater. La réception peut être envisagée avec ces réserves. Elle n'est pas prononcée. N03 n'est pas repris.
