# As-built — socle contractuel et documentaire

Date : 07/12/2026. Cycle 1 seulement. Branche `fix/next-contract-reliability-experience`. Base `aa467df5a4a704340d5e4a3e260cd33167409ade`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE. Le SHA du candidat est celui du commit qui contient ce fichier.

## Ce qui est livré

Nora reste l'autorité du titre et de l'instruction. `productionInstruction` est le corps de l'instruction technique. Studio n'y réécrit plus la mission et n'y place plus la chaîne interne « claim fence invalid ». Les repères Studio sont un chapitre séparé : sources consultées, sources nécessaires à la réalisation, limite de publication, absence d'autorisation.

Le titre vient du champ `title`. S'il est absent, le libellé stable est « Contrat de réalisation ». Studio ne copie plus le résultat attendu dans le titre et ne le tronque pas.

`realizationSources` distingue les références demandées à Cursor des sources seulement consultées. Elles sont conservées dans l'instruction et dans le volet des preuves. `opposableRealizationRestrictions` les nomme sans les contrôler et sans lire la base.

`read_project_document_revision` restitue les enregistrements `documentPublicationRefs` du document, jusqu'à vingt, avec le SHA de commit complet et l'identifiant de révision. Le contexte de tour continue de montrer trois publications récentes et dit que cette liste n'est pas l'historique. Une absence d'enregistrement est qualifiée comme non observée ici.

`projectIntegralContract` nomme l'instruction technique exacte et rappelle qu'elle n'est pas le contrat intégral. `projectCursorTransmission` ajoute le lancement sans modifier la mission. L'obligation commune de productions Git reste le texte canonique v1. La projection ajoute qu'elle n'élargit pas un mandat qui exclut la publication.

L'admission, le fencing, l'empreinte et l'idempotence ne sont pas remplacés.

## Ce qui n'est pas livré

Cycle 2 : présentation du registre, répétitions restantes, parcours multi-contrats. Macro-lot 2 : autorité au point d'effet. R24 : `assessDeterminingD4Dependencies` n'est pas réactivée et n'est pas déclarée résolue. Aucun dispatch Cursor LIVE. Aucune publication Git métier réelle. Aucune preuve naturelle Nora LIVE dans ce cycle. Aucune modification de DEV, de RECETTE, du schéma ou de Figma.

## Interface laissée au cycle 2

Le champ `realizationSources`, le chapitre « Repères Studio », la lecture `publications` de la révision, et `opposableRealizationRestrictions` sont stables. Le contrôle effectif des restrictions opposables reste à brancher plus tard, sans faire de chaque source consultée un blocage.
