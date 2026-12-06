# SFIA Studio Next — Usage réel de RECETTE et frontière d'autorité

**Date :** 06/12/2026. **Autorité :** Morris. **Statut :** VALIDATED CONTENT BY MORRIS — D2, publié sur branche documentaire candidate ; NOT MERGED / NOT IMPLEMENTED / NOT ADOPTED.

## 1. Décision

Morris refuse les limitations de RECETTE à un contrat, projet ou dépôt de qualification DEV et les manipulations d'armement par scénario. Il demande que Nora, Git et Cursor soient utilisables en réel dans RECETTE, de façon durable, dans le fonctionnement nominal du produit. L'administration de Cursor lui appartient, notamment Git, MCP, Figma et comptes. Il autorise la consolidation directe des documents sur Git, puis un seul macro-lot transverse de réalisation et livraison RECETTE, sans intervention sur le runtime DEV.

RECETTE est un environnement d'usage et de qualification du produit complet, avec Nora LIVE, Git REAL et Cursor LIVE disponibles durablement pour les capacités effectivement livrées. Aucun armement par scénario, dépôt de campagne, projet, contrat, tentative, identité Cursor préqualifiée ou lane DEV ne conditionne l'usage nominal. Les enveloppes de qualification spéciales restent des outils de test explicites hors parcours ordinaire. Le Pilote décide des effets via les autorisations produit applicables ; les droits effectifs, périmètres, restrictions, intégrité, isolation, STOP et idempotence restent opposables. Ce principe ne donne ni autorité automatique à Nora ni mandat de mutation externe à l'intégrateur.

## 2. Frontière produit et exploitation

Nora prépare le contrat et interprète les résultats. Studio matérialise, présente la confirmation de la version exacte, transmet après décision humaine et contrôles applicatifs, supervise et restitue. Morris administre Cursor, modèles, MCP, authentifications, accès Git et autres outils hors Studio. Les besoins restent dans le contrat ; Cursor signale les indisponibilités effectives. Studio n'exige ni préqualification MCP ni identité Cursor de campagne ; une absence réelle de credentials, de workspace ou une permission refusée reste une erreur technique explicite, pas un gate de campagne. La confirmation doit pouvoir être examinée et annulée sans appel fournisseur ni décision d'exécution. La conformité des contrôles au point d'effet est maintenue.

| À retirer du parcours nominal | À conserver |
| --- | --- |
| Gate C5 : lane DEV, dépôt Chantiers360 imposé, identifiants de projet/contrat/tentative préconfigurés, identité et workspace préqualifiés, armement SDK | Identité et accès du Pilote, contrat courant/version/empreinte, mandat et restrictions D6, préparation distincte d'autorisation, idempotence, mode effectif, STOP, intégrité et restitution |
| Préflight MCP et inventaire opérationnel Cursor | Erreurs réellement remontées par l'exécuteur, besoins contractuels, permissions effectives, supervision et reprise |
| Enveloppe ou drapeau d'activation de campagne imposé à Nora/Git/Cursor en usage normal | Limites opérationnelles légitimes, sécurité et budgets, autorisations Git effectives et règles de publication ; tests spéciaux explicitement isolés |
| Workspace temporaire non provisionné ou configuration répétitive | Racine durable par lane, préservation DB/sessions/secrets/volumes et contrôles réels de chemin |

Le gate C5 avait une raison historique de qualification technique. Il ne devient pas une règle d'utilisation du produit. Les preuves et anciens enregistrements restent lisibles. Un état historique SCRIPTED ne devient jamais LIVE par changement d'environnement. Aucun nouveau système de gates, de permissions ou de dépendances n'est demandé. Les limites du SDK et D4 ne sont pas réputées résolues ; une vraie restriction applicable ne doit pas être contournée. Les GO de construction/PR/merge/promotion ne se confondent pas avec les décisions du Pilote dans Studio. Le présent GO ne commande pas à l'intégrateur de lancer un effet métier réel.

## 3. Constat et suite

Candidat f1bdbc68 livré en RECETTE port 3200, build LEYT1l8lHbAayxYWR85J5 selon [handoff de livraison](https://github.com/mcleland147/sfia-workspace/blob/e5a6b1e20687d48cb26ae5a5271d9b60483ed29f/sfia-review-handoff/latest-chatgpt-review.md). Procura V1 DRAFT et travail révision 10 conservés selon Cursor. Production naturelle simple, reprise EquipLoans et V1→V2 observées favorablement en DEV ; preuve exhaustive du contenu non acquise. Racine RECETTE créée par Morris ; le clic Exécuter atteint ensuite le refus C5 (LANE_NOT_DEV, QUALIFICATION_GATE_CLOSED, QUALIFICATION_PROJECT_MISMATCH, QUALIFICATION_CONTRACT_MISMATCH, CURSOR_IDENTITY_UNQUALIFIED, WORKSPACE_NOT_QUALIFIED), aucun appel fournisseur selon l'interface. N05 BLOCKED AT HISTORICAL REAL QUALIFICATION GATE ; N06–N08 NOT RUN. D4 et limites de confinement restent ouvertes. Le GO du 06/12 couvre un macro-lot transverse et sa livraison RECETTE seulement ; DEV et données existantes préservés. Pas de nouveau gate de campagne au runtime. Aucun dispatch par Cursor intégrateur, aucune réception, PR, merge, STABLE ou adoption induits. Les checkpoints précédents sont historiques.

## 4. Sources et mandat Git

- Base candidate RECETTE : [f1bdbc68](https://github.com/mcleland147/sfia-workspace/commit/f1bdbc68d4b9531ca10b35e769a5a891fad67490) ; main : 48314eb3f66ce4df7d1b7736196da12d78991cce.
- [ENV-01](../environnements-recette-et-promotions.md), [Roadmap](../roadmap.md), [SEF](../SEF.md).
- [Code du gate C5](https://github.com/mcleland147/sfia-workspace/blob/f1bdbc68d4b9531ca10b35e769a5a891fad67490/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts), [service](https://github.com/mcleland147/sfia-workspace/blob/f1bdbc68d4b9531ca10b35e769a5a891fad67490/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts), [SDK](https://github.com/mcleland147/sfia-workspace/blob/f1bdbc68d4b9531ca10b35e769a5a891fad67490/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts). Préflight MCP conditionnel et armement SDK observés ; Nora a déjà une voie hors campagne ; Git documentaire REAL a une configuration durable à préserver.
- Mandat de publication : branche docs/next-recette-operational-authority issue du SHA candidat, uniquement les fichiers documentaires modifiés par ce lot, sans main/PR/merge, sans code ni runtime. Le contenu de la décision est validé par Morris ; les modalités de mise en œuvre sont un contrat à exécuter, pas des preuves.
- Exit : revue indépendante du code et du handoff, runtime exact servi en RECETTE, préservation Procura/DEV, confirmation puis annulation naturelle N05, puis qualification réelle au fil de N06–N08 par Morris. Aucun gate artificiel d'activation entre ces usages.
