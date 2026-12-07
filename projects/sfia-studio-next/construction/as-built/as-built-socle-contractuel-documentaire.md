# As-built — socle contractuel et documentaire

Correctif du 07/12/2026, base `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737` : un id de contrat du même projet est résolu vers sa clé. Le socle d'admission, de fencing et d'empreinte décrit ci-dessous reste celui du cycle 1.

Date : 07/12/2026. Cycle 1 seulement. Branche `fix/next-contract-reliability-experience`. Base `aa467df5a4a704340d5e4a3e260cd33167409ade`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE. Le SHA du candidat est celui du commit qui contient ce fichier.

## Ce qui est livré

Nora reste l'autorité du titre et de l'instruction. `productionInstruction` est le corps de l'instruction technique. Studio n'y réécrit plus la mission et n'y place plus la chaîne interne « claim fence invalid ». Les repères Studio sont un chapitre séparé : sources consultées, sources nécessaires à la réalisation, limite de publication, absence d'autorisation.

Le titre vient du champ `title`. S'il est absent, le libellé stable est « Contrat de réalisation ». Studio ne copie plus le résultat attendu dans le titre et ne le tronque pas.

`realizationSources` distingue les références demandées à Cursor des sources seulement consultées. Le tableau est conservé dans le volet déjà persisté, et le même texte est dans l'instruction. Les deux entrent dans l'empreinte des nouveaux contrats. Les volets historiques, qui n'ont pas cette clé, gardent la même empreinte. Ce n'est pas une restriction opposable. La fonction `opposableRealizationRestrictions` a été retirée : elle n'avait aucun consommateur.

`read_project_document_revision` restitue les enregistrements `documentPublicationRefs` du document, jusqu'à vingt, avec le SHA de commit complet, la branche cible et la branche de publication enregistrée. Une branche absente n'est pas inventée. L'accès courant au fichier n'est pas affirmé. Le contexte de tour continue de montrer trois publications récentes.

Le parcours natif reprend les sources observées du tour. Une découverte et une lecture partielle ne sont pas présentées comme une consultation complète.

`projectIntegralContract` nomme l'instruction technique exacte et rappelle qu'elle n'est pas le contrat intégral. `projectCursorTransmission` ajoute le lancement sans modifier la mission. L'obligation commune de productions Git reste le texte canonique v1. La projection distingue le besoin Git, l'effet de lecture ou de modification, et les opérations autorisables.

L'admission, le fencing, l'empreinte et l'idempotence ne sont pas remplacés.

## Ce qui n'est pas livré

Cycle 2 : présentation du registre, répétitions restantes, parcours multi-contrats. Macro-lot 2 : autorité au point d'effet. R24 : décision Morris du 07/12/2026, mécanisme résiduel retiré. Une nouvelle révision documentaire ne bloque plus le contrat. Les droits d'accès aux documents restent distincts. Aucun dispatch Cursor LIVE. Aucune publication Git métier réelle. Aucune preuve naturelle Nora LIVE dans ce cycle. Aucune modification de DEV, de RECETTE, du schéma ou de Figma.

## Interface laissée au cycle 2

Le tableau `realizationSources` et le chapitre « Repères Studio » sont lisibles sans parser une phrase pour retrouver la liste. La lecture `publications` porte `targetBranch`, `publicationBranch` et `currentAccess`. Rien de cela n'applique une restriction. Le contrôle au point d'effet reste au macro-lot 2. R24 reste ouverte. La preuve naturelle de Nora est reportée à une session Morris.
